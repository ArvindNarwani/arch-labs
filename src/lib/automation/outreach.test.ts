import { test } from "node:test";
import assert from "node:assert/strict";
import {
  dedupeKey,
  describeIssue,
  draftOutreach,
  dueStep,
  isQualified,
  scoreLead,
} from "./outreach.ts";

const lead = {
  company: "Acme Store",
  contactName: "Sajda Khan",
  email: "sajda@acme.com",
  website: "https://acme.com",
};

test("scores a slow, insecure, unreachable site highly", () => {
  const scored = scoreLead(lead, {
    reachable: false,
    https: false,
    mobileFriendly: false,
    performanceScore: 32,
    seoScore: 60,
    brokenLinks: 3,
  });
  assert.equal(scored.score, 100);
  assert.ok(scored.reasons.length >= 6);
});

test("a lead with no email or site scores low", () => {
  const scored = scoreLead({ company: "Unknown" });
  assert.equal(scored.score, 0);
  assert.equal(isQualified(scored), false);
});

test("a reachable fast site with email is not qualified on performance alone", () => {
  const scored = scoreLead(lead, { reachable: true, https: true, performanceScore: 95, seoScore: 95 });
  assert.equal(scored.score, 30);
  assert.equal(isQualified(scored), false);
});

test("description picks the strongest issue", () => {
  assert.equal(describeIssue({ reachable: false }), "didn't load when I checked it");
  assert.match(describeIssue({ performanceScore: 20 }), /20\/100 on mobile speed/);
  assert.match(describeIssue({ seoScore: 40 }), /40\/100 on basic SEO/);
});

test("company-style contact names fall back to a neutral greeting", () => {
  const draft = draftOutreach({ company: "Acme", contactName: "Acme Team", email: "a@acme.com" }, {}, 0);
  assert.match(draft.body, /^Hi there,/);
  const person = draftOutreach({ company: "Acme", contactName: "Sajda Khan", email: "s@acme.com" }, {}, 0);
  assert.match(person.body, /^Hi Sajda,/);
});

test("the sequence starts immediately and spaces follow-ups", () => {
  const now = new Date("2026-12-15T10:00:00Z");
  assert.equal(dueStep(0, null, now)?.day, 0);
  assert.equal(dueStep(1, new Date("2026-12-14T10:00:00Z"), now), null);
  assert.equal(dueStep(1, new Date("2026-12-12T10:00:00Z"), now)?.day, 3);
  assert.equal(dueStep(3, new Date("2026-12-01T10:00:00Z"), now), null);
});

test("drafts are specific, non-empty, and do not repeat a lead", () => {
  const audit = { performanceScore: 31 };
  const first = draftOutreach(lead, audit, 0);
  const second = draftOutreach(lead, audit, 1);
  assert.match(first.body, /Sajda/);
  assert.match(first.body, /Acme Store/);
  assert.match(first.body, /31\/100/);
  assert.ok(second.subject.startsWith("Re:"));
  assert.notEqual(first.body, second.body);
});

test("dedupe key is stable and email-aware", () => {
  assert.equal(dedupeKey(lead), dedupeKey({ ...lead, company: "  ACME   Store " }));
  assert.notEqual(dedupeKey(lead), dedupeKey({ ...lead, email: "other@acme.com" }));
});
