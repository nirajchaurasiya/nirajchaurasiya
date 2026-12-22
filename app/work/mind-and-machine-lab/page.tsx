import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { absoluteUrl } from "@/lib/site-config";
import { getPublishedEntry } from "@/lib/cms/client";

import { labMission } from "./LabFeature";
import styles from "./lab.module.css";

export const metadata: Metadata = {
  title: "Mind & Machine Lab",
  description: labMission,
  alternates: { canonical: absoluteUrl("/work/mind-and-machine-lab") },
};

const projects = [
  {
    id: "project-nira",
    title: "Project Nira",
    topic: "Memory & retrieval",
    question: "Can an assistant find the right memory when the question uses different words?",
    opening: "I started by building a tool that could remind me of things. Running a language model locally made a different problem visible: generating an answer and retrieving a relevant memory are not the same job.",
    next: "Can a new cue connect to an earlier conversation even when the two share no obvious keywords?",
  },
  {
    id: "project-agency",
    title: "Project Agency",
    topic: "Decisions & authorship",
    question: "If AI suggests a path I hadn’t considered and I choose it, what makes the decision mine?",
    opening: "I’m exploring what makes a decision my own when a tool helps shape the options. Receiving advice, choosing a direction, and delegating the work can be three different things.",
    next: "Giving direction is one possible way to understand authorship. I’m still testing where that account holds and where it falls short.",
  },
  {
    id: "project-emergence",
    title: "Project Emergence",
    topic: "Perception & neural mechanisms",
    question: "How do biological systems transform sensory information into perception and action?",
    opening: "Project Emergence explores the formation of biological intelligence. Its first educational investigation follows a hypothetical snake encounter from visual input to perception and action.",
    next: "What do established neural mechanisms explain, and what remains open about meaningful behavior?",
  },
] as const;

export default async function MindAndMachineLabPage() {
  const emergence = await getPublishedEntry("PROJECT", "project-emergence");
  const visibleProjects = projects.filter((project) => project.id !== "project-emergence" || emergence);
  return (
    <article className={styles.page}>
      <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
        <Link href="/work">Work</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Mind &amp; Machine Lab</span>
      </nav>

      <header className={styles.hero}>
        <div>
          <div className={styles.labIdentity}>
            <Image
              src="/images/work/mind-machine-lab-emblem.webp"
              width={682}
              height={682}
              alt="Mind and Machine Lab emblem showing a human brain connected to an artificial mind"
              className={styles.emblem}
              sizes="(max-width: 760px) 80px, 108px"
            />
            <p className={styles.eyebrow}>Research lab</p>
          </div>
          <h1>Mind &amp; Machine Lab</h1>
          <p className={styles.mission}>{labMission}</p>
          <p className={styles.secondary}>
            How do intelligent systems, artificial or biological, form
            intelligence under uncertainty?
          </p>
          <a
            href="https://www.instagram.com/mindmachinelab/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mind and Machine Lab on Instagram (opens in a new tab)"
            className={styles.action}
            style={{ display: "inline-block", marginTop: "0.65rem" }}
          >
            Instagram · @mindmachinelab
          </a>
        </div>
        <figure className={styles.cover}>
          <Image
            unoptimized
            src={emergence ? "/images/work/emergence-lab-cover.webp" : "/images/work/mind-and-machine-lab.webp"}
            width={1536}
            height={1024}
            alt={emergence ? "Mind and Machine Lab diagram: Project Nira memory cards, Project Agency decision paths, and Project Emergence eye and neural connections." : "Lab notebook with linked memories on the left and branching decisions on the right."}
          />
        </figure>
      </header>

      <section className={styles.projects} aria-labelledby="lab-projects">
        <h2 id="lab-projects">Projects in the lab</h2>
        <div className={styles.grid} style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))" }}>
          {visibleProjects.map((project) => (
            <Link key={project.id} className={styles.card} href={`/work/${project.id}`}>
              <p className={styles.eyebrow}>{project.topic}</p>
              <h3>{project.title}</h3>
              <p className={styles.secondary}>{project.question}</p>
              <span className={styles.action}>Explore {project.title}</span>
            </Link>
          ))}
        </div>
      </section>

      {visibleProjects.map((project) => (
        <section
          key={project.id}
          id={project.id}
          aria-labelledby={`${project.id}-title`}
          tabIndex={-1}
          className={styles.detail}
        >
          <h2 id={`${project.id}-title`}>{project.title}</h2>
          <p>{project.opening}</p>
          <p>{project.next}</p>
          <a href="#lab-projects" className={styles.action}>Back to projects</a>
        </section>
      ))}
    </article>
  );
}
