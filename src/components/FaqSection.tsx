import type { FAQItem } from "./FaqSchema";

export default function FaqSection({
  title = "Frequently Asked Questions",
  faqs,
}: {
  title?: string;
  faqs: FAQItem[];
}) {
  return (
    <section className="py-16 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center">{title}</h2>

      <div className="mt-10 space-y-6 max-w-4xl mx-auto">
        {faqs.map((f) => (
          <div key={f.question} className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold">{f.question}</h3>
            <p className="mt-2 text-gray-700">{f.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
