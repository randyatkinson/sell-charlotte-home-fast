import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sell House Fast Charlotte NC | Cash Home Buyers",
  description:
    "Need to sell your house fast in Charlotte, NC? We buy houses for cash in any condition. No repairs, no fees, close on your timeline.",
};

export default function SellHouseFastCharlotte() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Sell Your House Fast in Charlotte, NC
        </h1>

        <p className="mt-6 text-xl text-gray-600 max-w-3xl">
          Looking to sell your house fast in Charlotte? We buy houses for cash
          in any condition — no repairs, no commissions, and no waiting.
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

      {/* Why Sell to Us */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold">
            Why Homeowners Sell Their House Fast in Charlotte
          </h2>

          <p className="mt-6 text-gray-700 max-w-4xl">
            Many Charlotte homeowners need to sell quickly due to life changes
            like foreclosure, divorce, inherited property, job relocation, or
            costly repairs. Traditional listings take months and often require
            expensive fixes. That’s where we help.
          </p>

          <ul className="mt-6 list-disc pl-6 text-gray-700 space-y-2">
            <li>Avoid repairs and renovations</li>
            <li>No real estate commissions or fees</li>
            <li>Sell as-is in any condition</li>
            <li>Close in as little as 7 days</li>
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
              Fill out our short form with your property details. It only takes
              a few minutes.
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
              Choose your closing date. We handle the paperwork and closing costs.
            </p>
          </div>
        </div>
      </section>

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
            <p className="mt-6 text-gray-700">
        If you’re behind on payments, we may be able to help you{" "}
        <a
          href="/stop-foreclosure-charlotte"
          className="text-green-600 font-semibold underline"
        >
          stop foreclosure in Charlotte
        </a>.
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
    </main>
  );
}
