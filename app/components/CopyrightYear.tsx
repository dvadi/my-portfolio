'use client';

import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

export default function CopyrightYear({ fallbackYear }: { fallbackYear: number }) {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => fallbackYear,
  );

  return <>{year}</>;
}
