import { motion } from "framer-motion";
import iqGatewayLogo from "../assets/IQGatewayImage.png";

const experiences = [
  {
    title: "Associate Software Developer",
    company: "IQGateway Pvt Ltd",
    location: "Bangalore",
    period: "Apr 2025 - May 2026",
    highlights: [
      "Developed full-stack SSO solutions with Google and Microsoft integrations using Java, Spring Boot, and React.",
      "Built and integrated secure RESTful APIs with frontend applications to support business workflows.",
      "Optimized PostgreSQL queries and schemas to improve performance, scalability, and reliability.",
      "Refactored frontend components to reduce redundancy and improve maintainability and efficiency.",
      "Wrote unit tests and contributed to improving code quality and test coverage.",
      "Used AI-assisted development practices to support debugging, implementation, and test case generation.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-header">
       
        <h2>Experience</h2>
        <p className="section-subtitle">
          Focused on building reliable, secure, and scalable web applications.
        </p>
      </div>

      <div className="experience-stack">
        {experiences.map((item, index) => (
          <motion.article
            key={item.title}
            className="experience-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <div className="experience-meta">
              <div className="experience-header-row">
                <div>
                  <span className="experience-period">{item.period}</span>
                  <h3>{item.title}</h3>
                  <h4>{item.company}, {item.location}</h4>
                </div>
                <div className="company-logo" aria-label="IQGateway logo">
                  <img src={iqGatewayLogo} alt="IQGateway logo" />
                </div>
              </div>
            </div>

            <ul className="experience-list">
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}