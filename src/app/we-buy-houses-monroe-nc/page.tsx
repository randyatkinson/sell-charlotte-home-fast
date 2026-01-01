import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "We Buy Houses Monroe NC | Cash Home Buyers",
  description:
    "Need to sell a house fast in Monroe, NC? We buy houses for cash in any condition. No repairs, no fees, flexible closing.",
};

export default function WeBuyHousesMonroeNC() {
  return (
    <main className="min-h-screen bg-white">
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          We Buy Houses in Monroe, NC
        </h1>
        <p className="mt-6 text-xl text-gray-600 max-w-3xl">
          Want a fast, simple sale in Monroe? We buy houses for cash as-is — no
          repairs, no commissions, and a flexible closing date.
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
          <h2 className="text-3xl font-bold">Sell Your House Fast in Monroe</h2>
          <p className="mt-6 text-gray-700 max-w-4xl">
            We buy houses in Monroe in any condition — inherited properties,
            rentals, houses needing repairs, and more.
          </p>
          <ul className="mt-6 list-disc pl-6 text-gray-700 space-y-2">
            <li>No repairs or cleanup required</li>
            <li>No commissions or listing fees</li>
            <li>Close fast or later — your choice</li>
            <li>Simple paperwork</li>
          </ul>
        </div>
      </section>

      <section className="bg-green-600 py-20 px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-3xl font-bold">Request a Cash Offer</h2>
          <p className="mt-4 text-gray-600">
            Tell us about the property and we’ll follow up quickly.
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
