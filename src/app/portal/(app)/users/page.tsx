import { redirect } from "next/navigation";
import { getSession } from "@/lib/portal/session";
import { changeRole, createTeamMember, setStatus } from "./actions";

const ROLES = [
  { value: "admin", label: "Admin" },
  { value: "reviewer", label: "Reviewer" },
  { value: "team_member", label: "Team member" },
];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#0f1115] px-4 py-3 text-[14px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-[var(--accent)]/50";

type Profile = {
  id: string;
  email: string;
  name: string;
  role: string;
  status: string;
  created_at: string;
};

export default async function UsersPage({
  searchParams,
}: {
  searchParams: { created?: string; saved?: string; error?: string };
}) {
  const { supabase, profile } = await getSession();
  if (!profile || profile.role !== "admin") redirect("/portal");

  const { data } = await supabase
    .from("profiles")
    .select("id,email,name,role,status,created_at")
    .order("created_at", { ascending: true });

  const users = (data ?? []) as Profile[];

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

      {searchParams.created ? (
        <p className="mt-6 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/[0.06] px-4 py-3 text-[13px] text-white/80">
          Account created. Share the email and temporary password with them
          directly, and ask them to change it after the first sign-in.
        </p>
      ) : null}
      {searchParams.saved ? (
        <p className="mt-6 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/[0.06] px-4 py-3 text-[13px] text-white/80">
          Saved.
        </p>
      ) : null}
      {searchParams.error ? (
        <p role="alert" className="mt-6 rounded-xl border border-red-400/25 bg-red-400/[0.06] px-4 py-3 text-[13px] text-red-100">
          {searchParams.error}
        </p>
      ) : null}

      <form
        action={createTeamMember}
        className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8"
      >
        <p className="font-display text-[10px] uppercase tracking-[0.22em] text-white/40">
          Add a person
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">Email</span>
            <input type="email" name="email" required placeholder="name@arch-labs.studio" className={inputClass} />
          </label>
          <label className="block">
            <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">Name</span>
            <input name="name" placeholder="Full name" className={inputClass} />
          </label>
          <label className="block">
            <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">Role</span>
            <select name="role" className={inputClass} defaultValue="team_member">
              {ROLES.map((role) => (
                <option key={role.value} value={role.value}>{role.label}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block font-display text-[11px] uppercase tracking-[0.16em] text-white/55">
              Temporary password (12+ characters)
            </span>
            <input type="text" name="password" required minLength={12} placeholder="Share it privately" className={inputClass} />
          </label>
        </div>
        <p className="mt-4 text-[12px] leading-[1.7] text-white/35">
          Email invites will replace temporary passwords once a transactional
          email sender is configured.
        </p>
        <button type="submit" className="btn-primary mt-5 !px-6 !py-3 !text-[13px]">
          Create account
        </button>
      </form>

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
              <tr key={user.id} className="bg-white/[0.01] align-middle">
                <td className="px-5 py-4">
                  <p className="text-white">
                    {user.name || user.email}
                    {user.id === profile.id ? (
                      <span className="ml-2 text-[11px] text-white/30">you</span>
                    ) : null}
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/35">{user.email}</p>
                </td>
                <td className="px-5 py-4">
                  <form action={changeRole} className="flex items-center gap-2">
                    <input type="hidden" name="id" value={user.id} />
                    <select
                      name="role"
                      defaultValue={user.role}
                      className="rounded-lg border border-white/10 bg-[#0f1115] px-3 py-2 text-[12px] text-white outline-none focus:border-[var(--accent)]/50"
                    >
                      {ROLES.map((role) => (
                        <option key={role.value} value={role.value}>{role.label}</option>
                      ))}
                    </select>
                    <button type="submit" className="rounded-full border border-white/15 px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.1em] text-white/55 transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]">
                      Save
                    </button>
                  </form>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={
                        user.status === "active"
                          ? "rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/[0.06] px-3 py-1 font-display text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]"
                          : "rounded-full border border-white/15 px-3 py-1 font-display text-[10px] uppercase tracking-[0.12em] text-white/40"
                      }
                    >
                      {user.status}
                    </span>
                    <form action={setStatus}>
                      <input type="hidden" name="id" value={user.id} />
                      <input type="hidden" name="status" value={user.status === "active" ? "inactive" : "active"} />
                      <button
                        type="submit"
                        className="rounded-full border border-white/15 px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.1em] text-white/45 transition-colors hover:border-white/35 hover:text-white"
                      >
                        {user.status === "active" ? "Deactivate" : "Reactivate"}
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
