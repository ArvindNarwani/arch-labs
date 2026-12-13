import { redirect } from "next/navigation";
import { getSession } from "@/lib/portal/session";

const ROLE_LABEL: Record<string, string> = {
  admin: "Admin",
  reviewer: "Reviewer",
  team_member: "Team member",
};

export default async function UsersPage() {
  const { supabase, profile } = await getSession();
  if (!profile || profile.role !== "admin") redirect("/portal");

  const { data } = await supabase
    .from("profiles")
    .select("id,email,name,role,status,created_at")
    .order("created_at", { ascending: true });

  const users = data ?? [];

  return (
    <div>
      <p className="font-display text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
        Users
      </p>
      <h1 className="headline mt-3 text-[clamp(1.8rem,4vw,2.8rem)] text-white">
        Team &amp; roles.
      </h1>
      <p className="mt-3 text-[14px] text-[#a8a8ad]">
        Invite-only accounts. Deactivate a person; never delete their history.
      </p>

      <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
        <table className="w-full text-left text-[13px]">
          <thead className="bg-white/[0.03] font-display text-[10px] uppercase tracking-[0.16em] text-white/40">
            <tr>
              <th className="px-5 py-3">Person</th>
              <th className="px-5 py-3">Role</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {users.map((user) => (
              <tr key={user.id} className="bg-white/[0.01]">
                <td className="px-5 py-4">
                  <p className="text-white">{user.name || user.email}</p>
                  <p className="mt-0.5 text-[11px] text-white/35">{user.email}</p>
                </td>
                <td className="px-5 py-4 text-white/55">
                  {ROLE_LABEL[user.role] ?? user.role}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={
                      user.status === "active"
                        ? "rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/[0.06] px-3 py-1 font-display text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]"
                        : "rounded-full border border-white/15 px-3 py-1 font-display text-[10px] uppercase tracking-[0.12em] text-white/40"
                    }
                  >
                    {user.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-5 text-[12px] leading-[1.7] text-white/35">
        Invitations, role changes, and deactivation are handled from the
        Supabase Auth dashboard for now; the in-portal management screens come
        with the next slice.
      </p>
    </div>
  );
}
