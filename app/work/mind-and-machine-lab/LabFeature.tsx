import Link from "next/link";
import styles from "./lab.module.css";

export const labMission =
  "Investigating intelligence across biological and artificial systems under uncertainty.";

export function LabFeature() {
  return (
    <section className={styles.feature} aria-labelledby="work-lab-title">
      <Link href="/work/mind-and-machine-lab" className={styles.featureLink}>
        <div style={{ display: "flex", width: "100%", alignItems: "center", justifyContent: "space-between", gap: "0.5rem 1rem", flexWrap: "wrap" }}>
          <p className={styles.eyebrow}>Research Lab</p>
          <span style={{ padding: "0.2rem 0.65rem", border: "1px solid var(--border)", borderRadius: "999px", background: "var(--success-soft)", color: "var(--success)", fontSize: "0.8125rem", fontWeight: 700 }}>Active</span>
        </div>
        <h2 id="work-lab-title">Mind &amp; Machine Lab</h2>
        <p className={styles.secondary}>{labMission}</p>
        <span className={styles.action}>Explore the lab</span>
      </Link>
    </section>
  );
}
