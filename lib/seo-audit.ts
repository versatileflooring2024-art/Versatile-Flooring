export type SeoCheckStatus = "pass" | "warn" | "fail";

export type SeoCheck = {
  label: string;
  status: SeoCheckStatus;
  message: string;
  points: number;
};

export type SeoAudit = {
  score: number;
  checks: SeoCheck[];
};

export type SeoAuditFields = {
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  canonical: string;
  robots: string;
  schemaJson: string;
};

function check(label: string, status: SeoCheckStatus, message: string, points: number): SeoCheck {
  return { label, status, message, points };
}

function schemaIsValid(value: string) {
  if (!value.trim()) return true;
  try {
    const parsed: unknown = JSON.parse(value);
    return typeof parsed === "object" && parsed !== null;
  } catch {
    return false;
  }
}

export function auditSeoFields(fields: SeoAuditFields): SeoAudit {
  const titleLength = fields.title.trim().length;
  const descriptionLength = fields.description.trim().length;
  const keywords = fields.keywords
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);
  const canonical = fields.canonical.trim();
  const robots = fields.robots.toLowerCase();

  const checks: SeoCheck[] = [
    check(
      "Page URL",
      fields.path.startsWith("/") && fields.path.length <= 120 ? "pass" : "fail",
      fields.path.startsWith("/")
        ? `URL length: ${fields.path.length} characters.`
        : "Use a root-relative path such as /engineered-wood.",
      10,
    ),
    check(
      "Meta title",
      titleLength >= 30 && titleLength <= 60 ? "pass" : titleLength ? "warn" : "fail",
      titleLength
        ? `${titleLength} characters. Aim for 30–60 characters.`
        : "Add a title so Google has something to link to.",
      20,
    ),
    check(
      "Meta description",
      descriptionLength >= 120 && descriptionLength <= 160
        ? "pass"
        : descriptionLength
          ? "warn"
          : "fail",
      descriptionLength
        ? `${descriptionLength} characters. Aim for 120–160 characters.`
        : "Add a description that summarises the page.",
      20,
    ),
    check(
      "Keywords",
      keywords.length > 0 && keywords.length <= 12 ? "pass" : "warn",
      keywords.length
        ? `${keywords.length} keywords. Keep the most relevant terms first.`
        : "Add a few relevant keywords or a focus phrase.",
      10,
    ),
    check(
      "Social image",
      fields.ogImage.trim() ? "pass" : "warn",
      fields.ogImage.trim()
        ? "Open Graph and Twitter cards will use this image."
        : "Add an image URL for better link previews.",
      10,
    ),
    check(
      "Canonical URL",
      !canonical || canonical.startsWith("/") || /^https?:\/\//i.test(canonical) ? "pass" : "warn",
      canonical
        ? "Canonical URL is properly formatted."
        : "Leave blank to use the page path as the canonical URL.",
      10,
    ),
    check(
      "Indexing",
      robots.includes("index") && robots.includes("follow") ? "pass" : "warn",
      robots.includes("index") && robots.includes("follow")
        ? "Search engines can index and follow this page."
        : "This page will not be fully indexed.",
      10,
    ),
    check(
      "Structured data",
      schemaIsValid(fields.schemaJson) ? "pass" : "fail",
      fields.schemaJson.trim()
        ? schemaIsValid(fields.schemaJson)
          ? "Custom JSON-LD is valid JSON."
          : "Custom JSON-LD contains invalid JSON."
        : "Default organisation, website and breadcrumb schema will be added automatically.",
      10,
    ),
  ];

  const score = checks.reduce(
    (total, item) =>
      total +
      (item.status === "pass"
        ? item.points
        : item.status === "warn"
          ? Math.round(item.points / 2)
          : 0),
    0,
  );

  return { score, checks };
}
