"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiTerminal,
} from "react-icons/fi";
import {
  SiAmazons3,
  SiCloudinary,
  SiCss3,
  SiExpress,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FaJava, FaPhp } from "react-icons/fa";

const skillIcons = {
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  "Tailwind CSS": SiTailwindcss,
  HTML: SiHtml5,
  CSS: SiCss3,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  Java: FaJava,
  PHP: FaPhp,
  "REST APIs": FiTerminal,
  JWT: FiTerminal,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  "AWS S3": SiAmazons3,
  Cloudinary: SiCloudinary,
  Git: SiGithub,
  Postman: SiPostman,
};

const skills = {
  Frontend: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
  Backend: ["Node.js", "Express.js", "Java", "PHP", "REST APIs", "JWT"],
  DataAndCloud: ["MongoDB", "MySQL", "AWS S3", "Cloudinary", "Git", "Postman"],
};

const projects = [
  {
    number: "01",
    title: "CEYCOIR Management System",
    type: "Full-stack enterprise platform",
    description:
      "Role-based HR operations with secure authentication, leave and attendance tracking, approval workflows, and PDF reporting.",
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
  },
  {
    number: "02",
    title: "WallPix",
    type: "AI wallpaper management platform",
    description:
      "Responsive wallpaper platform with secure authentication, AI image generation, chatbot descriptions, search, and admin dashboards.",
    tech: ["MERN", "Python", "OpenAI API", "Gemini AI"],
  },
  {
    number: "03",
    title: "Online Room Booking",
    type: "MERN + TypeScript + AI",
    description:
      "User and employee booking flows with JWT authentication, password recovery, room management, availability updates, and an AI assistant.",
    tech: ["React", "TypeScript", "Node.js", "MongoDB", "Gemini AI"],
  },
];

const experience = [
  {
    role: "Software Engineering Intern",
    company: "Codezilla",
    period: "May 2026 - Dec 2026",
    points: [
      "Built full-stack applications and backend APIs using React, TypeScript, Node.js, Express.js, MongoDB, and MySQL.",
      "Implemented authentication, database queries, REST APIs, payment workflows, and cloud integrations.",
      "Collaborated through GitHub workflows and validated APIs with Postman.",
    ],
  },
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
};

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error);
      setForm({ name: "", email: "", subject: "", message: "" });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          <span>Name</span>
          <input name="name" value={form.name} onChange={updateField} placeholder="Your name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" required />
        </label>
      </div>
      <label>
        <span>Subject</span>
        <input name="subject" value={form.subject} onChange={updateField} placeholder="Project or opportunity" required />
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" value={form.message} onChange={updateField} placeholder="Tell me about your idea..." rows="5" required />
      </label>
      <button type="submit" className="primary-button" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send Message"} <FiArrowUpRight />
      </button>
      {status === "sent" && <p className="form-status success">Message sent successfully.</p>}
      {status === "error" && <p className="form-status error">Unable to send. Please email me directly.</p>}
    </form>
  );
}

