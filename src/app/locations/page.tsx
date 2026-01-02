import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Locations We Serve | Cash Home Buyers Near Charlotte NC",
  description:
    "We buy houses for cash in Charlotte and nearby areas including Matthews, Huntersville, Concord, Gastonia, and Monroe. Sell as-is with no fees.",
};

const locations = [
  { name: "Charlotte, NC", href: "/sell-house-fast-charlotte" },
  { name: "Matthews, NC", href: "/we-buy-houses-matthews-nc" },
  { name: "Huntersville, NC", href: "/we-buy-houses-huntersville-nc" },
  { name: "Concord, NC", href: "/we-buy-houses-concord-nc" },
  { name: "Gastonia, NC", href: "/we-buy-houses-gastonia-nc" },
  { name: "Monroe, NC", href: "/we-buy-houses-monroe-nc" },
];

export default function LocationsPage() {
  return (
    <main className="min-h-screen bg-white">
            {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://sellcharlottehomefast.com/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Locations",
                item: "https://sellcharlottehomefast.com/locations",
              },
            ],
          }),
        }}
      />
      {/* Hero */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Locations We Serve
        </h1>

        <p className="mt-6 text-xl text-gray-600 max-w-3xl">
          We buy houses for cash in Charlotte, NC and surrounding areas. If
          you’re looking to sell fast — even if the house needs repairs — we can
          help.
        </p>

        <div className="mt-8">
          <a
            href="/#lead-form"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-lg font-semibold px-8 py-4 rounded-lg"
          >
            Get My Cash Offer
          </a>
        </div>
      </section>

      {/* Locations List */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold">Nearby Cities</h2>
          <p className="mt-4 text-gray-700 max-w-4xl">
            Choose your area below to learn how we buy houses for cash and make
            the process simple.
          </p>

          <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {locations.map((loc) => (
              <li key={loc.href}>
                <a
                  href={loc.href}
                  className="block bg-white border border-gray-200 rounded-lg p-5 hover:border-green-600"
                >
                  <div className="text-lg font-semibold">{loc.name}</div>
                  <div className="mt-1 text-gray-600">
                    Learn about selling fast in {loc.name}
                  </div>
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-gray-700">
            Don’t see your city listed? We may still be able to help.{" "}
            <a href="/#lead-form" className="text-green-600 font-semibold underline">
              Request a cash offer
            </a>{" "}
            and tell us where the property is located.
          </p>
        </div>
      </section>
    </main>
  );
}
