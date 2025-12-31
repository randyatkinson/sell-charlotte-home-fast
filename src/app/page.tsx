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
          No repairs. No commissions. Close on your timeline.
        </p>

        <div className="mt-10 flex justify-center">
          <button className="bg-green-600 hover:bg-green-700 text-white text-lg font-semibold px-8 py-4 rounded-lg">
            Get My Cash Offer
          </button>
        </div>
      </section>

      {/* 🔹 Trust Signals */}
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
    </main>
  );
}
