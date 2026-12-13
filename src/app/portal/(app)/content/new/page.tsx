import Link from "next/link";
import { createItem } from "../actions";

const TYPES = [
  { value: "blog_post", label: "Blog post" },
  { value: "service", label: "Service" },
  { value: "solution", label: "Solution package" },
  { value: "case_study", label: "Case study" },
  { value: "team_member", label: "Team member" },
  { value: "testimonial", label: "Testimonial" },
  { value: "faq", label: "FAQ" },
  { value: "static_page", label: "Static page" },
];

export default function NewContentPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  return (
    <div className="max-w-[640px]">
      <p className="font-display text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
        Content
      </p>
      <h1 className="headline mt-3 text-[clamp(1.8rem,4vw,2.6rem)] text-white">
        New item.
      </h1>
      <p className="mt-3 text-[14px] text-[#a8a8ad]">
        Start with a title and a type. You can refine everything else in the editor.
      </p>

      {searchParams.error ? (
        <p role="alert" className="mt-6 rounded-xl border border-red-400/25 bg-red-400/[0.06] px-4 py-3 text-[13px] text-red-100">
          {searchParams.error}
        </p>
      ) : null}

      <form action={createItem} className="mt-8 space-y-5 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <label className="block">
          <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">
            Type
          </span>
          <select
            name="type"
            className="w-full rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3 text-[14px] text-white outline-none focus:border-[var(--accent)]/50"
          >
            {TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">
            Title
          </span>
          <input
            name="title"
            required
            minLength={2}
            placeholder="e.g. Why we deliver in five steps"
            className="w-full rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3 text-[14px] text-white placeholder:text-white/25 outline-none focus:border-[var(--accent)]/50"
          />
        </label>

        <label className="block">
          <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">
            Slug (optional)
          </span>
          <input
            name="slug"
            placeholder="Generated from the title"
            className="w-full rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3 text-[14px] text-white placeholder:text-white/25 outline-none focus:border-[var(--accent)]/50"
          />
        </label>

        <div className="flex flex-wrap gap-3 pt-2">
          <button type="submit" className="btn-primary !px-6 !py-3 !text-[13px]">
            Create draft
          </button>
          <Link href="/portal/content" className="btn-outline !px-6 !py-3 !text-[13px]">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
