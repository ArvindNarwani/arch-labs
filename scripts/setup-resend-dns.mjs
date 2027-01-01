// Adds the Resend DNS records at Name.com through the Name.com API.
//
// Needs (in .env.local):
//   NAME_API_USER   your Name.com account username
//   NAME_API_TOKEN  an API token created at Name.com -> Account Settings -> API Tokens
//
// Run: node --env-file=.env.local scripts/setup-resend-dns.mjs

const user = process.env.NAME_API_USER;
const token = process.env.NAME_API_TOKEN;
if (!user || !token) {
  console.error("Missing NAME_API_USER or NAME_API_TOKEN.");
  process.exit(1);
}

const DOMAIN = "arch-labs.studio";
const auth = "Basic " + Buffer.from(`${user}:${token}`).toString("base64");
const base = `https://api.name.com/core/v1/domains/${DOMAIN}/records`;

const wanted = [
  {
    host: "resend._domainkey",
    type: "TXT",
    answer:
      "p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQD3RJW4Slyv8cW3QvXljCEdL5CMn7JcnMygwGXxjf0X41k3L9L2ENVIbbMdo/XgAZ7KYP02BioZd6lkNLMBcrcOOGksYd1p4rRJGwNQDHPX09sb0v5ZHb5XGPmEeTRkJNYrz7PqUHnuVXNwVCL9vBKQmXl8nBcy+MwHcMvR7wHbHQIDAQAB",
    ttl: 300,
  },
  { host: "rsend", type: "CNAME", answer: "rsend-apne1.forge.rmta.net", ttl: 300 },
  { host: "send", type: "CNAME", answer: "send.forge.rmta.net", ttl: 300 },
  { host: "_dmarc", type: "TXT", answer: "v=DMARC1; p=none;", ttl: 300 },
];

async function api(path, init = {}) {
  const response = await fetch(path, {
    ...init,
    headers: {
      Authorization: auth,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
  const text = await response.text();
  let payload;
  try {
    payload = text ? JSON.parse(text) : null;
  } catch {
    payload = text;
  }
  if (!response.ok) {
    const detail = typeof payload === "string" ? payload : JSON.stringify(payload);
    throw new Error(`${init.method ?? "GET"} ${path} -> ${response.status} ${detail}`);
  }
  return payload;
}

const existing = await api(base);
const records = existing?.records ?? [];

for (const record of wanted) {
  const duplicate = records.some(
    (r) =>
      r.type === record.type &&
      r.host === record.host &&
      String(r.answer ?? "").replace(/\.$/, "") === record.answer.replace(/\.$/, ""),
  );
  if (duplicate) {
    console.log("exists ", record.type, record.host);
    continue;
  }
  await api(base, { method: "POST", body: JSON.stringify(record) });
  console.log("added  ", record.type, record.host);
}

const after = await api(base);
console.log("total records:", (after?.records ?? []).length);
