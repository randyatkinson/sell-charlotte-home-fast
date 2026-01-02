import BreadcrumbSchema from "@/components/BreadcrumbSchema";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sell House Fast Charlotte NC | Cash Home Buyers",
  description:
    "Need to sell your house fast in Charlotte, NC? We buy houses for cash in any condition. No repairs, no fees, close on your timeline.",
};

export default function SellHouseFastCharlotte() {
  return (
    <main className="min-h-screen bg-white">
      <BreadcrumbSchema
  crumbs={[
    { name: "Home", url: "https://sellcharlottehomefast.com/" },
    {
      name: "Sell House Fast Charlotte",
      url: "https://sellcharlottehomefast.com/sell-house-fast-charlotte",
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
                name: "Sell House Fast Charlotte",
                item: "https://sellcharlottehomefast.com/sell-house-fast-charlotte",
              },
            ],
          }),
        }}
      />
            {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How fast can you buy my house in Charlotte?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "We can typically make a cash offer within 24 hours and close in as little as 7 days, depending on your situation.",
                },
              },
              {
                "@type": "Question",
                name: "Do I need to make repairs before selling?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "No. We buy houses in Charlotte in any condition, including properties that need major repairs or updates.",
                },
              },
              {
                "@type": "Question",
                name: "Are there any fees or commissions?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "There are no commissions or hidden fees. We cover most typical closing costs so you can keep more cash.",
                },
              },
              {
                "@type": "Question",
                name: "Can you help if I am facing foreclosure?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "Yes. If you are behind on payments, we may be able to help you sell quickly and avoid foreclosure in Charlotte.",
                },
              },
              {
                "@type": "Question",
                name: "What types of properties do you buy?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "We buy single-family homes, townhouses, inherited properties, rental houses, and houses that need repairs.",
                },
              },
            ],
          }),
        }}
      />
          {/* SERVICE + FAQ SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Cash Home Buying Service in Charlotte, NC",
            serviceType: "Cash home buying",
            provider: {
              "@type": ["LocalBusiness", "RealEstateAgent"],
              name: "Sell Charlotte Home Fast",
              url: "https://sellcharlottehomefast.com",
            },
            areaServed: {
              "@type": "City",
              name: "Charlotte",
              addressRegion: "NC",
              addressCountry: "US",
            },
            description:
              "We buy houses for cash in Charlotte, NC in any condition. No repairs, no commissions, and flexible closing dates.",
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How fast can you buy my house in Charlotte?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "We can typically make a cash offer within 24 hours and close in as little as 7 days.",
                },
              },
              {
                "@type": "Question",
                name: "Do I need to make repairs?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "No. We buy houses in any condition and you never need to fix anything.",
                },
              },
            ],
          }),
        }}
      />
              <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Cash Home Buying Service in Charlotte, NC",
            serviceType: "Cash home buying",
            provider: {
              "@type": ["LocalBusiness", "RealEstateAgent"],
              name: "Sell Charlotte Home Fast",
              url: "https://sellcharlottehomefast.com",
            },
            areaServed: {
              "@type": "City",
              name: "Charlotte",
              addressRegion: "NC",
              addressCountry: "US",
            },
            description:
              "We buy houses for cash in Charlotte, NC in any condition. No repairs, no commissions, and flexible closing dates.",
            offers: {
              "@type": "Offer",
              availability: "https://schema.org/InStock",
            },
          }),
        }}
      />
      {/* Hero */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Sell Your House Fast in Charlotte, NC
        </h1>

        <p className="mt-6 text-xl text-gray-600 max-w-3xl">
          Looking to sell your house fast in Charlotte? We buy houses for cash
          in any condition — no repairs, no commissions, and no waiting.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="/#lead-form"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-lg font-semibold px-8 py-4 rounded-lg"
          >
            Get My Cash Offer
          </a>

          <a
            href="/locations"
            className="inline-block bg-gray-900 hover:bg-black text-white text-lg font-semibold px-8 py-4 rounded-lg"
          >
            See Locations We Serve
          </a>
        </div>
      </section>

      {/* Why Sell to Us */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold">
            Why Homeowners Sell Their House Fast in Charlotte
          </h2>

          <p className="mt-6 text-gray-700 max-w-4xl">
            Many Charlotte homeowners need to sell quickly due to life changes
            like foreclosure, divorce, inherited property, job relocation, or
            costly repairs. Traditional listings can take months and often
            require expensive fixes. A cash offer can make the process simple.
          </p>

          <ul className="mt-6 list-disc pl-6 text-gray-700 space-y-2">
            <li>Avoid repairs and renovations</li>
            <li>No real estate commissions or fees</li>
            <li>Sell as-is in any condition</li>
            <li>Close in as little as 7 days (or choose your date)</li>
          </ul>
        </div>
      </section>
            {/* How It Works */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center">
          How Our Cash Home Buying Process Works
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div>
            <h3 className="text-xl font-semibold">1. Tell Us About the Property</h3>
            <p className="mt-2 text-gray-600">
              Share the address and a few details. It only takes a few minutes.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">2. Get a Fair Cash Offer</h3>
            <p className="mt-2 text-gray-600">
              We’ll review your property and present a no-obligation cash offer.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">3. Close On Your Timeline</h3>
            <p className="mt-2 text-gray-600">
              Choose your closing date. We handle paperwork and typical closing
              costs.
            </p>
          </div>
        </div>

        <p className="mt-10 text-gray-700">
          If you’re behind on payments, we may be able to help you{" "}
          <a
            href="/stop-foreclosure-charlotte"
            className="text-green-600 font-semibold underline"
          >
            stop foreclosure in Charlotte
          </a>
          .
        </p>

        <p className="mt-6 text-gray-700">
          Special situation? We also help homeowners{" "}
          <a
            href="/sell-house-divorce-charlotte"
            className="text-green-600 font-semibold underline"
          >
            sell during divorce
          </a>{" "}
          and{" "}
          <a
            href="/sell-house-as-is-charlotte"
            className="text-green-600 font-semibold underline"
          >
            sell as-is (no repairs)
          </a>{" "}
          in Charlotte.
        </p>

        <p className="mt-6 text-gray-700">
          Dealing with an inherited property? See how we help homeowners{" "}
          <a
            href="/sell-inherited-house-charlotte"
            className="text-green-600 font-semibold underline"
          >
            sell inherited houses in Charlotte
          </a>
          .
        </p>
      </section>
              {/* FAQ (On-Page) */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center">
          Frequently Asked Questions
        </h2>

        <div className="mt-10 space-y-6 max-w-4xl mx-auto">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              How fast can you buy my house in Charlotte?
            </h3>
            <p className="mt-2 text-gray-600">
              We can typically make a cash offer within 24 hours and close in as
              little as 7 days, depending on your situation.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              Do I need to make repairs before selling?
            </h3>
            <p className="mt-2 text-gray-600">
              No. We buy houses in Charlotte in any condition, including homes
              that need major repairs, updates, or cleanup.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              Are there any fees or commissions?
            </h3>
            <p className="mt-2 text-gray-600">
              There are no commissions or hidden fees. We cover most typical
              closing costs, so you can keep more cash.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              Can you help if I am facing foreclosure?
            </h3>
            <p className="mt-2 text-gray-600">
              Yes. If you’re behind on payments, we may be able to help you sell
              quickly and avoid foreclosure in Charlotte.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              What types of properties do you buy?
            </h3>
            <p className="mt-2 text-gray-600">
              We buy single-family homes, townhouses, inherited properties,
              rental houses, and houses that need repairs.
            </p>
          </div>
        </div>
      </section>
            {/* Locations We Serve */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold">
            Areas We Buy Houses Around Charlotte
          </h2>

          <p className="mt-4 text-gray-700 max-w-4xl">
            In addition to Charlotte, we buy houses for cash in surrounding
            cities. Click your area below to learn more about selling fast in
            your neighborhood.
          </p>

          <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <li>
              <a
                href="/we-buy-houses-matthews-nc"
                className="text-green-600 font-semibold underline"
              >
                We Buy Houses in Matthews
              </a>
            </li>
            <li>
              <a
                href="/we-buy-houses-huntersville-nc"
                className="text-green-600 font-semibold underline"
              >
                We Buy Houses in Huntersville
              </a>
            </li>
            <li>
              <a
                href="/we-buy-houses-concord-nc"
                className="text-green-600 font-semibold underline"
              >
                We Buy Houses in Concord
              </a>
            </li>
            <li>
              <a
                href="/we-buy-houses-gastonia-nc"
                className="text-green-600 font-semibold underline"
              >
                We Buy Houses in Gastonia
              </a>
            </li>
            <li>
              <a
                href="/we-buy-houses-monroe-nc"
                className="text-green-600 font-semibold underline"
              >
                We Buy Houses in Monroe
              </a>
            </li>
            <li>
              <a
                href="/locations"
                className="text-green-600 font-semibold underline"
              >
                View All Locations We Serve
              </a>
            </li>
          </ul>
        </div>
      </section>
        <p className="mt-6 text-gray-700">
          Need help with a specific situation? Visit our{" "}
          <a href="/motivations" className="text-green-600 font-semibold underline">
            motivations page
          </a>{" "}
          to learn more.
        </p>

            {/* CTA */}
      <section id="lead-form" className="bg-green-600 py-20 px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-3xl font-bold">
            Get a Fair Cash Offer for Your Charlotte Home
          </h2>

          <p className="mt-4 text-gray-600">
            No pressure. No obligation. Just a fast, fair cash offer.
          </p>

          <div className="mt-6">
            <a
              href="/#lead-form"
              className="inline-block bg-green-600 hover:bg-green-700 text-white text-lg font-semibold px-8 py-4 rounded-md"
            >
              Get My Cash Offer
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
