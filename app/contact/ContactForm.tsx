"use client";

import { useState } from "react";
import styles from "./contact.module.css";

type ContactFormProps = {
  email: string;
};

type Errors = {
  name?: string;
  email?: string;
  message?: string;
};

export default function ContactForm({ email }: ContactFormProps) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): Errors {
    const newErrors: Errors = {};

    if (!name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!senderEmail.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!message.trim()) {
      newErrors.message = "Please enter a message.";
    }

    return newErrors;
  }

  function clearError(field: keyof Errors) {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setSubmitted(false);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`
    );

    setSubmitted(true);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="name" className={styles.label}>
          Name
        </label>
        <input
          id="name"
          type="text"
          className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            clearError("name");
          }}
          placeholder="Your name"
          aria-invalid={errors.name ? "true" : "false"}
        />
        {errors.name && <p className={styles.error}>{errors.name}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="email" className={styles.label}>
          Email
        </label>
        <input
          id="email"
          type="email"
          className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
          value={senderEmail}
          onChange={(e) => {
            setSenderEmail(e.target.value);
            clearError("email");
          }}
          placeholder="you@example.com"
          aria-invalid={errors.email ? "true" : "false"}
        />
        {errors.email && <p className={styles.error}>{errors.email}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="message" className={styles.label}>
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          className={`${styles.input} ${
            errors.message ? styles.inputError : ""
          }`}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearError("message");
          }}
          placeholder="Write your message here"
          aria-invalid={errors.message ? "true" : "false"}
        />
        {errors.message && <p className={styles.error}>{errors.message}</p>}
      </div>

      <button type="submit" className={styles.button}>
        Send Message
      </button>

      {submitted && (
        <p className={styles.success}>
          Thank you! Your email app should open with your message ready to
          send. If it doesn&apos;t, write to me directly at {email}.
        </p>
      )}
    </form>
  );
}