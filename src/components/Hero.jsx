import profile from "../assets/profile.jpeg";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="hero">

      <motion.img
        src={profile}
        alt="Profile"
        className="profile"
        animate={{ y: [0, -15, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      />

      <h1>
        Hi, I'm <span>Sireesha Bobbili</span>
      </h1>

      <TypeAnimation
        sequence={[
          "Full Stack Java Developer",
          2000,
          "Backend Developer",
          2000,
          "Frontend Developer",
          2000,
        ]}
        repeat={Infinity}
      />

      <p>
        Passionate Full Stack Developer specializing
        in Java, Spring Boot, React and scalable
        enterprise web applications.
      </p>

      <div className="hero-buttons">
        <a href="/resume.pdf" download className="btn">
          Download Resume
        </a>

        <a href="#contact" className="btn-outline">
          Contact Me
        </a>
      </div>
    </section>
  );
}