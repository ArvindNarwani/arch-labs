import { test } from "node:test";
import assert from "node:assert/strict";
import {
  allowedActions,
  can,
  canTransition,
  findTransition,
  isPubliclyVisible,
  validateSubmission,
  type SubmissionInput,
} from "./domain.ts";

test("team members can submit drafts but cannot approve or publish", () => {
  assert.deepEqual(allowedActions("draft", "team_member"), ["submit"]);
  assert.equal(canTransition("in_review", "approved", "team_member"), false);
  assert.equal(canTransition("approved", "published", "team_member"), false);
});

test("reviewers approve and request changes but never publish", () => {
  assert.deepEqual(allowedActions("in_review", "reviewer").sort(), [
    "approve",
    "request_changes",
  ]);
  assert.equal(canTransition("approved", "published", "reviewer"), false);
});

test("only admins publish, unpublish, and archive", () => {
  assert.equal(canTransition("approved", "published", "admin"), true);
  assert.equal(canTransition("published", "draft", "admin"), true);
  assert.equal(canTransition("published", "archived", "admin"), true);
  assert.deepEqual(allowedActions("published", "admin").sort(), [
    "archive",
    "unpublish",
  ]);
});

test("skipping the approval gate is impossible", () => {
  assert.equal(canTransition("draft", "approved", "admin"), false);
  assert.equal(canTransition("in_review", "published", "admin"), false);
  assert.equal(canTransition("draft", "published", "admin"), false);
});

test("only published content is publicly visible", () => {
  assert.equal(isPubliclyVisible("published"), true);
  for (const status of ["draft", "in_review", "approved", "archived"] as const) {
    assert.equal(isPubliclyVisible(status), false);
  }
});

test("the publish transition exists exactly once and lands on published", () => {
  const rule = findTransition("approved", "publish");
  assert.ok(rule);
  assert.equal(rule?.to, "published");
  assert.deepEqual(rule?.roles, ["admin"]);
});

test("permission matrix follows least privilege", () => {
  assert.equal(can("admin", "users.manage"), true);
  assert.equal(can("reviewer", "users.manage"), false);
  assert.equal(can("reviewer", "content.approve"), true);
  assert.equal(can("team_member", "content.approve"), false);
  assert.equal(can("team_member", "inquiries.view"), false);
  assert.equal(can("reviewer", "inquiries.view"), true);
  assert.equal(can("team_member", "reports.upload"), true);
  assert.equal(can("team_member", "reports.review"), false);
});

const valid: SubmissionInput = {
  type: "blog_post",
  title: "A useful post",
  slug: "a-useful-post",
  bodyText: "Some real content.",
  seoTitle: "A useful post",
  seoDescription: "A short description of the post.",
  imagesWithoutAlt: 0,
};

test("a complete submission passes the checklist", () => {
  const result = validateSubmission(valid);
  assert.equal(result.ok, true);
  assert.deepEqual(result.errors, []);
});

test("missing required fields block submission", () => {
  const result = validateSubmission({
    ...valid,
    title: "",
    slug: "Not A Slug",
    bodyText: "   ",
    seoTitle: "",
    seoDescription: "",
    imagesWithoutAlt: 2,
  });
  assert.equal(result.ok, false);
  assert.equal(result.errors.length, 6);
});

test("SEO length limits are enforced", () => {
  const result = validateSubmission({
    ...valid,
    seoTitle: "x".repeat(61),
    seoDescription: "y".repeat(161),
  });
  assert.equal(result.ok, false);
  assert.equal(result.errors.length, 2);
});

test("a named case study requires client permission", () => {
  const base: SubmissionInput = { ...valid, type: "case_study", namedClient: true };
  assert.equal(validateSubmission(base).ok, false);
  assert.equal(validateSubmission({ ...base, permissionObtained: true }).ok, true);
  assert.equal(
    validateSubmission({ ...base, namedClient: false, permissionObtained: false }).ok,
    true,
  );
});

test("a testimonial always requires permission", () => {
  const base: SubmissionInput = { ...valid, type: "testimonial" };
  assert.equal(validateSubmission(base).ok, false);
  assert.equal(validateSubmission({ ...base, permissionObtained: true }).ok, true);
});
