import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sell an Inherited House in Charlotte NC | Cash Home Buyers",
  description:
    "Inherited a house in Charlotte, NC? We buy inherited houses for cash. No repairs, no cleanout, fast closings.",
};

export default function SellInheritedHouseCharlotte() {
  return (
    <main className="min-h-screen bg-white">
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
