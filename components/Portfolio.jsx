"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Sun, Moon, Github, Linkedin,
  Mail, Code2, Sparkles, ExternalLink, Download, MessageCircle, MapPin,
  Layers3, MousePointer2, Send, CheckCircle2, AlertCircle, ChevronRight
} from "lucide-react";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

const nav = ["Home", "About", "Skills", "Projects", "Services", "Journey", "Contact"];
const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.32, ease: "easeOut" } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.035 } } };

function SectionHeading({ eyebrow, title, text, align = "left" }) {
  return <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className={`section-heading ${align === "center" ? "center" : ""}`}>
    <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </motion.div>;
}

function ProjectPreview({ project }) {
  return (
    <div className="project-preview-image">
      <Image
        src={`/images/projects/${project.slug}.svg`}
        alt={`${project.name} website visual preview`}
        fill
        sizes="(max-width: 800px) 92vw, 48vw"
        loading="lazy"
        unoptimized
        className="project-thumb"
      />
      <span className="preview-caption">PROJECT VISUAL</span>
    </div>
  );
}

export default function Portfolio() {
  const reduceMotion = useReducedMotion();
  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [formState, setFormState] = useState({ status: "idle", message: "" });

  useEffect(() => {
    const saved = localStorage.getItem("hamid-theme");
    if (saved === "dark" || saved === "light") setTheme(saved);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("hamid-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) {
        const label = nav.find((item) => item.toLowerCase() === visible.target.id);
        if (label) setActive(label);
      }
    }, { rootMargin: "-18% 0px -65% 0px", threshold: [0, 0.15, 0.35] });

    nav.forEach((item) => {
      const section = document.getElementById(item.toLowerCase());
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setRoleIndex((n) => (n + 1) % 3), 4200);
    return () => window.clearInterval(id);
  }, []);

  const goTo = (label) => {
    setMenuOpen(false);
    document.getElementById(label.toLowerCase())?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };
  const updateForm = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function submitForm(e) {
    e.preventDefault();
    setFormState({ status: "loading", message: "Sending your message…" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to send your message.");
      setFormState({ status: "success", message: "Thanks — your message has been sent." });
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (error) {
      setFormState({ status: "error", message: error.message || "Something went wrong." });
    }
  }

  return <div className="site-shell">
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); goTo("Home"); }} aria-label="Hamid Raza home"><span className="brand-mark">H<span>R</span></span><span className="brand-name">HAMID RAZA<small>FULL-STACK DEVELOPER</small></span></a>
      <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
        {nav.map((item) => <button key={item} onClick={() => goTo(item)} className={active === item ? "nav-link active" : "nav-link"}>{item}</button>)}
      </nav>
      <div className="nav-actions">
        <button className="theme-toggle" onClick={() => setTheme((t) => t === "light" ? "dark" : "light")} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>{theme === "light" ? <Moon size={17}/> : <Sun size={17}/>}</button>
        <button className="button button-primary nav-cta" onClick={() => goTo("Contact")}>Let&apos;s Talk <ArrowUpRight size={16}/></button>
        <button className="mobile-menu" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((v) => !v)}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section id="home" className="hero section-wrap">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="availability"><span className="availability-dot"/> AVAILABLE FOR COLLABORATION</motion.div>
            <motion.p variants={fadeUp} className="hero-intro">HELLO, I&apos;M <span>HAMID RAZA</span></motion.p>
            <motion.h1 variants={fadeUp}>Building digital<br/><span className="headline-accent">experiences</span> that<br/>make an impact<span className="blue-period">.</span></motion.h1>
            
<motion.div variants={fadeUp} className="role-line">
  <span className="role-prefix">I&apos;M A</span>
  <AnimatePresence mode="wait">
    <motion.span
      key={roleIndex}
      className="animated-role"
      initial={{ y: 14, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -12, opacity: 0 }}
      transition={{ duration: 0.28 }}
    >
      {["Full-Stack Developer", "Frontend Developer", "Web Application Developer"][roleIndex]}
    </motion.span>
  </AnimatePresence>
</motion.div>

<motion.p variants={fadeUp} className="hero-description">
  {profile.shortSummary}
