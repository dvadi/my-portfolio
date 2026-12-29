import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "David Balderas | Engineer, Data & Quality Systems",
  description:
    "Engineering portfolio of David Balderas. Supplier quality, data analytics, cloud automation, and applied AI across defense, national labs, and semiconductors.",
  openGraph: {
    title: "David Balderas | Engineer, Data & Quality Systems",
    description:
      "Supplier quality, data analytics, cloud automation, and applied AI across defense, national labs, and semiconductors.",
    url: "https://my-portfolio-david-balderas.vercel.app/",
    siteName: "David Balderas",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