export default function PortfolioHome() {
  const [theme, setTheme] = useState("cyan");
  const [menuOpen, setMenuOpen] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [cursorTrail, setCursorTrail] = useState([]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    let trailTimer;
    const moveCursor = (event) => {
      setCursor({ x: event.clientX, y: event.clientY });
      clearTimeout(trailTimer);
      trailTimer = setTimeout(() => {
        setCursorTrail((trail) => [
          { x: event.clientX, y: event.clientY, id: Date.now() },
          ...trail,
        ].slice(0, 7));
      }, 24);
    };
    const updateProgress = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = height > 0 ? window.scrollY / height : 0;
      document.documentElement.style.setProperty("--scroll-progress", progress);
    };
    window.addEventListener("pointermove", moveCursor);
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener("pointermove", moveCursor);
      window.removeEventListener("scroll", updateProgress);
    };
  }, []);

  const navItems = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

  return (
    <motion.main
      initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
      animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="portfolio-shell"
    >
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-glow" style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }} aria-hidden="true" />
      <div className="cursor-ring" style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }} aria-hidden="true" />
      {cursorTrail.map((point, index) => (
        <span
          key={point.id}
          className="cursor-trail"
          style={{
            transform: `translate3d(${point.x}px, ${point.y}px, 0) scale(${1 - index * 0.1})`,
            opacity: 0.34 - index * 0.04,
          }}
          aria-hidden="true"
        />
      ))}
      <div className="space-grid" aria-hidden="true" />
      <div className="star-field" aria-hidden="true" />

      <header className="floating-header">
        <Link href="#home" className="brand-mark" aria-label="Manjitha Kavishan home">
          <span className="brand-orb" />
          <span>Manjitha<span className="brand-dot">.</span></span>
        </Link>

        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`}>
          {navItems.map((item) => (
            <Link key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {item}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <div className="theme-switcher" aria-label="Choose accent theme">
            {["cyan", "violet", "mint"].map((color) => (
              <button
                key={color}
                className={theme === color ? "active" : ""}
                onClick={() => setTheme(color)}
                aria-label={`Use ${color} theme`}
              />
            ))}
          </div>
          <Link href="#contact" className="hire-button">
            Hire Me <FiArrowUpRight />
          </Link>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            <span />
            <span />
          </button>
        </div>
      </header>

      <section id="home" className="hero-section section-wrap">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-copy"
        >
          <div className="eyebrow"><span /> Full-Stack Developer</div>
          <p className="hero-kicker">Hello, I&apos;m</p>
          <h1>
            <span className="name-outline">Manjitha</span>
            <span className="name-solid">Kavishan</span>
          </h1>
          <div className="terminal-card">
            <div className="terminal-bar">
              <span className="terminal-dots"><i key="red" /><i key="yellow" /><i key="green" /></span>
              <span>manjitha.sh</span>
              <span className="terminal-badge">main</span>
            </div>
            <div className="terminal-body">
              <p><span>$</span> whoami</p>
              <strong>Software Engineer</strong>
              <p className="terminal-output">Full-stack developer building reliable, scalable and user-focused digital products.</p>
            </div>
          </div>
          <p className="hero-summary">
            BSc (Hons) IT undergraduate and full-stack developer experienced in React, TypeScript,
            Node.js, Express.js, MongoDB, MySQL, REST APIs and cloud integrations.
          </p>
          <div className="hero-actions">
            <Link href="/ManjithaKavishan-SLIIT.pdf" target="_blank" className="primary-button">
              View Resume <FiDownload />
            </Link>
            <Link href="#projects" className="text-button">Explore Projects <FiArrowUpRight /></Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.86, rotateY: -12 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="portrait-stage"
        >
          <div className="portrait-halo halo-one" />
          <div className="portrait-halo halo-two" />
          <div className="portrait-halo halo-three" />
          <div className="portrait-frame">
            <Image
              src="/Gemini_Generated_Image_i5no45i5no45i5no.png"
              alt="Manjitha Kavishan"
              fill
              priority
              sizes="(max-width: 768px) 320px, 460px"
              className="portrait-image"
            />
          </div>
          <div className="floating-code code-one">&lt;dev /&gt;</div>
          <div className="floating-code code-two">{`{ build: true }`}</div>
          <div className="project-count"><strong>6+</strong><span>Projects</span></div>
          <div className="orbit-dot dot-one" />
          <div className="orbit-dot dot-two" />
        </motion.div>

        <div className="scroll-cue"><span /> Scroll to explore</div>
      </section>

      <section id="about" className="section-wrap content-section">
        <motion.div {...reveal} className="section-heading">
          <span className="section-label"><i /> About me</span>
          <h2>Engineer. Builder. <em>Problem solver.</em></h2>
        </motion.div>
        <motion.div {...reveal} className="about-grid">
          <div className="about-copy">
            <p>
              I&apos;m a Sri Lankan software engineering undergraduate and full-stack developer who enjoys turning complex problems into simple, dependable products.
            </p>
            <p>
              My work spans structured REST API development, authentication, payment workflows, layered architecture, cloud integrations, and responsive interfaces.
            </p>
          </div>
          <div className="info-panel">
            <div><FiMapPin /><span>Malabe, Sri Lanka</span></div>
            <div><FiPhone /><span>+94 76 468 7979</span></div>
            <div><FiMail /><span>manjikavi8@gmail.com</span></div>
            <div><FiTerminal /><span>Open to software engineering opportunities</span></div>
          </div>
        </motion.div>
      </section>

      <section id="skills" className="section-wrap content-section">
        <motion.div {...reveal} className="section-heading centered">
          <span className="section-label"><i /> Expertise</span>
          <h2>Skills &amp; <em>Technologies</em></h2>
          <p>A practical toolkit for building complete web products from interface to infrastructure.</p>
        </motion.div>
        <div className="skills-grid">
          {Object.entries(skills).map(([group, items], index) => (
            <motion.article
              key={group}
              {...reveal}
              transition={{ delay: index * 0.08 }}
              className="skill-card"
            >
              <div className="skill-card-heading">
                <div>
                  <div className="card-kicker">0{index + 1} / STACK</div>
                  <h3>{group === "DataAndCloud" ? "Data & Cloud" : group}</h3>
                </div>
                <span className="skill-count">{items.length} tools</span>
              </div>
              <div className="skill-icon-grid">
                {items.map((item) => {
                  const Icon = skillIcons[item];
                  return (
                    <motion.div
                      key={item}
                      whileHover={{ y: -7, scale: 1.025 }}
                      whileTap={{ scale: 0.98 }}
                      className="skill-icon-card"
                    >
                      <span className="skill-icon-glow" />
                      {Icon && <Icon aria-hidden="true" />}
                      <span>{item}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="tech-marquee" aria-label="Technology list">
          <div className="tech-marquee-track">
            {[...Object.values(skills).flat(), ...Object.values(skills).flat()].map((item, index) => {
              const Icon = skillIcons[item];
              return (
                <span key={`${item}-${index}`}>
                  {Icon && <Icon aria-hidden="true" />}
                  {item}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      <section id="projects" className="section-wrap content-section">
        <motion.div {...reveal} className="section-heading">
          <span className="section-label"><i /> Selected work</span>
          <h2>Projects built with <em>purpose.</em></h2>
        </motion.div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              {...reveal}
              transition={{ delay: index * 0.08 }}
              className="project-card"
            >
              <div key="top" className="project-top"><span>{project.number}</span><FiArrowUpRight /></div>
              <div key="visual" className="project-visual" aria-hidden="true">
                <div className="visual-window"><i key="red" /><i key="yellow" /><i key="green" /></div>
                <div className="visual-sphere" />
              </div>
              <span key="type" className="project-type">{project.type}</span>
              <h3 key="title">{project.title}</h3>
              <p key="description">{project.description}</p>
              <div key="tags" className="skill-tags">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="experience" className="section-wrap content-section">
        <motion.div {...reveal} className="section-heading">
          <span className="section-label"><i /> Experience</span>
          <h2>Where I&apos;ve <em>contributed.</em></h2>
        </motion.div>
        <div className="timeline">
          {experience.map((item) => (
            <motion.article {...reveal} key={item.company} className="timeline-card">
              <div key="node" className="timeline-node" />
              <div key="date" className="timeline-date">{item.period}<strong>1 Year</strong></div>
              <div key="details">
                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            </motion.article>
          ))}
          <motion.article {...reveal} className="education-card">
            <div key="node" className="timeline-node" />
            <div key="date" className="timeline-date">2023 - Present</div>
            <div key="details">
              <h3>BSc (Hons) Information Technology</h3>
              <h4>Software Engineering - SLIIT</h4>
              <p>Expected graduation: 2027</p>
            </div>
          </motion.article>
        </div>
      </section>

      <section id="contact" className="section-wrap contact-section">
        <motion.div {...reveal}>
          <span className="section-label"><i /> Let&apos;s connect</span>
          <h2>Have an idea?</h2>
          <h2 className="gradient-text">Let&apos;s build it.</h2>
          <p>I&apos;m open to graduate roles, internships and freelance software projects.</p>
          <div className="contact-links">
            <a href="https://github.com/manji13" target="_blank" rel="noreferrer"><FiGithub /><span>GitHub</span></a>
            <a href="https://www.linkedin.com/in/manjitha-kavishan-35b645339/" target="_blank" rel="noreferrer"><FiLinkedin /><span>LinkedIn</span></a>
            <a href="mailto:manjikavi8@gmail.com"><FiMail /><span>Email</span></a>
          </div>
        </motion.div>
        <motion.div {...reveal}>
          <ContactForm />
        </motion.div>
      </section>

      <footer className="section-wrap footer">
        <span>© 2026 Manjitha Kavishan</span>
        <span>Designed and built with Next.js</span>
      </footer>
    </motion.main>
  );
}
