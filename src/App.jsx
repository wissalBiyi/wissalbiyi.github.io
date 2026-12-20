
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  FileText,
  GraduationCap,
  Code2,
  Video,
  Globe,
  UserRound,
  Award,
  Mail,
  Menu,
  X,
   Phone,
} from "lucide-react";
import "./App.css";

/* =========================================
   HYPERDOC NAVIGATION CARDS
========================================= */

const sections = [
  {
    number: "01",
    title: "Job Announcement",
    description: "Discover the MAROCLEAR job opportunity.",
    icon: BriefcaseBusiness,
    link: "/job-announcement.pdf",
    external: true,
  },
  {
    number: "02",
    title: "My Job Application",
    description: "Explore my resume and customized cover letter.",
    icon: FileText,
    link: "#job-application",
  },
  {
    number: "03",
    title: "Digital Portfolio",
    description: "Explore my projects and technical skills.",
    icon: Globe,
    link: "https://wissalbiyi.github.io/",
    external: true,
  },
  {
    number: "04",
    title: "Academic Journey",
    description: "Discover my education and experience.",
    icon: GraduationCap,
    link: "#journey",
  },
  {
    number: "05",
    title: "Projects",
    description: "Explore my work in Data Engineering and AI.",
    icon: Code2,
    link: "#projects",
  },
  {
    number: "06",
    title: "Certifications",
    description: "Explore my professional certifications.",
    icon: Award,
    link: "#certifications",
  },
  {
    number: "07",
    title: "Video Presentations",
    description: "Watch my three professional videos.",
    icon: Video,
    link: "#videos",
  },
  {
  number: "08",
  title: "Leadership & Community Engagement",
  description:
    "Discover my leadership roles, community involvement and humanitarian initiatives.",
  icon: Globe,
  link: "/Leadership_Community_Engagement.pdf",
  external: true,
},
];

/* =========================================
   MAIN COMPONENT
========================================= */

/* =========================================
   VIDEO PRESENTATIONS
========================================= */


const videos = [
  {
    number: "01",
    title: "My Video Resume",
    description:
      "Get to know my academic background, skills and professional ambitions.",
    src: "/video-resume.mp4",
    category: "Professional Profile",
  },
  {
    number: "02",
    title: "My Project Pitch",
    description:
      "Discover my technical projects, experiences and the solutions I have developed.",
    src: "/project-pitch.mp4",
    category: "Projects & Innovation",
  },
 {
  number: "03",
  title: "Hyperdoc Presentation",
  description:
    "Explore my digital portfolio, my journey and my professional objectives.",
  src: "/hyperdoc-presentation.mp4",
  category: "Digital Portfolio",
},
];


function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="website">
      <div className="site-background" />
