import type { Metadata } from "next";

import { labMission } from "@/app/work/mind-and-machine-lab/LabFeature";
import SearchPage from "@/components/search/SearchPage";
import type { SearchEntry, SearchType } from "@/content/search";
import { createCmsBookSearchEntries } from "@/lib/cms/book-search";
import { getPublishedContent } from "@/lib/cms/client";
import { parseCmsContent, readDetailString } from "@/lib/cms/content-data";
import { getCmsEntryHref } from "@/lib/cms/routes";
import type { CmsContentEntry, CmsContentType } from "@/lib/cms/types";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search projects, research, frameworks, writing, books, media, archive entries, and public pages.",
};

const resultTypes: Record<Exclude<CmsContentType, "TIMELINE">, SearchType> = {
  PAGE: "Page",
  PROJECT: "Project",
  RESEARCH: "Research",
  FRAMEWORK: "Framework",
  WRITING: "Writing",
  BOOK: "Book",
  MEDIA: "Media",
  ARCHIVE: "Archive",
};

// The Lab is an application route, not a CMS document. Its copy is shared with the Lab.
const labPage: SearchEntry = {
  id: "route-mind-and-machine-lab",
  type: "Page",
  title: "Mind & Machine Lab",
  href: "/work/mind-and-machine-lab",
  description: labMission,
  keywords: ["research lab", "artificial intelligence", "memory", "agency"],
};

function createResult(entry: CmsContentEntry): SearchEntry[] {
  // Timeline records are displayed together on /timeline, not at individual URLs.
  if (entry.type === "TIMELINE") return [];

  if (entry.type === "BOOK") return createCmsBookSearchEntries([entry]);

  const { hero, details, sections, tags } = parseCmsContent(entry.data);
  const isHome = entry.type === "PAGE" && entry.slug === "home";

  return [{
    id: entry.id,
    type: resultTypes[entry.type],
    title: isHome ? "Home" : entry.title,
    href: isHome ? "/" : getCmsEntryHref(entry),
    description: entry.summary || hero.description,
    keywords: Array.from(new Set([
      ...tags,
      readDetailString(details, "centralQuestion"),
      ...sections.map((section) => section.heading),
      ...entry.relationships.map(({ target }) => target.title),
    ].filter(Boolean))),
    date: entry.updatedAt || entry.publishedAt || undefined,
  }];
}

export default async function Page() {
  const published = await getPublishedContent();
  const byPath = new Map<string, SearchEntry>();

  for (const entry of published.flatMap(createResult)) {
    if (!/^\/(?!\/)[a-z0-9-]*(?:\/[a-z0-9-]+)*\/?$/i.test(entry.href)) continue;
    const path = entry.href.replace(/\/+$/, "") || "/";
    if (/^\/(api|cms-test|draft|preview|search)(\/|$)/i.test(path)) continue;
    byPath.set(path, { ...entry, href: path });
  }

  if (!byPath.has(labPage.href)) byPath.set(labPage.href, labPage);

  return <SearchPage entries={Array.from(byPath.values())} />;
}
