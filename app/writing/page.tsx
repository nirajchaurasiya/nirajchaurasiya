import WritingFocusToggle from "./WritingFocusToggle";
import { PenLine } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedContent, getPublishedEntry } from "@/lib/cms/client";
import { createCmsPageMetadata } from "@/lib/cms/metadata";
import { parseCmsContent, readDetailString } from "@/lib/cms/content-data";
import { getCmsEntryHref } from "@/lib/cms/routes";
import styles from "./writing.module.css";

function dateLabel(value: string | null) {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "America/Chicago" }) : "";
}

function minutes(content: ReturnType<typeof parseCmsContent>) {
  const declared = readDetailString(content.details, "readingTime");
  if (declared) return declared;
  const words = [content.hero.description, ...content.sections.flatMap(s => [s.heading, s.body, ...s.points])].join(" ").trim().split(/\s+/).filter(Boolean).length;
  return words ? `${Math.max(1, Math.ceil(words / 150))} min read` : "";
}

export async function generateMetadata(): Promise<Metadata> {
  const pageEntry = await getPublishedEntry("PAGE", "writing");
  return pageEntry ? createCmsPageMetadata(pageEntry) : { title: "Writing Not Found" };
}

export default async function WritingPage() {
  const [pageEntry, writingEntries] = await Promise.all([
    getPublishedEntry("PAGE", "writing"), getPublishedContent("WRITING"),
  ]);
  if (!pageEntry) notFound();
  const page = parseCmsContent(pageEntry.data);
  const entries = [...writingEntries].sort((a,b) =>
    Number(b.featured) - Number(a.featured) ||
    (Date.parse(b.publishedAt ?? "") || 0) - (Date.parse(a.publishedAt ?? "") || 0)
  );
  return (
    <main className="cms-collection-landing">
      <WritingFocusToggle />
      <header className="cms-collection-landing__hero">
        <div>
          <span>{page.hero.eyebrow || "Essays & reflections"}</span>
          <h1>{pageEntry.title}</h1>
          <p className="cms-collection-landing__summary">{pageEntry.summary}</p>
          {page.hero.description && page.hero.description !== pageEntry.summary && <p className="cms-collection-landing__description">{page.hero.description}</p>}
        </div>
        <PenLine size={28} strokeWidth={1.4} aria-hidden="true" />
      </header>
      <div className={styles.index} style={{width:"min(100%, 790px)",margin:0,padding:"16px 0 0"}}>
      <div className={styles.feedHeader}><h2>All writing</h2><span>{entries.length} {entries.length === 1 ? "article" : "articles"}</span></div>
      <section aria-label="Published writing">
        {entries.map(entry => {
          const content = parseCmsContent(entry.data);
          const category = readDetailString(content.details, "category") || "Writing";
          const date = dateLabel(entry.publishedAt);
          const readTime = minutes(content);
          return (
            <article className={styles.story} key={entry.id}>
              <div className={styles.storyMeta}>
                <span className={styles.avatar} aria-hidden="true">NC</span><span>Niraj Chaurasiya</span><span aria-hidden="true">·</span><span>{category}</span>
                {entry.featured && <span className={styles.featured}>Featured</span>}
              </div>
              <Link href={getCmsEntryHref(entry)} className={styles.storyLink}>
                <h3>{entry.title}</h3>
                <p>{entry.summary}</p>
              </Link>
              <footer className={styles.storyFooter}>
                {date && <time dateTime={entry.publishedAt ?? undefined}>{date}</time>}
                {readTime && <span>{readTime}</span>}
                <Link href={getCmsEntryHref(entry)} aria-label={`Read ${entry.title}`}>Read article <span aria-hidden="true">↗</span></Link>
              </footer>
            </article>
          );
        })}
        {entries.length === 0 && <p className={styles.empty}>No published articles yet.</p>}
      </section>
      {page.sections.length > 0 && <aside className={styles.introduction}>{page.sections.map(s => <section key={s.id} id={s.id}>{s.heading && <h2>{s.heading}</h2>}{s.body && <p>{s.body}</p>}{s.points.length > 0 && <ul>{s.points.map((point,i) => <li key={i}>{point}</li>)}</ul>}</section>)}</aside>}
      </div>
    </main>
  );
}

