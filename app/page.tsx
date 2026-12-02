import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.home}>
      <p className={styles.welcome}>WELCOME TO MY PORTFOLIO</p>

      <h1 className={styles.title}>
        Hi, I&apos;m <span className={styles.name}>Soniya S Hosamani</span>
      </h1>

      <h2 className={styles.role}>MCA Student | Aspiring Software Developer</h2>

      <p className={styles.intro}>
        I am currently pursuing my MCA at PES University, Bengaluru, after
        completing my BCA. I am passionate about Full-Stack Development and
        AI/ML, with hands-on experience in Python, Java, JavaScript, Next.js,
        and FastAPI. I have built projects like EcoArchitect - an Explainable
        Cloud Deployment Advisor, and an AI-Driven Procurement Risk Assessment
        System. My goal is to build scalable and efficient software solutions.
      </p>

      <div className={styles.buttons}>
        <Link href="/about" className={styles.primaryBtn}>
          About Me
        </Link>
        <Link href="/skills" className={styles.secondaryBtn}>
          Skills &amp; Projects
        </Link>
        <Link href="/contact" className={styles.secondaryBtn}>
          Contact Me
        </Link>
      </div>
    </main>
  );
}