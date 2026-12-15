import Link from "next/link";
import { redirect } from "next/navigation";
import { LogOut } from "lucide-react";
import { getSession } from "@/lib/portal/session";
import { signOut } from "../actions";

export const dynamic = "force-dynamic";

const NAV = [
  { href: "/portal", label: "Dashboard" },
  { href: "/portal/content", label: "Content" },
  { href: "/portal/inquiries", label: "Inquiries", roles: ["admin", "reviewer"] },
  { href: "/portal/leads", label: "Leads", roles: ["admin", "reviewer"] },
  { href: "/portal/reports", label: "Reports" },
  { href: "/portal/security", label: "Security" },
  { href: "/portal/users", label: "Users", roles: ["admin"] },
] as const;

const ROLE_LABEL: Record<string, string> = {
  admin: "Admin",
  reviewer: "Reviewer",
  team_member: "Team",
};

export default async function PortalAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, profile } = await getSession();

  if (!user) redirect("/portal/login");

  if (!profile || profile.status !== "active") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#07080a] px-5">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
          <h1 className="font-display text-xl font-semibold text-white">
            No portal access
          </h1>
          <p className="mt-3 text-[14px] leading-[1.8] text-[#a8a8ad]">
            <span className="text-white">{user.email}</span> is signed in but has
            no active portal profile. Ask an admin to invite you.
          </p>
          <form action={signOut} className="mt-6">
            <button type="submit" className="btn-outline w-full justify-center">
              Sign out
            </button>
          </form>
        </div>
      </main>
    );
  }

  const items = NAV.filter(
    (item) =>
      !("roles" in item) ||
      (item.roles as readonly string[]).includes(profile.role),
  );

  return (
    <div className="min-h-screen bg-[#07080a]">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07080a]/90 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-4">
            <Link href="/portal" className="font-display text-[14px] font-semibold uppercase tracking-[0.18em] text-white">
              Arch <span className="text-[var(--accent)]">Labs</span>
              <span className="ml-2 font-normal normal-case tracking-normal text-white/55">Portal</span>
            </Link>
            <span className="rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/[0.06] px-3 py-1 font-display text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
              {ROLE_LABEL[profile.role] ?? profile.role}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-[13px] text-white/55 sm:inline">
              {profile.name || profile.email}
            </span>
            <form action={signOut}>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-display text-[11px] uppercase tracking-[0.12em] text-white/60 transition-colors hover:border-white/35 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign out
              </button>
            </form>
          </div>
        </div>

        <nav
          aria-label="Portal"
          className="mx-auto flex w-full max-w-[1320px] flex-wrap gap-1 px-5 pb-3 sm:px-8"
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-full px-4 py-2 font-display text-[12px] text-white/55 transition-colors hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-[1320px] px-5 py-10 sm:px-8">
        {children}
      </main>
    </div>
  );
}
