import { motion } from "framer-motion";

const projects = [
  {
    title: "Traffic Management System",
    tech: "React, Java, Spring Boot, Oracle",
    description:
      "Built a centralized system for traffic police to log offenses, assign fines, and track payments with complete vehicle offense history. Developed RTO modules for vehicle registration and ownership transfer with automated checks to block transfers until fines are cleared. Enabled dynamic management of offense types and fine rules by RTO officers. Improved coordination, transparency, and efficiency between Traffic Police and RTO operations through secure, role-based workflows..",
    github: "https://github.com/Sireesha8688/Traffic-Management-System",
  },
  {
    title: "Hospital Admission, Room Transfer & Discharge Management System",
    tech: "React, Java, Spring Boot, MongoDB",
    description:
      "Designed and implemented an automated hospital admission and insurance claims management platform supporting patients, hospitals, insurers, and administrators. Enabled real-time room management, patient admission/transfer workflows, and end-to-end insurance claim processing with role-based access.",
    github: "https://github.com/Sireesha8688/Hospital-Management-System",
  },
  {
    title: "Food Delivery App",
    tech: "JDBC, JSP, Servlets, JavaScript, MySQL, Tomcat",
    description:
      "Developed a dynamic web application for online food ordering and delivery, enabling users to browse restaurants, view menus, and place orders seamlessly.",
    github: "https://github.com/Sireesha8688/OnlineFoodDeliveryApp",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-header">
      
        <h2>Projects</h2>
        <p className="section-subtitle">
          A concise view of the practical systems and applications I have built.
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            className="project-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            whileHover={{ y: -6, scale: 1.01 }}
          >
            <span className="project-category">{project.tech}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
              View Project
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
