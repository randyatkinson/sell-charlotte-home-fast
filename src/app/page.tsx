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
    </main>
  );
}
