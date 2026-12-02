import Link from "next/link";
import styles from "./page.module.css";

export default function AboutPage() {
  return (
    <main className={styles.about}>
      <h1 className={styles.heading}>About Me</h1>

      <p className={styles.lead}>
        I&apos;m Soniya S Hosamani, an MCA student and aspiring software
        developer based in Bengaluru.
      </p>

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>Who I Am</h2>
        <p className={styles.text}>
          I am passionate about Full-Stack Development and AI/ML. I enjoy
          learning new technologies and turning ideas into useful, working
          projects. My goal is to build scalable and efficient software
          solutions.
        </p>
      </section>

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>Education</h2>
        <ul className={styles.list}>
          <li>
            <strong>MCA</strong> (currently pursuing), PES University,
            Bengaluru
          </li>
          <li>
            <strong>BCA</strong> (completed), IBMR Business School, Hubli
          </li>
        </ul>
      </section>

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>What I Work With</h2>
        <ul className={styles.list}>
          <li>Languages: Python, Java, JavaScript</li>
          <li>Frameworks: Next.js, FastAPI</li>
          <li>Interests: Full-Stack Development, AI/ML</li>
        </ul>
      </section>

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>Projects I&apos;ve Built</h2>
        <ul className={styles.list}>
          <li>EcoArchitect: an Explainable Cloud Deployment Advisor</li>
          <li>AI-Driven Procurement Risk Assessment System</li>
           <li>Organ Donation Management System</li>
        </ul>
      </section>

      <div className={styles.buttons}>
        <Link href="/skills" className={styles.primaryBtn}>
          See My Skills
        </Link>
        <Link href="/contact" className={styles.secondaryBtn}>
          Contact Me
        </Link>
      </div>
    </main>
  );
}