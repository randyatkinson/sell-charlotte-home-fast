import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sell Your Charlotte House Fast | Cash Home Buyers Charlotte NC",
  description:
    "Sell your house fast in Charlotte, NC. We buy houses for cash in any condition. No repairs, no fees, close in as little as 7 days.",
};
export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="px-6 py-24 max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Sell Your Charlotte House Fast
        </h1>

        <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
          We buy houses for cash in Charlotte, NC — any condition, any situation.
          No repairs. No commissions. Close on your timeline.{" "}
        <a
            href="/sell-house-fast-charlotte"
            className="text-green-600 font-semibold underline ml-1"
          >
            Learn how to sell your house fast in Charlotte.
          </a>
        </p>

        <div className="mt-10 flex justify-center">
          <a
            href="/sell-house-fast-charlotte"
           className="bg-green-600 hover:bg-green-700 text-white text-lg font-semibold px-8 py-4 rounded-lg inline-block"
        >
          Sell My House Fast in Charlotte
          </a>

        </div>
      </section>

      {/* Trust Signals */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-lg font-semibold">🏠 Local Charlotte Home Buyers</p>
            <p className="text-gray-600 mt-2">
              We specialize in the Charlotte real estate market.
            </p>
          </div>

          <div>
            <p className="text-lg font-semibold">💰 No Fees or Commissions</p>
            <p className="text-gray-600 mt-2">
              You pay nothing — we cover all closing costs.
            </p>
          </div>

          <div>
            <p className="text-lg font-semibold">⏱ Close in as Little as 7 Days</p>
            <p className="text-gray-600 mt-2">
              Choose your closing date — fast or flexible.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center">
          How Our Home Buying Process Works
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div>
            <div className="text-5xl font-bold text-green-600">1</div>
            <h3 className="mt-4 text-xl font-semibold">Tell Us About Your House</h3>
            <p className="mt-2 text-gray-600">
              Fill out our quick form or call us. It only takes a few minutes.
            </p>
          </div>

          <div>
            <div className="text-5xl font-bold text-green-600">2</div>
            <h3 className="mt-4 text-xl font-semibold">Get a Fair Cash Offer</h3>
            <p className="mt-2 text-gray-600">
              We’ll present a no-obligation cash offer within 24 hours.
            </p>
          </div>

          <div>
            <div className="text-5xl font-bold text-green-600">3</div>
            <h3 className="mt-4 text-xl font-semibold">Close On Your Timeline</h3>
            <p className="mt-2 text-gray-600">
              Pick your closing date — fast or flexible. We handle the rest.
            </p>
          </div>
        </div>
      </section>

      {/* 🔹 Lead Capture Form */}
      <section className="bg-green-600 py-20 px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center">
            Get Your Fair Cash Offer
          </h2>

          <p className="mt-4 text-center text-gray-600">
            Fill out the form below and we’ll contact you within 24 hours.
            No obligation. No pressure.
          </p>
            <section className="bg-gray-50 py-10 px-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>⭐⭐⭐⭐⭐ 5-Star Local Buyer</div>
              <div>🏆 Trusted Charlotte Cash Buyer</div>
              <div>📍 Serving Charlotte Since 2024</div>
            </div>
          </section>

          <form
              action="/api/lead"
              method="POST"
              className="mt-8 space-y-4">
              <input
                type="text"
                name="address"
                placeholder="Property Address"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-3"
              />

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-3"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-3"
              />


            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white text-lg font-semibold py-4 rounded-md"
            >
              Get My Cash Offer
            </button>
          </form>

          <p className="mt-4 text-sm text-center text-gray-500">
            Your information is 100% secure and will never be shared.
          </p>
        </div>
      </section>

          <p className="text-gray-600 mt-8 text-center">
            Inherited a property? Learn how we help homeowners{" "}
            <a
              href="/sell-inherited-house-charlotte"
              className="text-green-600 font-semibold underline"
            >
              sell inherited houses in Charlotte
            </a>.
          </p>
          <p className="text-gray-600 mt-4 text-center">
            Facing foreclosure? See options to{" "}
            <a
              href="/stop-foreclosure-charlotte"
              className="text-green-600 font-semibold underline"
            >
              stop foreclosure in Charlotte
            </a>.
          </p>
          <p className="text-gray-600 mt-4 text-center">
            Selling because of divorce? Learn how to{" "}
            <a
              href="/sell-house-divorce-charlotte"
              className="text-green-600 font-semibold underline"
            >
              sell a house during divorce in Charlotte
            </a>.
          </p>
          <p className="text-gray-600 mt-4 text-center">
            House needs work? We can help you{" "}
            <a
              href="/sell-house-as-is-charlotte"
              className="text-green-600 font-semibold underline"
            >
              sell your house as-is in Charlotte
            </a>.
          </p>
          <p className="text-gray-600 mt-4 text-center">
            Selling because of divorce? Learn how to{" "}
            <a
              href="/sell-house-divorce-charlotte"
              className="text-green-600 font-semibold underline"
            >
              sell a house during divorce in Charlotte
            </a>.
          </p>

          <p className="text-gray-600 mt-4 text-center">
            House needs work? We can help you{" "}
            <a
              href="/sell-house-as-is-charlotte"
              className="text-green-600 font-semibold underline"
            >
              sell your house as-is in Charlotte
            </a>.
          </p>
          <p className="text-gray-600 mt-4 text-center">
            Need to sell in Matthews?{" "}
            <a href="/we-buy-houses-matthews-nc" className="text-green-600 font-semibold underline">
              We buy houses in Matthews
            </a>.
          </p>

          <p className="text-gray-600 mt-4 text-center">
            Need to sell in Huntersville?{" "}
            <a href="/we-buy-houses-huntersville-nc" className="text-green-600 font-semibold underline">
              We buy houses in Huntersville
            </a>.
          </p>

          <p className="text-gray-600 mt-4 text-center">
            Need to sell in Concord?{" "}
            <a href="/we-buy-houses-concord-nc" className="text-green-600 font-semibold underline">
              We buy houses in Concord
            </a>.
          </p>

          <p className="text-gray-600 mt-4 text-center">
            Need to sell in Gastonia?{" "}
            <a href="/we-buy-houses-gastonia-nc" className="text-green-600 font-semibold underline">
              We buy houses in Gastonia
            </a>.
          </p>

          <p className="text-gray-600 mt-4 text-center">
            Need to sell in Monroe?{" "}
            <a href="/we-buy-houses-monroe-nc" className="text-green-600 font-semibold underline">
              We buy houses in Monroe
            </a>.
          </p>
          <p className="text-gray-600 mt-4 text-center">
              See all areas we serve on our{" "}
              <a
                href="/locations"
                className="text-green-600 font-semibold underline"
              >
                Locations page
              </a>.
            </p>

    </main>
  );
}