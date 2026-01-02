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
            <body>
        {children}
        <footer className="bg-gray-100 border-t border-gray-200 mt-20">
  <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-gray-600 flex flex-col md:flex-row justify-between">
    <div>
      © {new Date().getFullYear()} Sell Charlotte Home Fast
    </div>

    <div className="mt-4 md:mt-0 space-x-4">
      <a href="/sell-house-fast-charlotte" className="hover:underline">
        Sell Fast
      </a>
      <a href="/motivations" className="hover:underline">
        Motivations
      </a>
      <a href="/locations" className="hover:underline">
        Locations
      </a>
      <a href="/site-map" className="hover:underline">
        Site Map
      </a>
    </div>
  </div>
</footer>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["LocalBusiness", "RealEstateAgent"],
              name: "Sell Charlotte Home Fast",
              url: "https://sellcharlottehomefast.com",
              areaServed: [
                {
                  "@type": "City",
                  name: "Charlotte",
                  addressRegion: "NC",
                  addressCountry: "US",
                },
                {
                  "@type": "City",
                  name: "Matthews",
                  addressRegion: "NC",
                  addressCountry: "US",
                },
                {
                  "@type": "City",
                  name: "Huntersville",
                  addressRegion: "NC",
                  addressCountry: "US",
                },
                {
                  "@type": "City",
                  name: "Concord",
                  addressRegion: "NC",
                  addressCountry: "US",
                },
                {
                  "@type": "City",
                  name: "Gastonia",
                  addressRegion: "NC",
                  addressCountry: "US",
                },
                {
                  "@type": "City",
                  name: "Monroe",
                  addressRegion: "NC",
                  addressCountry: "US",
                },
              ],
              description:
                "We buy houses for cash in Charlotte, NC and surrounding areas. Sell as-is with no repairs, no fees, and flexible closing.",
              sameAs: [],
            }),
          }}
        />
      </body>

    </html>
  );
}
