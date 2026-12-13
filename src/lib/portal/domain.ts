// Portal domain rules: roles, content lifecycle, permissions, and the
// pre-submit checklist. Pure functions, no framework or database imports, so
// they run under `node --test` and in the Next.js app alike.

export type Role = "admin" | "reviewer" | "team_member";

export type ContentStatus =
  | "draft"
  | "in_review"
  | "approved"
  | "published"
  | "archived";

export type TransitionAction =
  | "submit"
  | "approve"
  | "request_changes"
  | "publish"
  | "unpublish"
  | "archive"
  | "restore";

export type TransitionRule = {
  action: TransitionAction;
  from: ContentStatus;
  to: ContentStatus;
  roles: readonly Role[];
};

export const TRANSITION_RULES: readonly TransitionRule[] = [
  { action: "submit", from: "draft", to: "in_review", roles: ["admin", "reviewer", "team_member"] },
  { action: "approve", from: "in_review", to: "approved", roles: ["admin", "reviewer"] },
  { action: "request_changes", from: "in_review", to: "draft", roles: ["admin", "reviewer"] },
  { action: "request_changes", from: "approved", to: "draft", roles: ["admin", "reviewer"] },
  { action: "publish", from: "approved", to: "published", roles: ["admin"] },
  { action: "unpublish", from: "published", to: "draft", roles: ["admin"] },
  { action: "archive", from: "published", to: "archived", roles: ["admin"] },
  { action: "restore", from: "archived", to: "draft", roles: ["admin", "reviewer"] },
];

export function findTransition(
  from: ContentStatus,
  action: TransitionAction,
): TransitionRule | undefined {
  return TRANSITION_RULES.find((rule) => rule.from === from && rule.action === action);
}

export function allowedActions(
  from: ContentStatus,
  role: Role,
): TransitionAction[] {
  return TRANSITION_RULES.filter(
    (rule) => rule.from === from && rule.roles.includes(role),
  ).map((rule) => rule.action);
}

export function canTransition(
  from: ContentStatus,
  to: ContentStatus,
  role: Role,
): boolean {
  return TRANSITION_RULES.some(
    (rule) =>
      rule.from === from &&
      rule.to === to &&
      rule.roles.includes(role),
  );
}

/** Only published content may ever be read by the public site. */
export function isPubliclyVisible(status: ContentStatus): boolean {
  return status === "published";
}

export type Permission =
  | "content.create"
  | "content.edit.any"
  | "content.submit"
  | "content.approve"
  | "content.publish"
  | "content.archive"
  | "users.manage"
  | "settings.manage"
  | "reports.upload"
  | "reports.review"
  | "inquiries.view"
  | "audit.view";

export const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  admin: [
    "content.create",
    "content.edit.any",
    "content.submit",
    "content.approve",
    "content.publish",
    "content.archive",
    "users.manage",
    "settings.manage",
    "reports.upload",
    "reports.review",
    "inquiries.view",
    "audit.view",
  ],
  reviewer: [
    "content.create",
    "content.edit.any",
    "content.submit",
    "content.approve",
    "reports.upload",
    "reports.review",
    "inquiries.view",
    "audit.view",
  ],
  team_member: [
    "content.create",
    "content.submit",
    "reports.upload",
  ],
};

export function can(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role].includes(permission);
}

export type EditableContentType =
  | "service"
  | "solution"
  | "case_study"
  | "blog_post"
  | "team_member"
  | "testimonial"
  | "faq"
  | "static_page";

export type SubmissionInput = {
  type: EditableContentType;
  title: string;
  slug: string;
  bodyText: string;
  seoTitle: string;
  seoDescription: string;
  imagesWithoutAlt: number;
  /** Case studies: is the client named on the page? */
  namedClient?: boolean;
  /** Case studies and testimonials: written permission on file? */
  permissionObtained?: boolean;
};

export type ChecklistResult = { ok: boolean; errors: string[] };

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateSubmission(input: SubmissionInput): ChecklistResult {
  const errors: string[] = [];

  if (input.title.trim().length < 2) errors.push("Title is required.");
  if (!SLUG_RE.test(input.slug)) {
    errors.push("Slug must be lowercase letters, numbers, and single hyphens.");
  }
  if (input.bodyText.trim().length === 0) errors.push("Body content is required.");
  if (input.seoTitle.trim().length === 0) errors.push("SEO title is required.");
  if (input.seoTitle.trim().length > 60) errors.push("SEO title must be 60 characters or fewer.");
  if (input.seoDescription.trim().length === 0) {
    errors.push("SEO description is required.");
  }
  if (input.seoDescription.trim().length > 160) {
    errors.push("SEO description must be 160 characters or fewer.");
  }
  if (input.imagesWithoutAlt > 0) {
    errors.push("Every image needs alt text.");
  }
  if (input.type === "case_study" && input.namedClient && !input.permissionObtained) {
    errors.push("A named case study needs written client permission.");
  }
  if (input.type === "testimonial" && !input.permissionObtained) {
    errors.push("A testimonial needs permission from the person quoted.");
  }

  return { ok: errors.length === 0, errors };
}