</motion.p>

            <motion.p variants={fadeUp} className="hero-description">{profile.shortSummary}</motion.p>
            <motion.div variants={fadeUp} className="hero-buttons"><button className="button button-primary" onClick={() => goTo("Projects")}>Explore My Work <ArrowUpRight size={17}/></button><button className="button button-outline" onClick={() => goTo("Contact")}>Let&apos;s Talk <MessageCircle size={16}/></button></motion.div>
            <motion.div variants={fadeUp} className="hero-socials"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href={`mailto:${profile.email}`}><Mail size={17}/> Email</a></motion.div>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={reduceMotion ? false : { opacity: 0, x: 35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduceMotion ? 0 : .45, delay: reduceMotion ? 0 : .08 }}>
          <div className="hero-image-frame"><Image src="/images/workspace.png" alt="Hamid working at his developer desk" fill priority sizes="(max-width: 900px) 90vw, 48vw" className="workspace-image"/></div>
          <div className="hero-image-caption"><span className="caption-icon"><Code2 size={18}/></span><span><b>Ideas into interfaces</b><small>Design · Develop · Deliver</small></span><ArrowUpRight size={18}/></div>
          <div className="floating-chip chip-code"><Code2 size={17}/><span>Clean code</span></div>
          <div className="floating-chip chip-stack"><Layers3 size={17}/><span>Modern stack</span></div>
          <div className="visual-index">01 <span>/ 07</span></div>
        </motion.div>
        <button className="scroll-cue" onClick={() => goTo("About")}><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></button>
        <div className="hero-watermark">PORTFOLIO / 2026</div>
      </section>

      <section id="about" className="section section-muted">
        <div className="section-wrap about-grid">
          <motion.div className="about-image-wrap" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="about-image"><Image src="/images/profile.png" alt="Portrait of Hamid Raza" fill sizes="(max-width: 800px) 80vw, 38vw" className="profile-image"/></div>
            <div className="about-image-tag"><span>HR</span><small>THE PERSON<br/>BEHIND THE CODE</small></div>
            <div className="about-outline" />
          </motion.div>
          <div className="about-copy">
            <SectionHeading eyebrow="A LITTLE INTRODUCTION" title="More about me" text="Curiosity, creativity and code — the ingredients behind every build."/>
            <p className="body-copy">{profile.summary}</p>
            <p className="body-copy muted-copy">I enjoy exploring how thoughtful design and practical engineering can come together to solve everyday problems. My learning journey is hands-on: building projects, testing ideas and improving with every iteration.</p>
            <div className="about-facts"><div><span className="fact-icon"><MapPin size={17}/></span><span><small>BASED IN</small><b>{profile.location}</b></span></div><div><span className="fact-icon"><Layers3 size={17}/></span><span><small>LEARNING AT</small><b>{profile.education}</b></span></div></div>
            <a className="text-link" href="/resume/hamid-raza-cv.pdf" download>Download my CV <Download size={16}/></a>
          </div>
        </div>
      </section>

      <section id="skills" className="section skills-section">
        <div className="section-wrap">
          <div className="skills-layout">
            <div className="vertical-label">SKILLS <span> / WHAT I WORK WITH</span></div>
            <div className="skills-panel">
              <SectionHeading eyebrow="TOOLS OF THE TRADE" title="What I do" text="I am from Pakistan and currently developing my skills in modern web technologies. I enjoy building creative, responsive and functional digital experiences while continuously improving my development journey." align="center"/>
              <motion.div className="skills-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }}>
                {skills.map((skill, i) => <motion.div key={skill.name} variants={fadeUp} className={`skill-card skill-offset-${i % 5}`}>
                  <div className="skill-logo"><Image src={`/images/skills/${skill.file}`} alt={`${skill.name} logo`} width={48} height={48}/></div><b>{skill.name}</b><span>{skill.group}</span>
                </motion.div>)}
              </motion.div>
              <div className="skills-footnote"><span><Sparkles size={15}/> ALWAYS LEARNING, ALWAYS BUILDING</span><span>10 TECHNOLOGIES</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="section section-muted">
        <div className="section-wrap">
          <SectionHeading eyebrow="A FEW THINGS I'VE BUILT" title="Selected projects" text="Turning ideas into functional digital experiences."/>
          <motion.div className="projects-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .1 }}>
            {projects.map((project) => <motion.article variants={fadeUp} className="project-card" key={project.name}>
              <a className="project-preview-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live website`}><ProjectPreview project={project}/><span className="preview-open"><ExternalLink size={17}/></span></a>
              <div className="project-info"><div className="project-meta"><span>PROJECT / {project.number}</span><span>{project.type}</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div><a className="text-link" href={project.url} target="_blank" rel="noreferrer">Visit live project <ArrowUpRight size={16}/></a></div>
            </motion.article>)}
          </motion.div>
          <p className="project-note"><span className="note-mark">i</span> Project visuals are locally bundled portfolio mockups. Open each live link to explore the actual project.</p>
        </div>
      </section>

      <section id="services" className="section">
        <div className="section-wrap">
          <SectionHeading eyebrow="HOW I CAN HELP" title="Services & capabilities" text="Practical development support for ideas that deserve a thoughtful digital presence."/>
          <motion.div className="services-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }}>
            {services.map((service, i) => { const Icon = service.icon; return <motion.div variants={fadeUp} className="service-card" key={service.title}><div className="service-top"><span className="service-icon"><Icon size={21}/></span><span className="service-number">0{i+1}</span></div><h3>{service.title}</h3><p>{service.text}</p><span className="service-arrow"><ArrowUpRight size={18}/></span></motion.div>; })}
          </motion.div>
        </div>
      </section>

      <section id="journey" className="section section-muted journey-section">
        <div className="section-wrap journey-grid">
          <div><SectionHeading eyebrow="THE LEARNING NEVER STOPS" title="My development journey" text="A practical learning path shaped by curiosity, experimentation and building real projects."/></div>
          <div className="timeline">
            <motion.div className="timeline-item" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}><span className="timeline-dot"/><span className="timeline-label">EDUCATION</span><h3>{profile.education}</h3><p>{profile.course}</p><small>Learning modern web development and AI-assisted workflows.</small></motion.div>
            <motion.div className="timeline-item" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}><span className="timeline-dot"/><span className="timeline-label">HANDS-ON PRACTICE</span><h3>Learning by building</h3><p>Personal web application projects</p><small>Exploring frontend interfaces, APIs, databases and deployment through practical work.</small></motion.div>
            <motion.div className="timeline-item" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}><span className="timeline-dot"/><span className="timeline-label">NEXT CHAPTER</span><h3>Keep improving</h3><p>Better experiences, one iteration at a time</p><small>Continuing to strengthen fundamentals and create useful digital products.</small></motion.div>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="section-wrap">
          <div className="contact-banner"><div className="contact-banner-orb"/><div className="contact-banner-copy"><span className="eyebrow light-eyebrow"><span className="eyebrow-dot"/> OPEN TO OPPORTUNITIES</span><h2>Have a project<br/>in mind<span className="blue-period">?</span></h2><p>Let&apos;s build something amazing together.</p></div><a className="button button-white" href={`mailto:${profile.email}`}>Start a conversation <ArrowUpRight size={17}/></a></div>
          <div className="contact-grid">
            <div className="contact-details"><SectionHeading eyebrow="GET IN TOUCH" title="Let's connect" text="Have a question, an idea or an opportunity? Send a note and I’ll get back to you."/>
              <a className="contact-method" href={`mailto:${profile.email}`}><span><Mail size={19}/></span><div><small>EMAIL ME</small><b>{profile.email}</b></div><ArrowUpRight size={17}/></a>
              <a className="contact-method" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer"><span><MessageCircle size={19}/></span><div><small>WHATSAPP</small><b>{profile.phoneDisplay}</b></div><ArrowUpRight size={17}/></a>
              <div className="contact-socials"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a></div>
            </div>
            <form className="contact-form" onSubmit={submitForm}>
              <div className="form-row"><label>FULL NAME<input name="name" value={form.name} onChange={updateForm} placeholder="Your name" minLength={2} maxLength={80} required/></label><label>EMAIL ADDRESS<input name="email" type="email" value={form.email} onChange={updateForm} placeholder="you@example.com" maxLength={120} required/></label></div>
              <label>SUBJECT<input name="subject" value={form.subject} onChange={updateForm} placeholder="What would you like to discuss?" minLength={2} maxLength={120} required/></label>
              <label>MESSAGE<textarea name="message" value={form.message} onChange={updateForm} placeholder="Tell me a little about your idea…" minLength={10} maxLength={4000} rows={5} required/></label>
              <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={updateForm}/></label></div>
              <div className="form-bottom"><span className="form-helper">Your details are only used to respond to your message.</span><button className="button button-primary" type="submit" disabled={formState.status === "loading"}>{formState.status === "loading" ? "Sending…" : "Send message"} <Send size={15}/></button></div>
              {formState.status !== "idle" && <p className={`form-status ${formState.status}`} role="status">{formState.status === "success" ? <CheckCircle2 size={17}/> : formState.status === "error" ? <AlertCircle size={17}/> : <Sparkles size={17}/>} {formState.message}</p>}
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer"><div className="section-wrap"><div className="footer-main"><a className="brand footer-brand" href="#home" onClick={(e) => {e.preventDefault();goTo("Home");}}><span className="brand-mark">H<span>R</span></span><span className="brand-name">HAMID RAZA<small>FULL-STACK DEVELOPER</small></span></a><p>Thoughtful code.<br/>Meaningful experiences.</p><div className="footer-socials"><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Hamid Raza. All rights reserved.</span><div>{nav.map((n) => <button key={n} onClick={() => goTo(n)}>{n}</button>)}</div><a href="#home" onClick={(e) => {e.preventDefault();goTo("Home");}}>BACK TO TOP ↑</a></div></div></footer>
  </div>;
}
