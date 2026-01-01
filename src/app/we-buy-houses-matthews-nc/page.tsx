import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "We Buy Houses Matthews NC | Cash Home Buyers",
  description:
    "Need to sell a house fast in Matthews, NC? We buy houses for cash in any condition. No repairs, no fees, flexible closing.",
};

export default function WeBuyHousesMatthewsNC() {
  return (
    <main className="min-h-screen bg-white">
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          We Buy Houses in Matthews, NC
        </h1>
        <p className="mt-6 text-xl text-gray-600 max-w-3xl">
          Want to sell your house fast in Matthews? We buy houses for cash as-is
          — no repairs, no commissions, and no waiting.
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
          <h2 className="text-3xl font-bold">Sell As-Is in Matthews</h2>
          <p className="mt-6 text-gray-700 max-w-4xl">
            We buy houses in Matthews in any condition — inherited properties,
            rental houses, houses needing repairs, and more. No cleanout needed.
          </p>
          <ul className="mt-6 list-disc pl-6 text-gray-700 space-y-2">
            <li>No repairs or renovations</li>
            <li>No agent fees or commissions</li>
            <li>Close fast or choose a flexible date</li>
            <li>We cover typical closing costs</li>
          </ul>
        </div>
      </section>

      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center">How It Works</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div>
            <h3 className="text-xl font-semibold">1) Share the Address</h3>
            <p className="mt-2 text-gray-600">Send basic property details.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">2) Get an Offer</h3>
            <p className="mt-2 text-gray-600">No obligation, no pressure.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">3) Close</h3>
            <p className="mt-2 text-gray-600">On your timeline.</p>
          </div>
        </div>
      </section>

      <section className="bg-green-600 py-20 px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-3xl font-bold">Get a Cash Offer in Matthews</h2>
          <p className="mt-4 text-gray-600">
            Fast, simple, and as-is. Submit your property details today.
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
