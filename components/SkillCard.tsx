import styles from "./SkillCard.module.css";

type SkillCardProps = {
  title: string;
  skills: string[];
};

export default function SkillCard({ title, skills }: SkillCardProps) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <ul className={styles.tags}>
        {skills.map((skill) => (
          <li key={skill} className={styles.tag}>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}