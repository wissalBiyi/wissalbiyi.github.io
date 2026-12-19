
import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* ================= NAVIGATION ================= */}
      <nav className="navbar">
        <a href="#home" className="logo">WB.</a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#certifications">Certifications</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's talk
        </a>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <section className="hero hero-centered" id="home">
        <div className="hero-content">

          <div className="hero-avatar">
            <img src="/images/profile.png" alt="Wissal Biyi" />
          </div>

          <p className="hero-availability">
            <span className="status-dot"></span>
            Available for PFE · February 2027
          </p>

          <h1>WISSAL BIYI</h1>

          <h2>
            Big Data & Cloud Computing Engineering Student
          </h2>

          <p className="description">
            I'm a third-year engineering student specializing in Big Data
            and Cloud Computing at ENSET Mohammedia. Passionate about
            Data Engineering, Artificial Intelligence and Cloud technologies,
            I enjoy building intelligent solutions, designing data pipelines
            and transforming data into meaningful insights.
          </p>

          <div className="hero-contact-info">
            <a href="mailto:biyiwissal@gmail.com">
              <span>✉</span>
              biyiwissal@gmail.com
            </a>

            <span>
              <span>⌖</span>
              Mohammedia, Morocco
            </span>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <i className="fab fa-github"></i>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="fab fa-linkedin"></i>
            </a>
          </div>

          <div className="hero-buttons">
            <a href="#about" className="primary-button">
              Learn More About Me
            </a>
          </div>

        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section className="section about-section" id="about">

        <div className="about-heading">
          <h2>About Me</h2>
          <span className="heading-underline"></span>
        </div>

        <div className="about-container">

          <div className="about-description">

            <p>
              I'm a third-year engineering student in Big Data and
              Cloud Computing at ENSET Mohammedia. I'm passionate
              about Data Engineering, Artificial Intelligence and
              Cloud technologies. I enjoy designing data pipelines,
              developing intelligent applications and transforming
              data into meaningful insights.
            </p>

            <p>
              My engineering journey has allowed me to build a strong
              technical foundation in programming, Big Data technologies,
              Machine Learning and Cloud Computing. I'm particularly
              interested in developing efficient, scalable and
              data-driven solutions to solve real-world problems.
            </p>

            <p>
              Beyond technical development, I enjoy exploring innovative
              technologies, working on challenging projects and
              continuously improving my skills. I believe that curiosity,
              creativity and continuous learning are essential to
              becoming a better engineer.
            </p>

            <div className="about-highlights">
              <span>Data Enthusiast</span>
              <span>Problem Solver</span>
              <span>Continuous Learner</span>
            </div>

          </div>

          <div className="quick-facts">

            <h3>Quick Facts</h3>

            <div className="quick-fact-item">
              <span>Location</span>
              <strong>Mohammedia, Morocco</strong>
            </div>

            <div className="quick-fact-item">
              <span>Current Role</span>
              <strong>Big Data & Cloud Computing Engineering Student</strong>
            </div>

            <div className="quick-fact-item">
              <span>University</span>
              <strong>ENSET Mohammedia</strong>
            </div>

            <div className="quick-fact-item">
              <span>Email</span>
              <a href="mailto:biyiwissal@gmail.com">
                biyiwissal@gmail.com
              </a>
            </div>

            <div className="quick-fact-item">
              <span>Availability</span>
              <strong>PFE · February 2027</strong>
            </div>

         <a
  href="/Resume_BIYI_WISSAL.pdf"
  download="Resume_BIYI_WISSAL.pdf"
  className="about-download-button"
>
  Download Resume ↓
