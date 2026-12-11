export default function Marquee() {
  const items = ["BUILD", "GROW", "TRAIN", "ARCH LABS", "WEB", "SEO", "AI DATA", "DESIGN", "ENGINEER"];
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#0b0d10] py-5" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-[12px] font-medium tracking-[0.32em] text-white/55 uppercase">
            <span>{item}</span>
            <span className="inline-block h-1 w-1 rounded-full bg-[var(--accent)]" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0b0d10] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0b0d10] to-transparent" />
    </div>
  );
}