<div className="site-overlay" />

      {/* NAVIGATION */}

      <nav className="navbar">
        <a href="#home" className="logo" aria-label="Wissal Biyi home">
          WB<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {[
            ["Home", "#home"],
            ["About", "#about"],
            ["Application", "#job-application"],
            ["Journey", "#journey"],
            ["Projects", "#projects"],
            ["Contact", "#contact"],
          ].map(([label, link]) => (
            <a
              href={link}
              key={label}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      <main>

      
{/* =================================
    HERO SECTION
================================= */}

<section className="hero" id="home">

  {/* BACKGROUND IMAGE */}
  

  <motion.div
    className="hero-content"
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
  >
    <span className="eyebrow">
      <span className="status-dot" />
      AVAILABLE FOR PFE · FEBRUARY 2027
    </span>

    <p className="hello">Hello, I'm</p>

    <h1>
      Wissal <span>Biyi.</span>
    </h1>

    <h2>
      Big Data & Cloud Computing Engineering Student
    </h2>

    <p className="hero-description">
      Explore my professional journey, technical skills,
      academic projects and career goals.
    </p>

    <div className="hero-buttons">
      <a href="#explore" className="primary-button">
        Explore my Hyperdoc <ArrowUpRight size={18} />
      </a>

      <a href="#contact" className="secondary-button">
        Contact me
      </a>
    </div>

    <div className="hero-socials">
     
<a
  href="https://www.linkedin.com/in/wissal-biyi-948372336/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="LinkedIn"
  className="social-text"
>
  in
</a>


      <a
        href="https://github.com/wissalBiyi"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        className="social-text"
      >
        GH
      </a>

      <a href="mailto:biyiwissal@gmail.com" aria-label="Email">
        <Mail />
      </a>
    </div>
  </motion.div>

  {/* PORTRAIT PHOTO */}
  <motion.div
    className="hero-visual"
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8 }}
  >
    <div className="visual-circle">
      <img
        src="/portrait-wissal.png"
        alt="Wissal Biyi"
        className="portrait-image"
      />
    </div>

    <div className="floating-card card-one">
      <Code2 size={18} /> Data Engineering
    </div>

    <div className="floating-card card-two">
      <Award size={18} /> Artificial Intelligence
    </div>

    <div className="visual-decoration decoration-one" />
    <div className="visual-decoration decoration-two" />
  </motion.div>

</section>

        {/* =================================
            HYPERDOC EXPLORATION
        ================================= */}

        <section className="explore-section" id="explore">

          <div className="section-heading">

            <span className="section-label">
              EXPLORE MY WORLD
            </span>

            <h2>
              Discover my <span>Hyperdoc.</span>
            </h2>

            <p>
              Everything you need to know about my academic and
              professional journey, in one place.
            </p>

          </div>

          <div className="cards-grid">

            {sections.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.a
                  href={item.link}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="hyper-card"
                  key={item.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.07,
                  }}
                >

                  <div className="card-top">

                    <div className="card-icon">
                      <Icon size={23} />
                    </div>

                    <span className="card-number">
                      {item.number}
                    </span>

                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="card-arrow">
                    Explore <ArrowUpRight size={17} />
                  </div>

                </motion.a>
              );
            })}

          </div>

        </section>

        {/* =================================
            MY JOB APPLICATION
        ================================= */}

        <section className="explore-section" id="job-application">

          <div className="section-heading">

            <span className="section-label">
              MY CAREER APPLICATION
            </span>

            <h2>
              My Job <span>Application.</span>
            </h2>

            <p>
              Discover my professional application documents,
              prepared for the MAROCLEAR opportunity.
            </p>

          </div>

          <div className="cards-grid">

            {/* GENERAL RESUME */}

            <motion.a
              href="/General_Resume_WissalBiyi.pdf"
              target="_blank"
              rel="noreferrer"
              className="hyper-card"
              whileHover={{ y: -6 }}
            >

              <div className="card-top">
                <div className="card-icon">
                  <FileText size={23} />
                </div>

                <span className="card-number">01</span>
              </div>

              <h3>General Resume</h3>

              <p>
                My complete academic and professional profile,
                including my education, experience and skills.
              </p>

              <div className="card-arrow">
                View Resume <ArrowUpRight size={17} />
              </div>

            </motion.a>

            {/* ATS RESUME */}

            <motion.a
              href="/Wissal_Biyi_CV_Data_Engineering_AI_MAROCLEAR_2027.pdf"
              target="_blank"
              rel="noreferrer"
              className="hyper-card"
              whileHover={{ y: -6 }}
            >

              <div className="card-top">
                <div className="card-icon">
                  <FileText size={23} />
                </div>

                <span className="card-number">02</span>
              </div>

              <h3>Customized ATS-Friendly Resume</h3>

              <p>
                A targeted resume tailored to the MAROCLEAR
                job announcement and its required skills.
              </p>

              <div className="card-arrow">
                View ATS Resume <ArrowUpRight size={17} />
              </div>

            </motion.a>

            {/* COVER LETTER */}

            <motion.a
              href="/Wissal_Biyi_Cover_Letter_MAROCLEAR_2027.pdf"
              target="_blank"
              rel="noreferrer"
              className="hyper-card"
              whileHover={{ y: -6 }}
            >

              <div className="card-top">
                <div className="card-icon">
                  <Mail size={23} />
                </div>

                <span className="card-number">03</span>
              </div>

              <h3>Customized Cover Letter</h3>

              <p>
                A personalized cover letter explaining my
                motivation and suitability for MAROCLEAR.
              </p>

              <div className="card-arrow">
                View Cover Letter <ArrowUpRight size={17} />
              </div>

            </motion.a>

          </div>

        </section>

        {/* =================================
            ABOUT
        ================================= */}

       <section className="about-section" id="about">

  <div className="about-content">

    <span className="section-label">
      GET TO KNOW ME
    </span>

    <h2>
      Curious mind. <span>Data-driven vision.</span>
    </h2>

    <p className="about-intro">
      I'm Wissal Biyi, a third-year engineering student at
      ENSET Mohammedia, specializing in Big Data and Cloud Computing.
      Passionate about technology and innovation, I enjoy exploring
      how data, artificial intelligence and cloud technologies can
      be combined to solve real-world challenges.
    </p>

    <p className="about-description">
      Through academic projects and professional experiences, I've
      had the opportunity to work on data engineering solutions,
      intelligent applications and AI-powered systems. I am
      particularly interested in building scalable, intelligent
      solutions that transform complex data into meaningful insights.
    </p>

    <p className="about-description">
      Beyond technology, I value teamwork, creativity and continuous
      learning. I enjoy taking on new challenges, sharing ideas and
      contributing to projects that create a positive impact.
    </p>

    <div className="about-interests">
      <span>Data Engineering</span>
      <span>Artificial Intelligence</span>
      <span>Cloud Computing</span>
      <span>Innovation</span>
    </div>

  </div>

