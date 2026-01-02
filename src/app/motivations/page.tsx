import BreadcrumbSchema from "@/components/BreadcrumbSchema";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Motivations We Help With | Sell House Fast Charlotte NC",
  description:
    "Facing foreclosure, inheritance, divorce, or a house that needs repairs? We buy houses for cash in Charlotte, NC and can help you sell fast.",
};

const motivations = [
  {
    title: "Stop Foreclosure in Charlotte",
    description:
      "If you’re behind on payments, a fast cash sale may help you move forward before foreclosure.",
    href: "/stop-foreclosure-charlotte",
  },
  {
    title: "Sell an Inherited House in Charlotte",
    description:
      "Inherited a property? Sell as-is without cleaning it out or making repairs.",
    href: "/sell-inherited-house-charlotte",
  },
  {
    title: "Sell a House During Divorce",
    description:
      "Need a simple sale timeline? We can make a fair cash offer and close on your schedule.",
    href: "/sell-house-divorce-charlotte",
  },
  {
    title: "Sell Your House As-Is (No Repairs)",
    description:
      "We buy houses in any condition — even if it needs major repairs, updates, or cleanup.",
    href: "/sell-house-as-is-charlotte",
  },
];

export default function MotivationsPage() {
  return (
    <main className="min-h-screen bg-white">
        <BreadcrumbSchema
  crumbs={[
    { name: "Home", url: "https://sellcharlottehomefast.com/" },
    {
      name: "Motivations",
      url: "https://sellcharlottehomefast.com/motivations",
    },
  ]}
/>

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
                name: "Motivations",
                item: "https://sellcharlottehomefast.com/motivations",
              },
            ],
          }),
        }}
      />
      {/* Hero */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Situations We Help With
        </h1>

        <p className="mt-6 text-xl text-gray-600 max-w-3xl">
          Many Charlotte homeowners need to sell quickly due to life changes.
          Below are common situations we help with — click your situation to
          learn more.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="/sell-house-fast-charlotte"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-lg font-semibold px-8 py-4 rounded-lg"
          >
            Main Money Page
          </a>

          <a
            href="/#lead-form"
            className="inline-block bg-gray-900 hover:bg-black text-white text-lg font-semibold px-8 py-4 rounded-lg"
          >
            Get My Cash Offer
          </a>
        </div>
      </section>

      {/* Cards */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold">Common Motivations</h2>
          <p className="mt-4 text-gray-700 max-w-4xl">
            These pages explain how our process works for different situations.
            If you don’t see yours listed, you can still request an offer.
          </p>

          <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {motivations.map((m) => (
              <li key={m.href}>
                <a
                  href={m.href}
                  className="block bg-white border border-gray-200 rounded-lg p-6 hover:border-green-600"
                >
                  <div className="text-xl font-semibold">{m.title}</div>
                  <div className="mt-2 text-gray-600">{m.description}</div>
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-gray-700">
            Want to see all areas we serve?{" "}
            <a href="/locations" className="text-green-600 font-semibold underline">
              View locations
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
