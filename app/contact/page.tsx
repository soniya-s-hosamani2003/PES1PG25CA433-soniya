import ContactForm from "./ContactForm";
import styles from "./contact.module.css";

const CONTACT_EMAIL = "soniyahosamani2003@gmail.com"; // replace with your real email

export default function ContactPage() {
  return (
    <main className={styles.contact}>
      <h1 className={styles.heading}>Contact Me</h1>
      <p className={styles.lead}>
        Have a question or an opportunity? Fill in the form below or email me
        directly.
      </p>

      <div className={styles.infoCard}>
        <p className={styles.infoRow}>
          <strong>Email:</strong>{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className={styles.link}>
            {CONTACT_EMAIL}
          </a>
        </p>
        <p className={styles.infoRow}>
          <strong>Location:</strong> Bengaluru, India
        </p>
        <p className={styles.infoRow}>
          <strong>University:</strong> PES University
        </p>
      </div>

      <div className={styles.formCard}>
        <ContactForm email={CONTACT_EMAIL} />
      </div>
    </main>
  );
}