</section>

        {/* =================================
            ACADEMIC JOURNEY
        ================================= */}

      
<section className="journey-section" id="journey">

  <div className="journey-header">
    <span className="section-label">
      MY ACADEMIC JOURNEY
    </span>

    <h2>
      From foundations to <span>engineering.</span>
    </h2>

    <p className="journey-intro">
      Every step has shaped my curiosity, strengthened my
      knowledge and brought me closer to my ambitions in
      technology and innovation.
    </p>
  </div>

  <div className="journey-timeline">

    {/* ENGINEERING DEGREE */}
    <div className="journey-item">
      <div className="journey-marker">03</div>

      <div className="journey-card">
        <span className="journey-date">2024 — 2027</span>
        <span className="journey-status">CURRENTLY PURSUING</span>

        <h3>
          Engineering Degree in Big Data & Cloud Computing
        </h3>

        <h4>ENSET Mohammedia · Morocco</h4>

        <p>
          Currently pursuing an engineering degree specializing
          in Big Data and Cloud Computing, with a focus on data
          engineering, distributed systems, cloud technologies
          and artificial intelligence.
        </p>

        <div className="journey-tags">
          <span>Data Engineering</span>
          <span>Artificial Intelligence</span>
          <span>Cloud Computing</span>
        </div>
      </div>
    </div>

    {/* PREPARATORY CLASSES */}
    <div className="journey-item">
      <div className="journey-marker">02</div>

      <div className="journey-card">
        <span className="journey-date">2021 — 2024</span>

        <h3>
          Preparatory Classes — Mathematics & Physics
        </h3>

        <h4>CPGE Ibn Ghazi-Meknassi · Meknes</h4>

        <p>
          Completed intensive preparatory studies in mathematics
          and physics, developing strong analytical thinking,
          problem-solving abilities and a solid scientific foundation.
        </p>

        <div className="journey-tags">
          <span>Mathematics</span>
          <span>Physics</span>
          <span>Analytical Thinking</span>
        </div>
      </div>
    </div>

    {/* BACCALAUREATE */}
    <div className="journey-item">
      <div className="journey-marker">01</div>

      <div className="journey-card">
        <span className="journey-date">2021</span>

        <h3>
          Baccalaureate — Mathematical Sciences A
        </h3>

        <h4>Lycée Maarakat Boudnib · Boudnib, Morocco</h4>

        <p>
          Obtained my Baccalaureate in Mathematical Sciences A,
          building the academic foundations that motivated me
          to pursue scientific and engineering studies.
        </p>

        <div className="journey-tags">
          <span>Mathematics</span>
          <span>Scientific Studies</span>
        </div>
      </div>
    </div>

  </div>

