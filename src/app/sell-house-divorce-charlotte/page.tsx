import BreadcrumbSchema from "@/components/BreadcrumbSchema";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sell a House During Divorce in Charlotte NC | Cash Offer",
  description:
    "Going through a divorce in Charlotte, NC and need to sell the house? We buy houses for cash, as-is. No repairs, no commissions, flexible closing.",
};

export default function SellHouseDivorceCharlotte() {
  return (
    <main className="min-h-screen bg-white">
      <BreadcrumbSchema
  crumbs={[
    { name: "Home", url: "https://sellcharlottehomefast.com/" },
    {
      name: "Motivations",
      url: "https://sellcharlottehomefast.com/motivations",
    },
    {
      name: "Stop Foreclosure",
      url: "https://sellcharlottehomefast.com/stop-foreclosure-charlotte",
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
              { "@type": "ListItem", position: 1, name: "Home", item: "https://sellcharlottehomefast.com/" },
              { "@type": "ListItem", position: 2, name: "Motivations", item: "https://sellcharlottehomefast.com/motivations" },
              { "@type": "ListItem", position: 3, name: "Divorce", item: "https://sellcharlottehomefast.com/sell-house-divorce-charlotte" },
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
                name: "Can you buy a house in Charlotte during a divorce?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "Yes. We can make a cash offer and work toward a simple sale timeline if both parties agree to sell the property.",
                },
              },
              {
                "@type": "Question",
                name: "Do we need to make repairs before selling?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "No. We buy houses as-is, so you don’t need to repair, clean, or stage the home.",
                },
              },
              {
                "@type": "Question",
                name: "How fast can the house be sold?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "We can often close in as little as 7 days, or choose a later date if you need more time.",
                },
              },
              {
                "@type": "Question",
                name: "Do you charge commissions or fees?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "No commissions. We aim to keep the process simple with no hidden fees.",
                },
              },
            ],
          }),
        }}
      />
      {/* Hero */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Sell a House During Divorce in Charlotte, NC
        </h1>

        <p className="mt-6 text-xl text-gray-600 max-w-3xl">
          Divorce can make selling a home complicated — timelines, repairs,
          showings, and disagreements can drag things out. We help Charlotte
          homeowners sell quickly for cash with a simple, neutral process.
        </p>

        <div className="mt-8">
          <a
            href="/#lead-form"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-lg font-semibold px-8 py-4 rounded-lg"
          >
            Get a Cash Offer
          </a>
        </div>
      </section>

      {/* Common Pain Points */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold">
            Common Challenges Selling a House During Divorce
          </h2>

          <ul className="mt-6 list-disc pl-6 text-gray-700 space-y-2">
            <li>One spouse wants to sell, the other is unsure</li>
            <li>The home needs repairs or cleanup</li>
            <li>You need a fast sale to move forward</li>
            <li>Keeping the home market-ready is stressful</li>
            <li>Agent fees and long listing timelines don’t help</li>
          </ul>
        </div>
      </section>

      {/* How We Help */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold">
          A Simple Way to Sell (No Repairs, No Showings)
        </h2>

        <p className="mt-6 text-gray-700 max-w-4xl">
          We buy houses in Charlotte as-is. If selling fast is the best option,
          we can make a fair cash offer and close on a timeline that works for
          both parties. No showings, no open houses, and no commissions.
        </p>

        <ul className="mt-6 list-disc pl-6 text-gray-700 space-y-2">
          <li>Sell as-is — no repairs required</li>
          <li>No agent commissions or fees</li>
          <li>Choose a fast or flexible closing date</li>
          <li>We handle paperwork and coordinate closing</li>
        </ul>

        <p className="mt-6 text-sm text-gray-500 max-w-4xl">
          Note: We’re not attorneys and don’t provide legal advice. If you have
          legal questions, consider speaking with a qualified attorney.
        </p>
      </section>
              {/* FAQ (On-Page) */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center">Divorce FAQs</h2>

        <div className="mt-10 space-y-6 max-w-4xl mx-auto">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              Can you buy a house in Charlotte during a divorce?
            </h3>
            <p className="mt-2 text-gray-600">
              Yes. We can make a cash offer and work toward a simple sale timeline
              if both parties agree to sell the property.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              Do we need to make repairs before selling?
            </h3>
            <p className="mt-2 text-gray-600">
              No. We buy houses as-is, so you don’t need to repair, clean, or stage
              the home.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">How fast can the house be sold?</h3>
            <p className="mt-2 text-gray-600">
              We can often close in as little as 7 days, or choose a later date if
              you need more time.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">Do you charge commissions or fees?</h3>
            <p className="mt-2 text-gray-600">
              No commissions. We aim to keep the process simple with no hidden fees.
            </p>
          </div>
        </div>
      </section>
            {/* Related Situations */}
      <div className="max-w-6xl mx-auto px-6 pb-12 text-center text-gray-700">
        <p>
          Also dealing with another challenge? See how we help homeowners{" "}
          <a
            href="/sell-inherited-house-charlotte"
            className="text-green-600 font-semibold underline"
          >
            sell inherited houses
          </a>
          ,{" "}
          <a
            href="/stop-foreclosure-charlotte"
            className="text-green-600 font-semibold underline"
          >
            stop foreclosure
          </a>
          , or{" "}
          <a
            href="/sell-house-as-is-charlotte"
            className="text-green-600 font-semibold underline"
          >
            sell houses as-is
          </a>{" "}
          in Charlotte.
        </p>
      </div>
          {/* Locations Link */}
        <p className="text-center text-gray-600 pb-8">
          We buy houses throughout the Charlotte area.{" "}
          <a href="/locations" className="text-green-600 font-semibold underline">
            View all locations we serve
          </a>
          .
        </p>

      {/* CTA */}
      <section className="bg-green-600 py-20 px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-3xl font-bold">
            Request a Cash Offer for Your Charlotte Home
          </h2>

          <p className="mt-4 text-gray-600">
            No obligation. No pressure. Just a clear path forward.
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
