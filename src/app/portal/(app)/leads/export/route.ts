import { getSession } from "@/lib/portal/session";

function csvCell(value: unknown): string {
  const text = value == null ? "" : String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

const COLUMNS = [
  "company",
  "contact_name",
  "role",
  "email",
  "phone",
  "linkedin",
  "website",
  "segment",
  "channel",
  "offer",
  "status",
  "next_step",
  "next_step_at",
  "notes",
  "created_at",
];

export async function GET() {
  const { supabase, profile } = await getSession();
  if (!profile || !["admin", "reviewer"].includes(profile.role)) {
    return new Response("Forbidden", { status: 403 });
  }

  const { data } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  const rows = (data ?? []) as Record<string, unknown>[];
  const csv = [
    COLUMNS.join(","),
    ...rows.map((row) => COLUMNS.map((column) => csvCell(row[column])).join(",")),
  ].join("\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="arch-labs-leads.csv"',
    },
  });
}