</section>


        {/* =================================
            PROJECTS
        ================================= */}

      <section className="projects-section" id="projects">

  <div className="projects-header">
    <span className="section-label">
      WHAT I HAVE BUILT
    </span>

    <h2>
      Turning ideas into <span>real-world solutions.</span>
    </h2>

    <p className="projects-intro">
      From intelligent AI applications to distributed data platforms,
      explore the projects through which I apply technology to solve
      real-world problems.
    </p>
  </div>

  <div className="projects-grid">

    {/* MRE AI */}
    <article className="project-card">
      <div className="project-top">
        <span className="project-category">AI · RAG · INTERNSHIP</span>
        <span className="project-number">01</span>
      </div>

      <div className="project-icon">✦</div>

      <h3>MRE AI</h3>

      <p>
        An intelligent conversational assistant designed to help
        Moroccans Residing Abroad access real estate and tax-related
        information through document-based retrieval and semantic search.
      </p>

      <div className="project-tags">
        <span>Python</span>
        <span>FastAPI</span>
        <span>LangChain</span>
        <span>ChromaDB</span>
        <span>bge-m3</span>
        <span>OpenRouter</span>
      </div>

      <div className="project-context">
        AI & Data Engineering Internship · Global Sanad Solution
      </div>
    </article>

    {/* AGRIBOT */}
    <article className="project-card">
      <div className="project-top">
        <span className="project-category">AI · MACHINE LEARNING</span>
        <span className="project-number">02</span>
      </div>

      <div className="project-icon">🌱</div>

      <h3>AgriBot & Irrigation Management</h3>

      <p>
        An agricultural solution combining CNN-based apple disease
        detection with a web application for irrigation management,
        supporting smarter agricultural monitoring.
      </p>

      <div className="project-tags">
        <span>Python</span>
        <span>CNN</span>
        <span>Deep Learning</span>
        <span>Flask</span>
        <span>Image Classification</span>
      </div>

      <div className="project-context">
        IT & AI Internship · ORMVA Tafilalet
      </div>
    </article>

    {/* DATA LAKEHOUSE */}
    <article className="project-card">
      <div className="project-top">
        <span className="project-category">BIG DATA · DATA ENGINEERING</span>
        <span className="project-number">03</span>
      </div>

      <div className="project-icon">▤</div>

      <h3>Academic Data Lakehouse</h3>

      <p>
        A multi-source data platform designed to ingest, process,
        store and analyze academic data using a modern Data Lakehouse
        architecture and distributed processing technologies.
      </p>

      <div className="project-tags">
        <span>Python</span>
        <span>Airbyte</span>
        <span>Airflow</span>
        <span>PySpark</span>
        <span>Delta Lake</span>
        <span>MinIO</span>
        <span>PostgreSQL</span>
        <span>Superset</span>
        <span>Docker</span>
      </div>

      <div className="project-context">
        Academic Project · II-BDCC
      </div>
    </article>

    {/* FRAUD DETECTION */}
    <article className="project-card">
      <div className="project-top">
        <span className="project-category">STREAM PROCESSING · ML</span>
        <span className="project-number">04</span>
      </div>

      <div className="project-icon">⌁</div>

      <h3>Real-Time Fraud Detection</h3>

      <p>
        A distributed fraud detection system designed to analyze
        transaction streams in real time and identify suspicious
        patterns by combining Big Data processing and Machine Learning.
      </p>

      <div className="project-tags">
        <span>Kafka</span>
        <span>PySpark</span>
        <span>XGBoost</span>
        <span>Cassandra</span>
      </div>

      <div className="project-context">
        Personal Project · GM-Soft
      </div>
    </article>

    {/* PSYCHE SENTINEL */}
    <article className="project-card">
      <div className="project-top">
        <span className="project-category">CYBERSECURITY · AI</span>
        <span className="project-number">05</span>
      </div>

      <div className="project-icon">◈</div>

      <h3>Psyche Sentinel</h3>

      <p>
        An insider threat detection solution that uses behavioral
        analysis and Machine Learning to identify suspicious user
        activities and assess potential security risks.
      </p>

      <div className="project-tags">
        <span>Python</span>
        <span>Django</span>
        <span>Scikit-learn</span>
        <span>Isolation Forest</span>
      </div>

      <div className="project-context">
        Innovation Project
      </div>
    </article>

  </div>

  <div className="projects-footer">
    <p>
      Want to discover more about my work and technical journey?
    </p>

    <a
      href="https://wissalbiyi.github.io/"
      target="_blank"
      rel="noreferrer"
    >
      Explore my digital portfolio
      <ArrowUpRight size={17} />
    </a>
  </div>

