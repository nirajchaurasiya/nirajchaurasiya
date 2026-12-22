function normalizeSiteUrl(value: string) {
  const trimmed = value.trim();

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  const normalized = withProtocol.replace(/\/+$/, "");
  // The bare production domain redirects to www; preserve custom environments.
  return /^https?:\/\/nirajchaurasiya\.com$/i.test(normalized)
    ? "https://www.nirajchaurasiya.com"
    : normalized;
}

const configuredSiteUrl = process.env.SITE_URL ?? "https://www.nirajchaurasiya.com";

export const siteConfig = {
  name: "Niraj Chaurasiya",

  shortName: "Niraj",

  url: normalizeSiteUrl(configuredSiteUrl),

  title: "Niraj Chaurasiya — Engineer, Researcher, and Builder",

  description:
    "Mechanical engineering student, researcher, and builder exploring engineering, software, learning, robotics, and systems under uncertainty.",

  locale: "en_US",
} as const;

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return `${siteConfig.url}${normalizedPath}`;
}
