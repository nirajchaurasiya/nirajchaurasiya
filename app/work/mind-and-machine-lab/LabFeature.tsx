import Link from "next/link";
import styles from "./lab.module.css";

export const labMission =
  "Investigating intelligence across biological and artificial systems under uncertainty.";

export function LabFeature() {
  return (
    <section className={styles.feature} aria-labelledby="work-lab-title">
      <Link href="/work/mind-and-machine-lab" className={styles.featureLink}>
        <p className={styles.eyebrow}>Research lab</p>
        <h2 id="work-lab-title">Mind &amp; Machine Lab</h2>
        <p className={styles.secondary}>{labMission}</p>
        <span className={styles.action}>Explore the lab</span>
      </Link>
    </section>
  );
}