</section>

        {/* =================================
            CERTIFICATIONS
        ================================= */}

       

<section className="certifications-section" id="certifications">

  <div className="certifications-header">
    <span className="section-label">
      MY ACHIEVEMENTS
    </span>

    <h2>
      Knowledge backed by <span>certifications.</span>
    </h2>

    <p>
      A continuous learning journey through cloud computing,
      data engineering, data analytics and cybersecurity.
      Each certification represents another step in my
      technical and professional development.
    </p>
  </div>

  <div className="certifications-grid">

    {/* 01 - AWS DATA ENGINEER */}
    <article className="certification-card">
      <div className="certification-top">
        <span className="certification-number">01</span>
        <span className="certification-type">DATA ENGINEERING</span>
      </div>

      <div className="certification-logo aws-logo">
        AWS
      </div>

      <h3>
        AWS Certified Data Engineer – Associate
      </h3>

      <p className="certification-provider">
        Amazon Web Services
      </p>

      <p className="certification-description">
        Professional certification focused on designing,
        building and managing data solutions on AWS.
      </p>

      <div className="certification-footer">
        <span>Professional Certification</span>
        <span className="certification-check">✓</span>
      </div>
    </article>

    {/* 02 - CISCO DATA ANALYTICS */}
    <article className="certification-card">
      <div className="certification-top">
        <span className="certification-number">02</span>
        <span className="certification-type">DATA ANALYTICS</span>
      </div>

      <div className="certification-logo cisco-logo">
        CISCO
      </div>

      <h3>
        Data Analytics Essentials
      </h3>

      <p className="certification-provider">
        Cisco Networking Academy
      </p>

      <p className="certification-description">
        Training covering essential data analytics concepts,
        data exploration and analytical techniques.
      </p>

      <div className="certification-footer">
        <span>Technical Training</span>
        <span className="certification-check">✓</span>
      </div>
    </article>

    {/* 03 - AWS CLOUD FOUNDATIONS */}
    <article className="certification-card">
      <div className="certification-top">
        <span className="certification-number">03</span>
        <span className="certification-type">CLOUD COMPUTING</span>
      </div>

      <div className="certification-logo aws-logo">
        AWS
      </div>

      <h3>
        AWS Academy Graduate – Cloud Foundations
      </h3>

      <p className="certification-provider">
        Amazon Web Services
      </p>

      <p className="certification-description">
        Foundational knowledge of cloud computing concepts,
        AWS core services, infrastructure and cloud security.
      </p>

      <div className="certification-footer">
        <span>Academy Graduate</span>
        <span className="certification-check">✓</span>
      </div>
    </article>

    {/* 04 - ORACLE CLOUD NATIVE */}
    <article className="certification-card">
      <div className="certification-top">
        <span className="certification-number">04</span>
        <span className="certification-type">CLOUD NATIVE</span>
      </div>

      <div className="certification-logo oracle-logo">
        ORACLE
      </div>

      <h3>
        Oracle Cloud Native Fundamentals
      </h3>

      <p className="certification-provider">
        Oracle
      </p>

      <p className="certification-description">
        Introduction to cloud-native principles and technologies
        within the Oracle Cloud ecosystem.
      </p>

      <div className="certification-footer">
        <span>Professional Learning</span>
        <span className="certification-check">✓</span>
      </div>
    </article>

    {/* 05 - ORACLE ARCHITECT */}
    <article className="certification-card">
      <div className="certification-top">
        <span className="certification-number">05</span>
        <span className="certification-type">CLOUD ARCHITECTURE</span>
      </div>

      <div className="certification-logo oracle-logo">
        ORACLE
      </div>

      <h3>
        Oracle Cloud Infrastructure 2026 Certified Architect Associate
      </h3>

      <p className="certification-provider">
        Oracle
      </p>

      <p className="certification-description">
        Certification covering cloud infrastructure architecture
        and the design of solutions using Oracle Cloud Infrastructure.
      </p>

      <div className="certification-footer">
        <span>Architect Associate</span>
        <span className="certification-check">✓</span>
      </div>
    </article>

    {/* 06 - CISCO CYBERSECURITY */}
    <article className="certification-card">
      <div className="certification-top">
        <span className="certification-number">06</span>
        <span className="certification-type">CYBERSECURITY</span>
      </div>

      <div className="certification-logo cisco-logo">
        CISCO
      </div>

      <h3>
        Principles of Cybersecurity
      </h3>

      <p className="certification-provider">
        Cisco Networking Academy
      </p>

      <p className="certification-description">
        Foundational knowledge of cybersecurity principles,
        digital threats, security risks and protection practices.
      </p>

      <div className="certification-footer">
        <span>Technical Training</span>
        <span className="certification-check">✓</span>
      </div>
    </article>

  </div>

