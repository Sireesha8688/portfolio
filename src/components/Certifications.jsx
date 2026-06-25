import { motion } from "framer-motion";

const certifications = [
  {
    title: "Java Full Stack Development",
    provider: "Tap Academy",
    description:
      "Built practical skills in frontend, backend, and database integration using Java-based full stack development workflows.",
  },
  {
    title: "AI-ML Internship",
    provider: "Internship Program",
    description:
      "Gained exposure to machine learning concepts, problem solving, and applied AI-driven development practices.",
  },
  {
    title: "Cyber Security Internship",
    provider: "Internship Program",
    description:
      "Developed awareness of secure coding practices, system safety, and digital security fundamentals.",
  },
  {
    title: "IBM Skill Build",
    provider: "IBM",
    description:
      "Completed structured learning modules focused on modern technical skills and professional development.",
  },
  {
    title: "Employability Soft Skills",
    provider: "Training Program",
    description:
      "Strengthened communication, collaboration, and workplace readiness for professional environments.",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="section-header">
        
        <h2>Certifications</h2>
        <p className="section-subtitle">
          Practical training and professional development that complements hands-on engineering work.
        </p>
      </div>

      <div className="cert-grid">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.title}
            className="cert-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            whileHover={{ y: -6, scale: 1.01 }}
          >
            <h3 className="cert-title">{cert.title}</h3>
            <p className="cert-provider">{cert.provider}</p>
            <p className="cert-description">{cert.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}