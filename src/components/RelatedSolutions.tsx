import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { solutions } from "@/lib/data";

export default function RelatedSolutions({
  service,
}: {
  service: "build" | "grow" | "train";
}) {
  const items = solutions.filter((solution) => solution.service === service);
  if (!items.length) return null;

  return (
    <div className="mt-16">
      <p className="label mb-6">Packages</p>
      <h2 className="headline text-[clamp(1.8rem,4vw,3rem)] text-white">
        Fixed scope. <span className="text-white/35">Clear outcomes.</span>
      </h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {items.map((solution) => (
          <Link
            key={solution.slug}
            href={`/solutions/${solution.slug}`}
            className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/30"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-xl font-semibold text-white">
                {solution.name}
              </h3>
              <ArrowUpRight className="h-4 w-4 text-white/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
            </div>
            <p className="mt-2 text-[13px] font-medium text-[var(--accent)]">
              {solution.outcome}
            </p>
            <p className="mt-3 flex-1 text-[13px] leading-[1.75] text-[#a8a8ad]">
              {solution.description}
            </p>
            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 font-display text-[11px] text-white/45">
              <span>{solution.timeline}</span>
              <span className="text-white/80">{solution.pricing}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
