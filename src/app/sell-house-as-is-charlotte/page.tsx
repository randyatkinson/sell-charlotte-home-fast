import BreadcrumbSchema from "@/components/BreadcrumbSchema";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sell House As-Is in Charlotte NC | No Repairs Needed",
  description:
    "Need to sell your house as-is in Charlotte, NC? We buy houses for cash in any condition. No repairs, no cleanup, no commissions.",
};

export default function SellHouseAsIsCharlotte() {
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
              { "@type": "ListItem", position: 3, name: "Sell As-Is", item: "https://sellcharlottehomefast.com/sell-house-as-is-charlotte" },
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
                name: "What does it mean to sell a house as-is in Charlotte?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "Selling as-is means you sell the home in its current condition without making repairs or improvements.",
                },
              },
              {
                "@type": "Question",
                name: "Do you buy houses that need major repairs?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "Yes. We buy houses that need repairs, updates, cleanouts, or have deferred maintenance.",
                },
              },
              {
                "@type": "Question",
                name: "Do I need to clean the property before selling?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "No. You can leave unwanted items behind. We buy as-is and can handle cleanout after closing.",
                },
              },
              {
                "@type": "Question",
                name: "How quickly can you close on an as-is sale?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "We can often close in as little as 7 days, or pick a date that works for you.",
                },
              },
            ],
          }),
        }}
      />
      {/* Hero */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Sell Your House As-Is in Charlotte, NC
        </h1>

        <p className="mt-6 text-xl text-gray-600 max-w-3xl">
          If your house needs repairs, cleanup, or updates, listing can be
          expensive and stressful. We buy Charlotte houses as-is for cash — you
          don’t fix anything.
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

      {/* What “As-Is” Means */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold">What “Sell As-Is” Means</h2>
          <p className="mt-6 text-gray-700 max-w-4xl">
            Selling as-is means you can sell your property in its current
            condition — even if it has outdated kitchens, roof issues, HVAC
            problems, foundation concerns, code violations, or needs a full
            cleanout. We evaluate the home and make a fair cash offer.
          </p>

          <ul className="mt-6 list-disc pl-6 text-gray-700 space-y-2">
            <li>No repairs or renovations</li>
            <li>No cleaning, staging, or showings</li>
            <li>No agent commissions</li>
            <li>Flexible closing timeline</li>
          </ul>
        </div>
      </section>

      {/* Why Cash Buyers */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold">
          Why Homeowners Choose a Cash Sale in Charlotte
        </h2>

        <p className="mt-6 text-gray-700 max-w-4xl">
          Traditional buyers often require inspections, repairs, and financing
          approvals. A cash offer can reduce uncertainty and help you move on
          faster — especially when the home needs work.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div>
            <h3 className="text-xl font-semibold">Simple</h3>
            <p className="mt-2 text-gray-600">
              A quick process with fewer steps and no showings.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Fast</h3>
            <p className="mt-2 text-gray-600">
              Close in as little as 7 days or choose a later date.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Certain</h3>
            <p className="mt-2 text-gray-600">
              No lender delays, no repair negotiations, no appraisal issues.
            </p>
          </div>
        </div>
      </section>
              {/* FAQ (On-Page) */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center">As-Is Sale FAQs</h2>

        <div className="mt-10 space-y-6 max-w-4xl mx-auto">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              What does it mean to sell a house as-is in Charlotte?
            </h3>
            <p className="mt-2 text-gray-600">
              Selling as-is means you sell the home in its current condition without
              making repairs or improvements.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              Do you buy houses that need major repairs?
            </h3>
            <p className="mt-2 text-gray-600">
              Yes. We buy houses that need repairs, updates, cleanouts, or have
              deferred maintenance.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              Do I need to clean the property before selling?
            </h3>
            <p className="mt-2 text-gray-600">
              No. You can leave unwanted items behind. We buy as-is and can handle
              cleanout after closing.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              How quickly can you close on an as-is sale?
            </h3>
            <p className="mt-2 text-gray-600">
              We can often close in as little as 7 days, or pick a date that works
              for you.
            </p>
          </div>
        </div>
      </section>
            {/* Related Situations */}
      <div className="max-w-6xl mx-auto px-6 pb-12 text-center text-gray-700">
        <p>
          Want help with a different situation? Learn how we help homeowners{" "}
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
            href="/sell-house-divorce-charlotte"
            className="text-green-600 font-semibold underline"
          >
            sell during divorce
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
          <h2 className="text-3xl font-bold">Get a Fair Cash Offer</h2>
          <p className="mt-4 text-gray-600">
            We buy houses in Charlotte as-is. No repairs. No pressure.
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
