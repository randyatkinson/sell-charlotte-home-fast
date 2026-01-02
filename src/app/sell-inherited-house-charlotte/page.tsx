import BreadcrumbSchema from "@/components/BreadcrumbSchema";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sell an Inherited House in Charlotte NC | Cash Home Buyers",
  description:
    "Inherited a house in Charlotte, NC? We buy inherited houses for cash. No repairs, no cleanout, fast closings.",
};

export default function SellInheritedHouseCharlotte() {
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
              { "@type": "ListItem", position: 3, name: "Inherited House", item: "https://sellcharlottehomefast.com/sell-inherited-house-charlotte" },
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
                name: "Can I sell an inherited house fast in Charlotte?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "Yes. We can make a cash offer and help you sell the inherited property as-is in Charlotte with a simple closing process.",
                },
              },
              {
                "@type": "Question",
                name: "Do I need to clean out the house before selling?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "No. You can sell the property as-is and leave unwanted items behind. We can handle cleanout after closing.",
                },
              },
              {
                "@type": "Question",
                name: "What if there are multiple heirs?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "If all decision-makers agree to sell, we can move forward and coordinate a smooth closing timeline.",
                },
              },
              {
                "@type": "Question",
                name: "Do you buy inherited homes that need repairs?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "Yes. We buy inherited houses in any condition, including homes that need updates, repairs, or have deferred maintenance.",
                },
              },
              {
                "@type": "Question",
                name: "How long does it take to close on an inherited house sale?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "We can often close in as little as 7 days, or choose a later date if you need more time.",
                },
              },
            ],
          }),
        }}
      />
      {/* Hero */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Sell an Inherited House in Charlotte, NC
        </h1>

        <p className="mt-6 text-xl text-gray-600 max-w-3xl">
          Inheriting a house can be overwhelming — especially if the property
          needs repairs or you live out of town. We help Charlotte homeowners
          sell inherited houses quickly and with no hassle.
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

      {/* Common Situations */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold">
            Common Reasons to Sell an Inherited Property
          </h2>

          <ul className="mt-6 list-disc pl-6 text-gray-700 space-y-2">
            <li>The house needs major repairs or updates</li>
            <li>You live out of state and can’t manage the property</li>
            <li>There are unpaid taxes, liens, or maintenance issues</li>
            <li>Multiple heirs don’t agree on what to do</li>
            <li>You want to avoid listing and months of waiting</li>
          </ul>
        </div>
      </section>

      {/* How We Help */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold">
          How We Help You Sell an Inherited House Fast
        </h2>

        <p className="mt-6 text-gray-700 max-w-4xl">
          We buy inherited houses in Charlotte as-is. There’s no need to clean
          out the property, make repairs, or deal with agents. We handle the
          paperwork and work with probate attorneys when needed.
        </p>

        <ul className="mt-6 list-disc pl-6 text-gray-700 space-y-2">
          <li>We buy the house in any condition</li>
          <li>No cleanout required — leave what you don’t want</li>
          <li>No commissions or closing costs</li>
          <li>Flexible closing dates</li>
        </ul>
      </section>
              {/* FAQ (On-Page) */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center">
          Inherited House FAQs
        </h2>

        <div className="mt-10 space-y-6 max-w-4xl mx-auto">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              Can I sell an inherited house fast in Charlotte?
            </h3>
            <p className="mt-2 text-gray-600">
              Yes. We can make a cash offer and help you sell the inherited
              property as-is in Charlotte with a simple closing process.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              Do I need to clean out the house before selling?
            </h3>
            <p className="mt-2 text-gray-600">
              No. You can sell the property as-is and leave unwanted items
              behind. We can handle cleanout after closing.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              What if there are multiple heirs?
            </h3>
            <p className="mt-2 text-gray-600">
              If all decision-makers agree to sell, we can move forward and
              coordinate a smooth closing timeline.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              Do you buy inherited homes that need repairs?
            </h3>
            <p className="mt-2 text-gray-600">
              Yes. We buy inherited houses in any condition, including homes
              that need updates, repairs, or have deferred maintenance.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              How long does it take to close on an inherited house sale?
            </h3>
            <p className="mt-2 text-gray-600">
              We can often close in as little as 7 days, or choose a later date
              if you need more time.
            </p>
          </div>
        </div>
      </section>
            {/* Related Situations */}
      <div className="max-w-6xl mx-auto px-6 pb-12 text-center text-gray-700">
        <p>
          Also dealing with other challenges? You may want to learn how we help
          homeowners{" "}
          <a
            href="/stop-foreclosure-charlotte"
            className="text-green-600 font-semibold underline"
          >
            stop foreclosure
          </a>
          ,{" "}
          <a
            href="/sell-house-divorce-charlotte"
            className="text-green-600 font-semibold underline"
          >
            sell during divorce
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
            Get a Fair Cash Offer for Your Inherited House
          </h2>

          <p className="mt-4 text-gray-600">
            No pressure. No obligation. Just a simple solution.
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
