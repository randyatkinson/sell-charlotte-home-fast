import BreadcrumbSchema from "@/components/BreadcrumbSchema";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stop Foreclosure in Charlotte NC | Sell Fast for Cash",
  description:
    "Facing foreclosure in Charlotte, NC? We buy houses for cash and can help you sell fast to avoid foreclosure. No repairs, no fees, flexible closing.",
};

export default function StopForeclosureCharlotte() {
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
              { "@type": "ListItem", position: 3, name: "Stop Foreclosure", item: "https://sellcharlottehomefast.com/stop-foreclosure-charlotte" },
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
                name: "Can you help me stop foreclosure in Charlotte?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "Yes. If timing is tight, we may be able to buy your house quickly for cash so you can avoid foreclosure in Charlotte.",
                },
              },
              {
                "@type": "Question",
                name: "How fast can you close?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "We can often close in as little as 7 days, though timelines vary based on the property and your situation.",
                },
              },
              {
                "@type": "Question",
                name: "Do I need to make repairs or clean the house?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "No. We buy houses as-is, so you don’t need to fix anything or clean out the property.",
                },
              },
              {
                "@type": "Question",
                name: "What if I’m already behind on payments?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "You may still have options. A fast cash sale can help you move forward if selling is the best fit for your timeline.",
                },
              },
            ],
          }),
        }}
      />
      {/* Hero */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Stop Foreclosure in Charlotte, NC
        </h1>

        <p className="mt-6 text-xl text-gray-600 max-w-3xl">
          If you’re behind on payments and facing foreclosure, you still have
          options. We help homeowners in Charlotte sell quickly for cash and
          avoid the stress of foreclosure when timing matters.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="/#lead-form"
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-lg font-semibold px-8 py-4 rounded-lg"
          >
            Get a Cash Offer
          </a>
          <a
            href="/sell-house-fast-charlotte"
            className="inline-block bg-gray-900 hover:bg-black text-white text-lg font-semibold px-8 py-4 rounded-lg"
          >
            Sell House Fast (Main Page)
          </a>
        </div>

        <p className="mt-6 text-sm text-gray-500 max-w-3xl">
          Note: We’re not attorneys and don’t provide legal advice. If you’re
          in active foreclosure, consider speaking with a qualified foreclosure
          attorney or HUD-approved housing counselor as well.
        </p>
      </section>

      {/* Options */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold">
            Options When You’re Facing Foreclosure
          </h2>

          <p className="mt-6 text-gray-700 max-w-4xl">
            Depending on your situation and timeline, homeowners may consider
            options like loan modification, repayment plans, selling the home,
            or other alternatives. If selling is the best fit, a cash sale can
            help you move quickly without repairs or showings.
          </p>

          <ul className="mt-6 list-disc pl-6 text-gray-700 space-y-2">
            <li>Sell before the foreclosure process advances</li>
            <li>Avoid costly repairs and agent commissions</li>
            <li>Close fast or choose a flexible closing date</li>
            <li>Move forward with a clean, simple process</li>
          </ul>
        </div>
      </section>

      {/* How we help */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold">
          How We Help You Sell Fast in Charlotte
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div>
            <h3 className="text-xl font-semibold">1. Tell Us About the Home</h3>
            <p className="mt-2 text-gray-600">
              Submit the address and a few details. We’ll respond quickly.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">2. Get a Cash Offer</h3>
            <p className="mt-2 text-gray-600">
              We provide a no-obligation offer based on your timeline and the
              property’s condition.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">3. Close & Move On</h3>
            <p className="mt-2 text-gray-600">
              If you accept, we coordinate closing and handle the paperwork.
            </p>
          </div>
        </div>
      </section>
              {/* Related Situations */}
      <div className="max-w-6xl mx-auto px-6 pb-12 text-center text-gray-700">
        <p>
          Need help with another situation? Learn how we help homeowners{" "}
          <a
            href="/sell-inherited-house-charlotte"
            className="text-green-600 font-semibold underline"
          >
            sell inherited houses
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
            {/* FAQ (On-Page) */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center">
          Foreclosure FAQs
        </h2>

        <div className="mt-10 space-y-6 max-w-4xl mx-auto">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              Can you help me stop foreclosure in Charlotte?
            </h3>
            <p className="mt-2 text-gray-600">
              Yes. If timing is tight, we may be able to buy your house quickly for
              cash so you can avoid foreclosure in Charlotte.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">How fast can you close?</h3>
            <p className="mt-2 text-gray-600">
              We can often close in as little as 7 days, though timelines vary based on
              the property and your situation.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              Do I need to make repairs or clean the house?
            </h3>
            <p className="mt-2 text-gray-600">
              No. We buy houses as-is, so you don’t need to fix anything or clean out
              the property.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold">
              What if I’m already behind on payments?
            </h3>
            <p className="mt-2 text-gray-600">
              You may still have options. A fast cash sale can help you move forward
              if selling is the best fit for your timeline.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-green-600 py-20 px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-3xl font-bold">
            Request a Cash Offer Today
          </h2>

          <p className="mt-4 text-gray-600">
            No pressure. No obligation. If selling fast is the best option,
            we’ll make it simple.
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
