import FaqSchema, { type FAQItem } from "@/components/FaqSchema";
import FaqSection from "@/components/FaqSection";
import type { Metadata } from "next";
import { LOCATIONS, type Location } from "@/lib/locations";

type Props = { params: Promise<{ slug: string }> };

function getLocation(slug: string): Location | undefined {
  const clean = decodeURIComponent(slug).trim().toLowerCase();
  return LOCATIONS.find((l) => l.slug === clean);
}
function buildLocationSchema(loc: Location) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "RealEstateAgent"],
    name: `Sell Charlotte Home Fast - ${loc.city}, ${loc.state}`,
    url: `https://sellcharlottehomefast.com/locations/${loc.slug}`,
    areaServed: {
      "@type": "City",
      name: loc.city,
      addressRegion: loc.state,
      addressCountry: "US",
    },
    description: `We buy houses for cash in ${loc.city}, ${loc.state}. Sell your house as-is with no fees or commissions.`,
    serviceOffered: {
      "@type": "Service",
      name: `Cash Home Buying in ${loc.city}`,
      areaServed: {
        "@type": "City",
        name: loc.city,
        addressRegion: loc.state,
        addressCountry: "US",
      },
    },
  };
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
    const locationSchema = buildLocationSchema(loc);

  const faqs: FAQItem[] = [
    {
      question: `Do you buy houses in ${loc.city}, ${loc.state} as-is?`,
      answer:
        "Yes. We buy houses as-is, so you don’t need to make repairs, clean, or renovate. We make a cash offer based on the property and your timeline.",
    },
    {
      question: `How fast can you close on a house in ${loc.city}?`,
      answer:
        "We can often close in as little as 7 days, but we can also work around your schedule if you need more time.",
    },
    {
      question: "Do I have to pay commissions or fees?",
      answer:
        "No. There are no real estate commissions and typically no out-of-pocket fees. We aim to keep the process simple and transparent.",
    },
    {
      question: "What types of properties do you buy?",
      answer:
        "We buy single-family homes, rentals, inherited properties, homes with repairs needed, and more. Condition isn’t a problem.",
    },
    {
      question: "What’s the next step to get an offer?",
      answer:
        "Send your property address and a few details through our form. We’ll follow up quickly and provide a no-obligation cash offer.",
    },
  ];

  return (
  <main className="min-h-screen bg-white">
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(locationSchema),
      }}
    />
    <FaqSchema faqs={faqs} />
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
      <FaqSection
        title={`FAQs About Selling a House Fast in ${loc.city}`}
        faqs={faqs}
      />
    </main>
  );
}
