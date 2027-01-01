#!/usr/bin/env python3
"""Sync monthly FMCSA operating authority revocations/suspensions from
datahub.transportation.gov (Motus Complete AuthHist + Company Census)
into BigQuery (`truckstop-v3.transport_data.revocations`).
"""

from __future__ import annotations

import argparse
import calendar
import concurrent.futures
import datetime as dt
import json
import os
import tempfile
import urllib.parse
import urllib.request
from pathlib import Path

AUTHHIST_URL = "https://datahub.transportation.gov/resource/p9yb-q9bt.json"
CENSUS_URL = "https://datahub.transportation.gov/resource/az4n-8mr2.json"
USER_AGENT = "fmcsa-revocations-etl/1.0"


def http_get_json(url: str) -> list[dict]:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.loads(resp.read().decode("utf-8"))


def resolve_month_range(month_arg: str | None) -> tuple[str, str]:
    if month_arg:
        year_str, month_str = month_arg.strip().split("-", 1)
        year, month = int(year_str), int(month_str)
    else:
        today = dt.date.today()
        first_of_this_month = today.replace(day=1)
        last_of_prev_month = first_of_this_month - dt.timedelta(days=1)
        year, month = last_of_prev_month.year, last_of_prev_month.month

    last_day = calendar.monthrange(year, month)[1]
    return f"{year:04d}{month:02d}01", f"{year:04d}{month:02d}{last_day:02d}"


def fetch_revocations(start_yyyymmdd: str, end_yyyymmdd: str) -> list[dict]:
    rows: list[dict] = []
    limit = 50000
    offset = 0
    where = (
        f"op_auth_status = 'Inactive' "
        f"AND status_change_date >= '{start_yyyymmdd}' "
        f"AND status_change_date <= '{end_yyyymmdd}'"
    )
    while True:
        params = urllib.parse.urlencode(
            {
                "$select": "usdot_number,docket_number,op_auth_type,reason,status_change_date",
                "$where": where,
                "$limit": str(limit),
                "$offset": str(offset),
            }
        )
        batch = http_get_json(f"{AUTHHIST_URL}?{params}")
        if not batch:
            break
        rows.extend(batch)
        if len(batch) < limit:
            break
        offset += limit
    return rows


def fetch_census_chunk(dot_numbers: list[str]) -> dict[str, dict]:
    quoted = ",".join(f"'{d}'" for d in dot_numbers)
    params = urllib.parse.urlencode(
        {
            "$select": "dot_number,legal_name,dba_name,phy_city,phy_state",
            "$where": f"dot_number in ({quoted})",
            "$limit": str(len(dot_numbers) + 50),
        }
    )
    records = http_get_json(f"{CENSUS_URL}?{params}")
    return {
        str(r.get("dot_number", "")).lstrip("0"): r
        for r in records
        if r.get("dot_number")
    }


def fetch_census_map(dot_numbers: list[str]) -> dict[str, dict]:
    chunk_size = 200
    chunks = [
        dot_numbers[i : i + chunk_size]
        for i in range(0, len(dot_numbers), chunk_size)
    ]
    census_map: dict[str, dict] = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        for partial in pool.map(fetch_census_chunk, chunks):
            census_map.update(partial)
    return census_map


def normalize_action(reason: str | None) -> str:
    if not reason:
        return "REVOKED"
    head = reason.split(" - ", 1)[0].strip()
    return head.upper() if head else "REVOKED"


