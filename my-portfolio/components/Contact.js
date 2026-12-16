import ContactForm from "./ContactForm";

const links = [
  {
    label: "Email",
    value: "rahull050217@gmail.com",
    href: "mailto:rahull050217@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/rahull050217-beep",
    href: "https://github.com/rahull050217-beep",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/rahull1517",
    href: "https://www.linkedin.com/in/rahull1517",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact-inner">
        <p className="section-label">Contact</p>
        <h2 className="section-title">
          Let&apos;s <span className="gradient">work together</span>
        </h2>
        <p className="contact-text">
          I&apos;m open to internships, freelance work and interesting projects.
          Send me a message and I&apos;ll get back to you.
        </p>

        <ContactForm />

        <div className="contact-grid">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.label === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="contact-card"
            >
              <span className="contact-label">{l.label}</span>
              <span className="contact-value">{l.value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}