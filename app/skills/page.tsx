import Link from "next/link";
import SkillCard from "../../components/SkillCard";
import styles from "./skills.module.css";

const skillGroups = [
  { title: "Programming Languages", skills: ["Python", "Java", "JavaScript", "C", "SQL"] },
  { title: "Web Technologies", skills: ["HTML", "CSS", "React.js", "Next.js", "Django", "FastAPI"] },
  { title: "Databases", skills: ["MySQL", "DynamoDB"] },
  { title: "AI / ML & Data Analysis", skills: ["Machine Learning", "Explainable AI (XAI)", "Pandas", "NumPy"] },
  { title: "Core Concepts & Tools", skills: ["Data Structures & Algorithms", "OOP", "DBMS", "REST APIs", "Git", "GitHub"] },
  { title: "Cloud", skills: ["AWS", "Cloud Computing"] },
];

const projects = [
  {
    name: "EcoArchitect",
    description:
      "An Explainable Cloud Deployment Advisor that evaluates cost, carbon impact, latency, reliability, and resource requirements with weighted scoring and XAI explanations.",
  },
  {
    name: "AI-Driven Procurement Risk Assessment System",
    description:
      "A web app to identify corruption risks in government procurement using procurement patterns, vendor history, and risk-scoring with an interactive dashboard.",
  },
  {
    name: "Organ Donation Management System",
    description:
      "A web platform connecting donors, recipients, and hospitals with donor registration, organ availability tracking, and matching based on blood group and organ type.",
  },
];

export default function SkillsPage() {
  return (
    <main className={styles.skills}>
      <h1 className={styles.heading}>My Skills</h1>
      <p className={styles.lead}>
        Technologies I work with and what I enjoy building.
      </p>

      <div className={styles.grid}>
        {skillGroups.map((group) => (
          <SkillCard
            key={group.title}
            title={group.title}
            skills={group.skills}
          />
        ))}
      </div>

      <h2 className={styles.subheading}>Featured Projects</h2>
      <div className={styles.projectsGrid}>
        {projects.map((project) => (
          <div key={project.name} className={styles.projectCard}>
            <h3 className={styles.projectTitle}>{project.name}</h3>
            <p className={styles.projectText}>{project.description}</p>
          </div>
        ))}
      </div>

      <div className={styles.buttons}>
        <Link href="/contact" className={styles.primaryBtn}>
          Contact Me
        </Link>
      </div>
    </main>
  );
}