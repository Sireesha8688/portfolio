import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub } from "react-icons/fa";

const contactLinks = [
  {
    icon: <FaEnvelope />,
    label: "Email",
    value: "sireeshabobbili9@gmail.com",
    href: "mailto:sireeshabobbili9@gmail.com",
  },
  {
    icon: <FaPhoneAlt />,
    label: "Phone",
    value: "+91 93982 60057",
    href: "tel:+919398260057",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="section-header">
        
        <h2>Contact</h2>
      </div>

      <div className="glass contact-card">
        <div className="contact-list">
          {contactLinks.map((item) => (
            <a key={item.label} href={item.href} className="contact-item" target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined}>
              <span className="contact-icon">{item.icon}</span>
              <span>
                <strong>{item.label}</strong>
                <small>{item.value}</small>
              </span>
            </a>
          ))}
        </div>

        <div className="socials">
          <a
            href="https://www.linkedin.com/in/sireesha-bobbili-6b342620b"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a href="https://github.com/Sireesha8688" target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
        </div>
      </div>
    </section>
  );
}