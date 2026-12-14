import JsonLd from "@/components/JsonLd";

export type ServiceFaqItem = { q: string; a: string };

export default function ServiceFaq({ items }: { items: ServiceFaqItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="mt-16">
      <JsonLd data={schema} />
      <p className="label mb-6">FAQ</p>
      <h2 className="headline text-[clamp(1.8rem,4vw,3rem)] text-white">
        Questions. <span className="text-white/55">Answered.</span>
      </h2>
      <div className="mt-8 space-y-3">
        {items.map((item) => (
          <details
            key={item.q}
            className="group rounded-xl border border-white/10 bg-white/[0.02] p-5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[15px] font-medium text-white/90">
              {item.q}
              <span className="text-[var(--accent)] transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-[14px] leading-[1.8] text-[#a8a8ad]">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