</a>
          </div>
        </div>
      </section>

      {/* ================= EDUCATION SECTION ================= */}
      <section className="section education-section" id="education">

        <div className="about-heading">
          <h2>Education</h2>
          <span className="heading-underline"></span>
        </div>

        <p className="section-description education-intro">
          My academic journey and educational background
          in Mathematics, Computer Science, Big Data and Cloud Computing.
        </p>

        <div className="education-timeline">

          {/* Education 1 */}
          <article className="education-timeline-item">
            <div className="education-timeline-card">

              <div className="education-card-header">
                <h3>
                  <span className="education-logo">
                    <img
                      src="/images/enset logo.png"
                      alt="Logo ENSET Mohammedia"
                    />
                  </span>
                  ENSET Mohammedia
                </h3>

                <span className="education-date">
                  2024 – 2027
                </span>
              </div>

              <h4>
                Engineering Degree in Big Data and Cloud Computing
              </h4>

              <p className="education-location">
                Mohammedia, Morocco
              </p>

              <p>
                Specialized engineering program focused on Data Engineering,
                Big Data technologies, distributed systems, Cloud Computing
                and Artificial Intelligence.
              </p>

            </div>
          </article>

          {/* Education 2 */}
          <article className="education-timeline-item">
            <div className="education-timeline-card">

              <div className="education-card-header">
                <h3>
                  <span className="education-logo">
                    <img
                      src="/images/ibn ghazi.jpg"
                      alt="Logo Ibn Ghazi"
                    />
                  </span>
                  Ibn Ghazi – Meknès
                </h3>

                <span className="education-date">
                  2021 – 2024
                </span>
              </div>

              <h4>
                Preparatory Classes for Engineering Schools (CPGE)
              </h4>

              <p className="education-location">
                Meknes, Morocco
              </p>

              <p>
                Intensive academic preparation in Mathematics and Physics,
                developing analytical thinking, scientific reasoning
                and problem-solving skills.
              </p>

            </div>
          </article>

          {/* Education 3 */}
          <article className="education-timeline-item">
            <div className="education-timeline-card">

              <div className="education-card-header">
                <h3>
                  Lycée Maarakat Boudnib
                </h3>

                <span className="education-date">
                  2021
                </span>
              </div>

              <h4>
                Baccalaureate in Mathematical Sciences A
              </h4>

              <p className="education-location">
                Boudnib, Morocco
              </p>

              <p>
                Scientific high school education with a focus on
                Mathematics, Physics and analytical reasoning.
              </p>

            </div>
          </article>

        </div>
      </section>

      {/* ================= PROFESSIONAL EXPERIENCE ================= */}
      <section className="section" id="experience">

        <p className="section-label">
          03 — PROFESSIONAL EXPERIENCE
        </p>

        <h2>Where I've gained experience.</h2>

        <p className="section-description">
          Professional internships where I applied Data Engineering,
          Artificial Intelligence and software development to real-world challenges.
        </p>

        <div className="experience-list">

          {/* Experience 1 */}
          <article className="experience-card">

            <div className="experience-header">
              <div>

                <span className="experience-date">
                  JULY — SEPTEMBER 2026
                </span>

                <h3>AI & Data Engineering Intern</h3>

                <p className="experience-company">
                  Global Sanad Solution · Rabat, Morocco
                </p>

              </div>

              <span className="experience-type">
                Internship
              </span>
            </div>

            <p>
              Contributed to the development of MRE AI, an intelligent
              conversational assistant designed to help users find relevant
              information about real estate and taxation.
            </p>

            <h4 className="experience-project-title">
              MRE AI — Real Estate & Taxation Assistant
            </h4>

            <ul className="experience-details">
              <li>
                Designed a Retrieval-Augmented Generation (RAG) workflow
                to retrieve relevant information from a specialized document
                knowledge base.
              </li>

              <li>
                Worked on document retrieval and semantic search using
                vector embeddings and ChromaDB.
              </li>

              <li>
                Contributed to the backend API implementation with FastAPI
                and the integration of language models through LangChain
                and OpenRouter.
              </li>

              <li>
                Used the bge-m3 embedding model to support semantic
                document retrieval.
              </li>
            </ul>

            <div className="project-tags">
              <span>Python</span>
              <span>FastAPI</span>
              <span>RAG</span>
              <span>LangChain</span>
              <span>ChromaDB</span>
              <span>bge-m3</span>
              <span>LLM</span>
              <span>OpenRouter</span>
            </div>

          </article>

          {/* Experience 2 */}
          <article className="experience-card">

            <div className="experience-header">
              <div>

                <span className="experience-date">
                  JULY — AUGUST 2025
                </span>

                <h3>IT & Artificial Intelligence Intern</h3>

                <p className="experience-company">
                  ORMVA Tafilalet · Errachidia, Morocco
                </p>

              </div>

              <span className="experience-type">
                Internship
              </span>
            </div>

            <p>
              Worked on digital solutions combining artificial intelligence
              and web development to address agricultural needs.
            </p>

            <h4 className="experience-project-title">
              AgriBot — Apple Disease Detection
            </h4>

            <ul className="experience-details">
              <li>
                Contributed to the development of an image-based application
                for detecting apple diseases using Convolutional Neural Networks.
              </li>

              <li>
                Explored image classification with deep learning techniques
                to support the identification of plant diseases.
              </li>

              <li>
                Developed a web interface with Flask to make the application
                accessible to users.
              </li>
            </ul>

            <h4 className="experience-project-title">
              Irrigation Management Application
            </h4>

            <ul className="experience-details">
              <li>
                Developed a Flask-based application dedicated to irrigation
                management.
              </li>

              <li>
                Worked on a simple digital interface to support the
                management of irrigation-related information.
              </li>
            </ul>

            <div className="project-tags">
              <span>Python</span>
              <span>CNN</span>
              <span>Deep Learning</span>
              <span>Image Classification</span>
              <span>Flask</span>
            </div>

          </article>

        </div>
      </section>

      {/* ================= SKILLS SECTION ================= */}
      <section className="section skills" id="skills">

        <p className="section-label">
          04 — TECHNICAL EXPERTISE
        </p>

        <h2>Skills & Technologies.</h2>

        <p className="section-description">
          Technologies, tools and frameworks I use to build data-driven
          applications and intelligent solutions.
        </p>

        <div className="skills-grid">

          <article className="skill-card">
            <h3>Programming Languages</h3>
            <ul>
              <li>Python</li>
              <li>SQL</li>
              <li>Java</li>
              <li>C</li>
            </ul>
          </article>

          <article className="skill-card">
            <h3>Data Analytics & BI</h3>
            <ul>
              <li>Power BI</li>
              <li>Superset</li>
              <li>Pandas</li>
              <li>NumPy</li>
            </ul>
          </article>

          <article className="skill-card">
            <h3>Big Data & Data Engineering</h3>
            <ul>
              <li>Hadoop</li>
              <li>Spark & PySpark</li>
              <li>Kafka</li>
              <li>Cassandra</li>
              <li>Hive</li>
              <li>Airflow & Airbyte</li>
              <li>Delta Lake</li>
            </ul>
          </article>

          <article className="skill-card">
            <h3>Databases</h3>
            <ul>
              <li>PostgreSQL</li>
              <li>MySQL</li>
              <li>MongoDB</li>
              <li>ChromaDB</li>
            </ul>
          </article>

          <article className="skill-card">
            <h3>AI & Machine Learning</h3>
            <ul>
              <li>Scikit-learn</li>
              <li>XGBoost</li>
              <li>Convolutional Neural Networks</li>
              <li>Retrieval-Augmented Generation (RAG)</li>
              <li>Large Language Models (LLM)</li>
            </ul>
          </article>

          <article className="skill-card">
            <h3>Cloud & DevOps</h3>
            <ul>
              <li>AWS</li>
              <li>Google Cloud Platform</li>
              <li>Docker</li>
              <li>VMware</li>
            </ul>
          </article>

          <article className="skill-card">
            <h3>Backend & APIs</h3>
            <ul>
              <li>Spring Boot</li>
              <li>JEE</li>
              <li>Flask</li>
              <li>FastAPI</li>
              <li>RESTful APIs</li>
            </ul>
          </article>

          <article className="skill-card">
            <h3>Web & Mobile Development</h3>
            <ul>
              <li>Angular</li>
              <li>JavaScript</li>
              <li>Tailwind CSS</li>
              <li>Bootstrap</li>
              <li>Flutter</li>
              <li>Android Studio</li>
            </ul>
          </article>

        </div>
      </section>

      {/* ================= CERTIFICATIONS SECTION ================= */}
      <section className="section certifications" id="certifications">

        <p className="section-label">
          05 — CERTIFICATIONS
        </p>

        <h2>Certifications & Learning.</h2>

        <p className="section-description">
          Professional certifications and technical learning achievements
          in Cloud Computing, Data Analytics and Cybersecurity.
        </p>

        <div className="certifications-grid">

          <article className="certification-card">
            <span className="certification-number">01</span>
            <div>
              <h3>Oracle Cloud Infrastructure Architect Associate</h3>
              <p>Oracle</p>
            </div>
          </article>

          <article className="certification-card">
            <span className="certification-number">02</span>
            <div>
              <h3>Principles of Cybersecurity</h3>
              <p>Cisco Networking Academy</p>
            </div>
          </article>

          <article className="certification-card">
            <span className="certification-number">03</span>
            <div>
              <h3>AWS Certified Data Engineer – Associate</h3>
              <p>Amazon Web Services</p>
            </div>
          </article>

          <article className="certification-card">
            <span className="certification-number">04</span>
            <div>
              <h3>Data Analytics Essentials</h3>
              <p>Cisco Networking Academy</p>
            </div>
          </article>

          <article className="certification-card">
            <span className="certification-number">05</span>
            <div>
              <h3>AWS Academy Graduate – Cloud Foundations</h3>
              <p>Amazon Web Services</p>
            </div>
          </article>

          <article className="certification-card">
            <span className="certification-number">06</span>
            <div>
              <h3>Oracle Cloud Native Fundamentals</h3>
              <p>Oracle</p>
            </div>
          </article>

        </div>
      </section>

      {/* ================= PROJECTS SECTION ================= */}
      <section className="section" id="projects">

        <p className="section-label">
          06 — SELECTED WORK
        </p>

        <h2>Projects I've worked on.</h2>

        <p className="section-description">
          A selection of academic, personal and engineering projects
          in Data Engineering, Artificial Intelligence and Distributed Systems.
        </p>

        <div className="projects-grid">

          {/* Project 1 */}
          <article className="project-card">

            <span className="project-number">
              01 / REAL-TIME BIG DATA
            </span>

            <h3>GM-Soft — Real-Time Fraud Detection</h3>

            <p>
              Personal project focused on designing a distributed anomaly
              detection system for real-time transaction streams, combining
              Big Data technologies and Machine Learning.
            </p>

            <div className="project-tags">
              <span>Kafka</span>
              <span>PySpark</span>
              <span>XGBoost</span>
              <span>Cassandra</span>
            </div>

            <div className="project-footer">
              <span>Big Data & Machine Learning</span>
            </div>

          </article>

          {/* Project 2 */}
          <article className="project-card">

            <span className="project-number">
              02 / CYBERSECURITY & AI
            </span>

            <h3>Psyche Sentinel — Insider Threat Detection</h3>

            <p>
              Innovation project developing an intelligent solution for
              detecting potential insider threats through behavioral
              analysis and Machine Learning-based risk identification.
            </p>

            <div className="project-tags">
              <span>Python</span>
              <span>Django</span>
              <span>Scikit-learn</span>
              <span>Isolation Forest</span>
            </div>

            <div className="project-footer">
              <span>AI & Cybersecurity</span>
            </div>

          </article>

          {/* Project 3 */}
          <article className="project-card">

            <span className="project-number">
              03 / DATA LAKEHOUSE
            </span>

            <h3>Academic Data Management Platform</h3>

            <p>
              Academic Big Data project focused on building a batch
              data platform for ingesting, processing and analyzing
              multi-source academic data using a Data Lakehouse architecture.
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

            <div className="project-footer">
              <span>Data Engineering · II-BDCC</span>
            </div>

          </article>

          {/* Project 4 */}
          <article className="project-card">

            <span className="project-number">
              04 / DISTRIBUTED SYSTEMS
            </span>

            <h3>E-Bank — Secure Credit Application Workflow</h3>

            <p>
              Academic project supervised by Pr. Mohamed Youssfi.
              Design and development of a secure credit application
              workflow, allowing customers to submit credit requests
              through a web application or a Telegram chatbot, with
              event-driven processing and secure authentication.
            </p>

            <div className="project-tags">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>Angular</span>
              <span>Apache Kafka</span>
              <span>Keycloak</span>
              <span>Telegram</span>
              <span>MCP</span>
              <span>OAuth 2.0</span>
            </div>

            <div className="project-footer">
              <span>Academic Project</span>
            </div>

          </article>

        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section className="section contact" id="contact">

        <p className="section-label">
          07 — GET IN TOUCH
        </p>

        <h2>Let's connect and create something great.</h2>

        <p className="contact-intro">
          I'm always open to discussing new opportunities,
          collaborations, internships, or simply having a
          conversation about Data Engineering and Artificial Intelligence.
        </p>

        <div className="contact-container">

          {/* Contact Information */}
          <div className="contact-info">

            <h3>Contact Information</h3>

            <div className="contact-item">
              <span className="contact-icon">✉</span>
              <div>
                <h4>Email</h4>
                <a href="mailto:biyiwissal@gmail.com">
                  biyiwissal@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <div>
                <h4>Phone</h4>
                <a href="tel:+212615660679">
                  0615660679
                </a>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">⌖</span>
              <div>
                <h4>Location</h4>
                <p>Mohammedia, Morocco</p>
              </div>
            </div>

            <div className="contact-social">
              <h4>Connect with me</h4>

              <div className="contact-social-links">
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>

                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="contact-form-container">

            <h3>Send me a message</h3>

            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault()

                const formData = new FormData(e.currentTarget)
                const name = formData.get('name')
                const email = formData.get('email')
                const subject = formData.get('subject')
                const message = formData.get('message')

                const body = `Name: ${name}\nEmail: ${email}\n\n${message}`

                window.location.href =
                  `mailto:biyiwissal@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
              }}
            >

              <div className="form-row">

                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="What's this about?"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project or opportunity..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-submit">
                Send Message ↗
              </button>

            </form>

            <p className="contact-direct-email">
              Or email me directly at{' '}
              <a href="mailto:biyiwissal@gmail.com">
                biyiwissal@gmail.com
              </a>
            </p>

          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer>
        © 2026 Wissal Biyi · Designed with passion.
      </footer>

    </div>
  )
}

export default App
