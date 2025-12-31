import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sell Your Charlotte House Fast | Cash Home Buyers",
  description:
    "Sell your house fast in Charlotte, NC. We buy houses for cash in any condition. No repairs, no commissions, no stress.",
  openGraph: {
    title: "Sell Your Charlotte House Fast",
    description:
      "Local Charlotte cash home buyers. Get a fair cash offer and close on your timeline.",
    url: "https://sellcharlottehomefast.com",
    siteName: "Sell Charlotte Home Fast",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