def build_ndjson(start_str: str, end_str: str, out_path: Path) -> int:
    print(f"Fetching FMCSA Inactive/Revocation records for {start_str}..{end_str}...", flush=True)
    auth_rows = fetch_revocations(start_str, end_str)
    print(f"Fetched {len(auth_rows)} authority records.", flush=True)
    if not auth_rows:
        raise RuntimeError(f"No FMCSA records returned for {start_str}..{end_str}; aborting load.")

    unique_dots = sorted(
        {
            str(r.get("usdot_number", "")).strip().lstrip("0")
            for r in auth_rows
            if str(r.get("usdot_number", "")).strip().lstrip("0").isdigit()
        }
    )
    print(f"Enriching {len(unique_dots)} unique USDOT numbers from Company Census...", flush=True)
    census_map = fetch_census_map(unique_dots)
    print(f"Matched {len(census_map)} carriers in Company Census.", flush=True)

    written = 0
    with out_path.open("w", encoding="utf-8") as f:
        for r in auth_rows:
            raw_date = str(r.get("status_change_date", "")).strip()
            if len(raw_date) != 8 or not raw_date.isdigit():
                continue
            iso_date = f"{raw_date[:4]}-{raw_date[4:6]}-{raw_date[6:8]}"
            dot = str(r.get("usdot_number", "")).strip().lstrip("0")
            census = census_map.get(dot, {})
            record = {
                "DOT_NUMBER": dot or None,
                "DOCKET_NUMBER": r.get("docket_number") or None,
                "OP_AUTH_TYPE": r.get("op_auth_type") or None,
                "DISP_ACTION_DESC": normalize_action(r.get("reason")),
                "DISP_DECIDED_DATE": f"{iso_date}T00:00:00",
                "DISP_SERVED_DATE": iso_date,
                "legal_name": census.get("legal_name") or None,
                "dba_name": census.get("dba_name") or None,
                "phy_city": census.get("phy_city") or None,
                "phy_state": census.get("phy_state") or None,
            }
            f.write(json.dumps(record) + "\n")
            written += 1

    print(f"Wrote {written} records to {out_path}", flush=True)
    return written


def load_to_bigquery(ndjson_path: Path, project: str, dataset: str, table: str, location: str) -> None:
    from google.cloud import bigquery

    client = bigquery.Client(project=project)
    table_id = f"{project}.{dataset}.{table}"
    job_config = bigquery.LoadJobConfig(
        source_format=bigquery.SourceFormat.NEWLINE_DELIMITED_JSON,
        write_disposition=bigquery.WriteDisposition.WRITE_TRUNCATE,
        schema=[
            bigquery.SchemaField("DOT_NUMBER", "STRING"),
            bigquery.SchemaField("DOCKET_NUMBER", "STRING"),
            bigquery.SchemaField("OP_AUTH_TYPE", "STRING"),
            bigquery.SchemaField("DISP_ACTION_DESC", "STRING"),
            bigquery.SchemaField("DISP_DECIDED_DATE", "DATETIME"),
            bigquery.SchemaField("DISP_SERVED_DATE", "STRING"),
            bigquery.SchemaField("legal_name", "STRING"),
            bigquery.SchemaField("dba_name", "STRING"),
            bigquery.SchemaField("phy_city", "STRING"),
            bigquery.SchemaField("phy_state", "STRING"),
        ],
    )
    with ndjson_path.open("rb") as source_file:
        job = client.load_table_from_file(
            source_file,
            table_id,
            location=location,
            job_config=job_config,
        )
    job.result()
    dest_table = client.get_table(table_id)
    print(f"Loaded {dest_table.num_rows} rows into {table_id} (location={location}).", flush=True)


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync FMCSA monthly revocations into BigQuery.")
    parser.add_argument("--month", default=os.getenv("SYNC_MONTH") or None, help="Target month YYYY-MM (default: previous month)")
    parser.add_argument("--project", default=os.getenv("GCP_PROJECT", "truckstop-v3"))
    parser.add_argument("--dataset", default=os.getenv("BQ_DATASET", "transport_data"))
    parser.add_argument("--table", default=os.getenv("BQ_TABLE", "revocations"))
    parser.add_argument("--location", default=os.getenv("BQ_LOCATION", "US"))
    parser.add_argument("--output", default=None, help="Write NDJSON to this path and skip BigQuery upload")
    args = parser.parse_args()

    start_str, end_str = resolve_month_range(args.month)

    if args.output:
        build_ndjson(start_str, end_str, Path(args.output))
        return 0

    with tempfile.TemporaryDirectory() as tmpdir:
        ndjson_path = Path(tmpdir) / "revocations.ndjson"
        build_ndjson(start_str, end_str, ndjson_path)
        load_to_bigquery(ndjson_path, args.project, args.dataset, args.table, args.location)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
