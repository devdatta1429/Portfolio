import React, { useState, useEffect } from 'react';
import {
  House,
  User,
  Briefcase,
  Code,
  FolderOpen,
  GraduationCap,
  Mail,
  FileText,
  Menu,
  X,
  ExternalLink,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Github,
  Linkedin,
  MapPin,
  Calendar,
  Award,
  Star,
  MessageCircle,
  Heart,
  Coffee,
  Instagram,
} from 'lucide-react';
import { TypewriterText, CyclingTypewriter, DecryptedText } from './components/HeroAnimations';
import {
  PROFILE,
  ABOUT,
  EXPERIENCE,
  SKILL_CATEGORIES,
  DE_PROJECTS,
  DA_PROJECTS,
  PROJECTS,
  EDUCATION,
  CERTIFICATIONS,
} from './data/portfolio';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', Icon: House },
  { id: 'about', label: 'About', Icon: User },
  { id: 'experience', label: 'Experience', Icon: Briefcase },
  { id: 'skills', label: 'Skills', Icon: Code },
  { id: 'projects', label: 'Projects', Icon: FolderOpen },
  { id: 'education', label: 'Education', Icon: GraduationCap },
  { id: 'contact', label: 'Contact', Icon: Mail },
];

function FloatingCircles() {
  return (
    <div className="animated-background" aria-hidden="true">
      <div className="floating-circle" />
      <div className="floating-circle" />
      <div className="floating-circle" />
    </div>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [deIndex, setDeIndex] = useState(0);
  const [daIndex, setDaIndex] = useState(0);
  const [projectIndex, setProjectIndex] = useState(0);
  const [eduTab, setEduTab] = useState('education');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const y = window.scrollY + 180;
      for (const item of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= y) {
          setActiveNav(item.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentDe = DE_PROJECTS[deIndex];
  const currentDa = DA_PROJECTS[daIndex];
  const currentProject = PROJECTS[projectIndex];
  const eduItems = eduTab === 'education' ? EDUCATION : CERTIFICATIONS;

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-wrapper">
          <div className="navbar-container">
            <a
              href="#home"
              className="navbar-brand"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('home');
              }}
            >
              <img src="/brand-logo.jpg" alt="Devdatta Thorat" className="brand-logo-img" />
              <span className="brand-text">{PROFILE.brand}</span>
            </a>

            <div className="navbar-nav desktop">
              <div className="nav-pills">
                {NAV_ITEMS.map(({ id, label, Icon }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className={`nav-pill ${activeNav === id ? 'active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(id);
                    }}
                  >
                    <span className="pill-content">
                      <Icon className="pill-icon" size={16} />
                      <span className="pill-text">{label}</span>
                    </span>
                    <span className="pill-glow" />
                  </a>
                ))}
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="nav-pill resume-pill"
                >
                  <span className="pill-content">
                    <FileText className="pill-icon" size={16} />
                    <span className="pill-text">Resume</span>
                  </span>
                  <span className="pill-glow resume-glow" />
                </a>
              </div>
            </div>

            <button
              className="mobile-toggle"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span className="toggle-icon">
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </span>
            </button>
          </div>

          {mobileOpen && (
            <div className="navbar-nav mobile" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {NAV_ITEMS.map(({ id, label, Icon }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`nav-pill ${activeNav === id ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(id);
                  }}
                >
                  <span className="pill-content">
                    <Icon className="pill-icon" size={16} />
                    <span className="pill-text">{label}</span>
                  </span>
                </a>
              ))}
              <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer" className="nav-pill resume-pill">
                <span className="pill-content">
                  <FileText className="pill-icon" size={16} />
                  <span className="pill-text">Resume</span>
                </span>
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <FloatingCircles />
        <div className="hero-background-text" aria-hidden="true">
          {PROFILE.bgText}
        </div>
        <div className="hero-gradient-orb hero-gradient-orb-1" />
        <div className="hero-gradient-orb hero-gradient-orb-2" />
        <div className="hero-gradient-orb hero-gradient-orb-3" />

        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-greeting">
              <span className="text-type hero-greeting-typewriter">
                <TypewriterText text={PROFILE.greeting} />
              </span>
            </div>

            <h1 className="hero-name">
              <span className="name-highlight">
                <DecryptedText text={PROFILE.name} />
              </span>
            </h1>

            <h2 className="hero-title">
              <span className="text-type hero-title-typewriter">
                <CyclingTypewriter
                  texts={['Data Engineer', 'Big Data Analytics', 'Applied AI Engineer']}
                />
              </span>
            </h2>

            <p className="hero-description">{PROFILE.description}</p>

            <div className="hero-actions">
              <a
                href="#contact"
                className="cta-button primary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('contact');
                }}
              >
                <span>Get In Touch</span>
                <ExternalLink size={18} />
              </a>
              <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer" className="cta-button secondary">
                <span>View Resume</span>
              </a>
            </div>

            <div className="hero-social">
              <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href={`mailto:${PROFILE.email}`} className="social-link" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div className="hero-scroll-indicator">
            <button className="scroll-button" onClick={() => scrollTo('about')} aria-label="Scroll to About">
              <ChevronDown size={24} />
            </button>
          </div>
        </div>
      </section>

      {/* 01 ABOUT */}
      <section id="about" className="about">
        <FloatingCircles />
        <div className="about-gradient-orb about-gradient-orb-1" />
        <div className="about-gradient-orb about-gradient-orb-2" />

        <div className="about-container">
          <div className="about-content">
            <div className="section-header">
              <span className="section-number">01</span>
              <h2 className="section-title">About Me</h2>
            </div>

            <div className="about-main">
              <div className="about-text">
                {ABOUT.paragraphs.map((p, i) => (
                  <p key={i} className="about-paragraph">
                    {p}
                  </p>
                ))}
              </div>

              <div className="about-stats">
                {ABOUT.stats.map((s) => (
                  <div key={s.label} className="stat-item">
                    <div className="stat-number">{s.number}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 EXPERIENCE */}
      <section id="experience" className="experience">
        <FloatingCircles />
        <div className="experience-gradient-orb experience-gradient-orb-1" />
        <div className="experience-gradient-orb experience-gradient-orb-2" />

        <div className="experience-container">
          <div className="experience-content">
            <div className="section-header">
              <span className="section-number">02</span>
              <h2 className="section-title">Experience</h2>
            </div>

            <div className="experience-main">
              <div className="experience-timeline">
                <div className="timeline-line" />
                {EXPERIENCE.map((exp, idx) => (
                  <div key={idx} className={`timeline-item ${idx % 2 === 1 ? 'reverse' : ''}`}>
                    <div className="timeline-dot" />
                    <div className="timeline-content">
                      <div className="timeline-header">
                        <h3 className="timeline-title">{exp.title}</h3>
                        <span className="timeline-type">{exp.type}</span>
                      </div>
                      <div className="timeline-company">{exp.company}</div>
                      <div className="timeline-location">
                        <MapPin size={14} />
                        <span>{exp.location}</span>
                      </div>
                      <div className="timeline-duration">
                        <Calendar size={14} />
                        <span>{exp.duration}</span>
                      </div>
                      <ul className="timeline-description">
                        {exp.bullets.map((b, bi) => (
                          <li key={bi} className="timeline-desc-item">
                            <span className="timeline-bullet">▸</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="timeline-technologies">
                        {exp.technologies.map((t) => (
                          <span key={t} className="timeline-tech-tag">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 SKILLS */}
      <section id="skills" className="skills">
        <FloatingCircles />
        <div className="skills-gradient-orb skills-gradient-orb-1" />
        <div className="skills-gradient-orb skills-gradient-orb-2" />
        <div className="skills-gradient-orb skills-gradient-orb-3" />

        <div className="skills-container">
          <div className="skills-content">
            <div className="section-header">
              <span className="section-number">03</span>
              <h2 className="section-title">Skills &amp; Technologies</h2>
            </div>

            <div className="skills-main">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.title} className="skills-category">
                  <h3 className="category-title">{cat.title}</h3>
                  <div className="skills-grid">
                    {cat.skills.map((skill) => (
                      <div key={skill.name} className="skill-card">
                        <div className="skill-icon-container">
                          {skill.icon ? (
                            <img src={skill.icon} alt={skill.name} className="skill-icon" />
                          ) : (
                            <span className="skill-icon-placeholder">{skill.badge || skill.name[0]}</span>
                          )}
                        </div>
                        <div className="skill-info">
                          <div className="skill-name">{skill.name}</div>
                          <div className={`skill-proficiency ${skill.level}`}>{skill.level}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 PROJECTS */}
      <section id="projects" className="projects" style={{ position: 'relative' }}>
        <FloatingCircles />
        <div className="projects-gradient-orb projects-gradient-orb-1" />
        <div className="projects-gradient-orb projects-gradient-orb-2" />

        <div className="projects-container">
          <div className="projects-content">
            <div className="section-header">
              <span className="section-number">04</span>
              <h2 className="section-title">Projects</h2>
            </div>

            {/* Side-by-side Equal-Size DE & DA Independent Carousels */}
            <div className="featured-projects-grid">
              {[
                { item: currentDe, list: DE_PROJECTS, idx: deIndex, setIdx: setDeIndex },
                { item: currentDa, list: DA_PROJECTS, idx: daIndex, setIdx: setDaIndex },
              ].map(({ item: fp, list, idx, setIdx }) => (
                <div key={fp.badge} className="featured-card-carousel">
                  <div className="carousel-controls featured-card-controls">
                    <button
                      className="carousel-nav prev-btn"
                      aria-label={`Previous ${fp.badge}`}
                      onClick={() => setIdx((i) => (i - 1 + list.length) % list.length)}
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      className="carousel-nav next-btn"
                      aria-label={`Next ${fp.badge}`}
                      onClick={() => setIdx((i) => (i + 1) % list.length)}
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>

                  <div className="featured-project-card">
                    <div className="featured-project-img-wrap">
                      <img
                        src={fp.image}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = fp.fallbackImage;
                        }}
                        alt={fp.title}
                        className="featured-project-img"
                      />
                      <span className="featured-badge">
                        <Star size={13} />
                        <span>{fp.badge}</span>
                      </span>
                    </div>
                    <div className="featured-project-body">
                      <div className="project-meta">
                        <span className="project-number">0{idx + 1}</span>
                        <span className="project-category">{fp.badge}</span>
                      </div>
                      <h3 className="featured-project-title">{fp.title}</h3>
                      <p className="featured-project-desc">{fp.description}</p>
                      <div className="tech-stack">
                        <span className="tech-label">Built with:</span>
                        <div className="tech-icons">
                          {fp.technologies.map((tech) => (
                            <span key={tech} className="tech-item">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="featured-actions">
                        <a href={fp.github} target="_blank" rel="noreferrer" className="project-btn secondary-btn">
                          <Github size={16} />
                          <span>View Code</span>
                        </a>
                        <span className="featured-counter">
                          {idx + 1} / {list.length}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="carousel-indicators" style={{ marginTop: '0.75rem' }}>
                    {list.map((_, i) => (
                      <button
                        key={i}
                        className={`indicator ${idx === i ? 'active' : ''}`}
                        aria-label={`${fp.badge} Slide ${i + 1}`}
                        onClick={() => setIdx(i)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <h3 className="other-projects-heading">Other Projects</h3>

            <div className="projects-carousel other-projects-aligned">
              <div className="carousel-container">
                <div className="carousel-controls">
                  <button
                    className="carousel-nav prev-btn"
                    aria-label="Previous project"
                    onClick={() => setProjectIndex((i) => (i - 1 + PROJECTS.length) % PROJECTS.length)}
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    className="carousel-nav next-btn"
                    aria-label="Next project"
                    onClick={() => setProjectIndex((i) => (i + 1) % PROJECTS.length)}
                  >
                    <ChevronRight size={22} />
                  </button>
                </div>

                <div className="carousel-track">
                  <div className="project-slide">
                    <div className="project-card-main">
                      <div className="project-image-container">
                        <img
                          src={currentProject.image}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = currentProject.fallbackImage;
                          }}
                          alt={currentProject.title}
                          className="project-image"
                        />
                        <div className="image-overlay">
                          <div className="overlay-actions">
                            <a
                              href={currentProject.github}
                              target="_blank"
                              rel="noreferrer"
                              className="action-btn github-btn"
                              aria-label="View GitHub"
                            >
                              <Github size={20} />
                            </a>
                            {currentProject.live && (
                              <a
                                href={currentProject.live}
                                target="_blank"
                                rel="noreferrer"
                                className="action-btn info-btn"
                                aria-label="Live Demo"
                              >
                                <ExternalLink size={20} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="project-content">
                        <div className="project-header">
                          <div className="project-meta">
                            <span className="project-number">{currentProject.number}</span>
                            <span className="project-category">{currentProject.category}</span>
                          </div>
                          <h3 className="project-title">{currentProject.title}</h3>
                        </div>

                        <p className="project-description">{currentProject.description}</p>

                        <div className="tech-stack">
                          <span className="tech-label">Built with:</span>
                          <div className="tech-icons">
                            {currentProject.technologies.map((tech) => (
                              <span key={tech} className="tech-item">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="project-actions">
                          <a href={currentProject.github} target="_blank" rel="noreferrer" className="project-btn secondary-btn">
                            <Github size={16} />
                            <span>View Code</span>
                          </a>
                          {currentProject.live && (
                            <a href={currentProject.live} target="_blank" rel="noreferrer" className="project-btn secondary-btn">
                              <ExternalLink size={16} />
                              <span>Live Demo</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="carousel-indicators">
                  {PROJECTS.map((p, i) => (
                    <button
                      key={p.number}
                      className={`indicator ${i === projectIndex ? 'active' : ''}`}
                      aria-label={`Project ${i + 1}`}
                      onClick={() => setProjectIndex(i)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 EDUCATION & CERTIFICATIONS */}
      <section id="education" className="education">
        <FloatingCircles />
        <div className="education-gradient-orb education-gradient-orb-1" />
        <div className="education-gradient-orb education-gradient-orb-2" />
        <div className="education-gradient-orb education-gradient-orb-3" />

        <div className="education-container">
          <div className="education-content">
            <div className="section-header">
              <span className="section-number">05</span>
              <h2 className="section-title">Education &amp; Certifications</h2>
            </div>

            <div className="education-tabs">
              <div className="tabs-container">
                <button
                  className={`tab-btn ${eduTab === 'education' ? 'active' : ''}`}
                  onClick={() => setEduTab('education')}
                >
                  <GraduationCap className="tab-icon" size={18} />
                  <span className="tab-text">Education</span>
                </button>
                <button
                  className={`tab-btn ${eduTab === 'certifications' ? 'active' : ''}`}
                  onClick={() => setEduTab('certifications')}
                >
                  <Award className="tab-icon" size={18} />
                  <span className="tab-text">Certifications</span>
                </button>
              </div>
            </div>

            <div className="education-main">
              <div className="education-grid">
                {eduItems.map((item, idx) => (
                  <div key={idx} className="education-card">
                    <div className="card-orb" />
                    <div className="card-header">
                      <div className="card-icon-container">
                        {eduTab === 'education' ? (
                          <GraduationCap className="card-icon" size={24} />
                        ) : (
                          <Award className="card-icon" size={24} />
                        )}
                        <div className="icon-ring" />
                      </div>
                      <div className="card-meta">
                        <div className="meta-item duration">
                          <Calendar size={14} />
                          <span>{item.duration}</span>
                        </div>
                        <div className="meta-item location">
                          <MapPin size={14} />
                          <span>{item.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="card-content">
                      <div className="card-title-section">
                        <h3 className="card-title">{item.title}</h3>
                        <div className="card-institution">{item.institution}</div>
                      </div>
                      <div className="card-gpa">
                        <Star size={14} />
                        <span className="gpa-label">{item.gpaLabel}:</span>
                        <span className="gpa-value">{item.gpa}</span>
                      </div>
                      <p className="card-description">{item.description}</p>
                      {item.credentialUrl && (
                        <a
                          href={item.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="credential-btn"
                        >
                          <ExternalLink size={14} />
                          <span>View Credential</span>
                        </a>
                      )}
                    </div>
                    <div className="card-glow" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 CONTACT */}
      <section id="contact" className="contact" style={{ position: 'relative' }}>
        <FloatingCircles />
        <div className="contact-gradient-orb contact-gradient-orb-1" />
        <div className="contact-gradient-orb contact-gradient-orb-2" />
        <div className="contact-gradient-orb contact-gradient-orb-3" />

        <div className="contact-container">
          <div className="contact-content">
            <div className="section-header">
              <span className="section-number">06</span>
              <h2 className="section-title">Get In Touch</h2>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                Reach out! I&apos;m just one click away.
              </p>
            </div>

            <div className="contact-methods">
              <div className="methods-grid">
                <a href={`mailto:${PROFILE.email}`} className="contact-method-card" style={{ textDecoration: 'none' }}>
                  <div className="method-card-inner">
                    <div className="method-card-orb" />
                    <div className="method-header">
                      <div className="method-icon-container">
                        <Mail className="method-icon" size={24} />
                        <div className="method-icon-ring" />
                      </div>
                      <div className="method-meta">
                        <span className="meta-item method-type">
                          <Star size={14} /> Direct Email
                        </span>
                      </div>
                    </div>
                    <div className="method-content">
                      <div className="method-title-section">
                        <h3 className="method-title">Email Me</h3>
                        <div className="method-institution">Let&apos;s connect and build data solutions together.</div>
                      </div>
                      <div className="method-value">
                        <span className="value-label">Connect via:</span>
                        <span className="value-text">{PROFILE.email}</span>
                      </div>
                    </div>
                    <div className="method-glow" />
                  </div>
                </a>

                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-method-card"
                  style={{ textDecoration: 'none' }}
                >
                  <div className="method-card-inner">
                    <div className="method-card-orb" />
                    <div className="method-header">
                      <div className="method-icon-container">
                        <MessageCircle className="method-icon" size={24} />
                        <div className="method-icon-ring" />
                      </div>
                      <div className="method-meta">
                        <span className="meta-item method-type">
                          <Star size={14} /> Quick Connect
                        </span>
                      </div>
                    </div>
                    <div className="method-content">
                      <div className="method-title-section">
                        <h3 className="method-title">Quick Chat</h3>
                        <div className="method-institution">Ping me anytime on LinkedIn or {PROFILE.phone}</div>
                      </div>
                      <div className="method-value">
                        <span className="value-label">Connect via:</span>
                        <span className="value-text">linkedin.com/in/devdatta29</span>
                      </div>
                    </div>
                    <div className="method-glow" />
                  </div>
                </a>
              </div>
            </div>

            <div className="social-bubbles">
              <div className="bubbles-container">
                <h3 className="bubble-title">
                  <Heart size={18} />
                  <span>Let&apos;s Connect</span>
                  <Coffee size={18} />
                </h3>
                <div className="social-bubbles-grid">
                  <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" className="social-bubble" aria-label="GitHub">
                    <Github size={22} />
                    <span className="bubble-tooltip">GitHub</span>
                  </a>
                  <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" className="social-bubble" aria-label="LinkedIn">
                    <Linkedin size={22} />
                    <span className="bubble-tooltip">LinkedIn</span>
                  </a>
                  <a href={PROFILE.socials.leetcode} target="_blank" rel="noreferrer" className="social-bubble" aria-label="LeetCode">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.384 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
                    </svg>
                    <span className="bubble-tooltip">LeetCode</span>
                  </a>
                  <a href={PROFILE.socials.instagram} target="_blank" rel="noreferrer" className="social-bubble" aria-label="Instagram">
                    <Instagram size={22} />
                    <span className="bubble-tooltip">Instagram</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="section-divider">
              <div className="divider-line" />
            </div>

            <div className="contact-copyright">
              <p className="copyright-text">© 2026 {PROFILE.name}. All rights reserved.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