</section>



    
{/* =================================
    VIDEOS
================================= */}

<section className="videos-section" id="videos">

  <div className="videos-header">
    <span className="section-label">
      MEET ME THROUGH VIDEO
    </span>

    <h2>
      My <span>Video Presentations.</span>
    </h2>

    <p className="videos-intro">
      Discover my profile, my projects and my professional goals.
    </p>
  </div>

  <div className="videos-grid">

    {videos.map((video) => (
      <motion.article
        className="video-card"
        key={video.number}
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >

        <div className="video-header">
          <span className="video-number">{video.number}</span>
          <span className="video-category">{video.category}</span>
        </div>

       
<div className="video-player">
  {video.src ? (
    <video controls preload="metadata" playsInline>
      <source src={video.src} type="video/mp4" />
      Your browser does not support video playback.
    </video>
  ) : (
    <div className="video-coming-soon">
      <Video size={38} />
      <span>Presentation coming soon</span>
    </div>
  )}
</div>


        <div className="video-info">
          <h3>{video.title}</h3>
          <p>{video.description}</p>
        </div>

      </motion.article>
    ))}

  </div>

</section>


        {/* =================================
            CONTACT
        ================================= */}

       
<footer className="footer-section" id="contact">

  <div className="footer-content">

    <span className="section-label">
      LET'S CONNECT
    </span>

    <h2>
      Let's build something
      <span> meaningful together.</span>
    </h2>

    <p className="footer-description">
      I'm currently looking for a PFE internship starting in February 2027.
      If you have an opportunity, a project idea, or simply want to connect,
      I'd be happy to hear from you.
    </p>

    <a
      href="mailto:biyiwissal@gmail.com"
      className="primary-button footer-button"
    >
      Get in touch <Mail size={18} />
    </a>

    <div className="footer-socials">

      <a
        href="https://www.linkedin.com/in/wissal-biyi-948372336/"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn <ArrowUpRight size={15} />
      </a>

      <a
        href="https://github.com/wissalBiyi"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub <ArrowUpRight size={15} />
      </a>

      <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=biyiwissal@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
>
  Email <ArrowUpRight size={15} />
</a>

<a href="tel:+212615660679">
  <Phone size={15} />
  +212 615-660679
  <ArrowUpRight size={15} />
</a>
    </div>

  </div>

  <div className="footer-bottom">

    <span>© {new Date().getFullYear()} Wissal Biyi. All rights reserved.</span>

    <span>Designed & built with passion in Morocco.</span>

    <a href="#home" className="back-to-top">
      Back to top ↑
    </a>

  </div>

</footer>


      </main>
    </div>
  );
}

export default App;
