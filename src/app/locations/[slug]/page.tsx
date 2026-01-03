import type { Metadata } from "next";
import { LOCATIONS, type Location } from "@/lib/locations";

type Props = { params: Promise<{ slug: string }> };

function getLocation(slug: string): Location | undefined {
  const clean = decodeURIComponent(slug).trim().toLowerCase();
  return LOCATIONS.find((l) => l.slug === clean);
}

export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocation(slug);

  if (!loc) {
    return {
      title: "Location Not Found | Sell Charlotte Home Fast",
      description: "This location page does not exist.",
    };
  }

  const title = `${loc.primaryKeyword} | Cash Home Buyers`;
  const description = `Sell your house fast in ${loc.city}, ${loc.state}. We buy houses for cash in any condition. No repairs, no fees, close on your timeline.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://sellcharlottehomefast.com/locations/${loc.slug}`,
    },
  };
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const loc = getLocation(slug);

  if (!loc) {
    return (
      <main className="min-h-screen bg-white px-6 py-20 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold">Location Not Found</h1>
        <p className="mt-4 text-gray-600">
          This location does not exist. Please return to the locations page.
        </p>
        <a href="/locations" className="text-green-600 font-semibold underline">
          View all locations
        </a>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold">
          {loc.primaryKeyword}
        </h1>

        <p className="mt-6 text-xl text-gray-600 max-w-3xl">
          Need to sell your house fast in {loc.city}, {loc.state}? We buy houses
          for cash in any condition — no repairs, no fees, and no hassles.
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
    </main>
  );
}
