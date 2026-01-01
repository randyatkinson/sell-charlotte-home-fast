import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "We Buy Houses Concord NC | Cash Home Buyers",
  description:
    "Need to sell a house fast in Concord, NC? We buy houses for cash in any condition. No repairs, no fees, flexible closing.",
};

export default function WeBuyHousesConcordNC() {
  return (
    <main className="min-h-screen bg-white">
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          We Buy Houses in Concord, NC
        </h1>
        <p className="mt-6 text-xl text-gray-600 max-w-3xl">
          Want to sell your house fast in Concord? We buy houses for cash as-is.
          No repairs. No fees. Close on your timeline.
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
            Sell House Fast (Charlotte)
          </a>
        </div>
      </section>

      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold">Sell Your House Fast in Concord</h2>
          <p className="mt-6 text-gray-700 max-w-4xl">
            Traditional listings can take time and often require repairs and
            showings. A cash sale can simplify everything.
          </p>
          <ul className="mt-6 list-disc pl-6 text-gray-700 space-y-2">
            <li>As-is sale (no repairs)</li>
            <li>No showings or open houses</li>
            <li>No commissions</li>
            <li>Fast closing available</li>
          </ul>
        </div>
      </section>

      <section className="bg-green-600 py-20 px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-3xl font-bold">Request a Cash Offer</h2>
          <p className="mt-4 text-gray-600">
            We’ll review your details and respond quickly.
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
