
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
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's talk
        </a>
      </nav>


      {/* ================= HERO SECTION ================= */}
      <section className="hero" id="home">

        <div className="hero-content">

          <span className="availability">
            ● Available for PFE · February 2027
          </span>

          <p className="intro">HELLO, I'M</p>

          <h1>
            Wissal <span>Biyi.</span>
          </h1>

          <h2>
            Big Data & Cloud Computing
            <br />
            Engineering Student
          </h2>

          <p className="description">
            Passionate about Data Engineering, Artificial Intelligence
            and Cloud Computing. I build intelligent solutions
            that transform data into meaningful insights.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore my projects ↗
            </a>

            <a href="#contact" className="secondary-button">
              Contact me
            </a>
          </div>

          <div className="social-links">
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

            <a href="mailto:biyiwissal@gmail.com">
              Email ↗
            </a>
          </div>

        </div>

       <div className="hero-image-container">
  <div className="hero-image-border">
    <img
      src="/images/profile.png"
      alt="Wissal Biyi - Big Data and Cloud Computing Engineering Student"
      className="hero-profile-image"
    />
  </div>

  <div className="hero-image-caption">
    <span className="status-dot"></span>
    Open to PFE · February 2027
  </div>
</div>
      </section>


      {/* ================= ABOUT SECTION ================= */}
      <section className="section" id="about">

        <p className="section-label">01 — ABOUT ME</p>

        <h2>
          Building my future through technology and innovation.
        </h2>

        <p className="about-description">
          I am a third-year engineering student in Big Data and Cloud Computing
          at ENSET Mohammedia, Morocco. I enjoy designing data-driven solutions,
          building intelligent applications and exploring cloud technologies.
        </p>

        <div className="education-list">

          {/* Education 1 */}
          <article className="education-item">

            <div className="education-content">

              <h3>
                Engineering Degree in Big Data and Cloud Computing
              </h3>

              <h4>
                Normal Higher School of Technical Education (ENSET)
              </h4>

              <p className="education-location">
                Mohammedia, Morocco
              </p>

              <p className="education-description">
                Specialized in data engineering, distributed systems,
                cloud computing, and artificial intelligence.
              </p>

            </div>

            <span className="education-date">
              2024 – 2027
            </span>

          </article>


          {/* Education 2 */}
          <article className="education-item">

            <div className="education-content">

              <h3>
                Preparatory Classes for Engineering Schools (CPGE),
                Mathematics and Physics
              </h3>

              <h4>
                Ibn Ghazi-Meknassi Preparatory Classes
              </h4>

              <p className="education-location">
                Meknes, Morocco
              </p>

              <p className="education-description">
                Intensive scientific education focused on advanced mathematics,
                physics, analytical thinking, and problem-solving.
              </p>

            </div>

            <span className="education-date">
              2021 – 2024
            </span>

          </article>


          {/* Education 3 */}
          <article className="education-item">

            <div className="education-content">

              <h3>
                Baccalaureate in Mathematical Sciences A
              </h3>

              <h4>
                Lycée Maarakat Boudnib
              </h4>

              <p className="education-location">
                Boudnib, Morocco
              </p>

              <p className="education-description">
                Scientific secondary education with a focus on mathematics
                and physical sciences.
              </p>

            </div>

            <span className="education-date">
              2021
            </span>

          </article>

        </div>

      </section>
      {/* ABOUT SECTION CLOSED CORRECTLY */}


      {/* ================= PROFESSIONAL EXPERIENCE ================= */}
      <section className="section" id="experience">

        <p className="section-label">
          02 — PROFESSIONAL EXPERIENCE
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

        <p className="section-label">03 — EXPERTISE</p>

        <h2>What I work with.</h2>

        <div className="skills-grid">

          <div className="skill-card">
            <span>01</span>
            <h3>Data Engineering</h3>
            <p>Python, SQL, Spark, Kafka, Airflow</p>
          </div>

          <div className="skill-card">
            <span>02</span>
            <h3>Artificial Intelligence</h3>
            <p>Machine Learning, Deep Learning, RAG, LLM</p>
          </div>

          <div className="skill-card">
            <span>03</span>
            <h3>Cloud Computing</h3>
            <p>AWS, GCP, Docker, Cloud Architecture</p>
          </div>

        </div>

      </section>


      {/* ================= PROJECTS SECTION ================= */}
      <section className="section" id="projects">

        <p className="section-label">04 — SELECTED WORK</p>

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
              Group project supervised by Pr. Mohamed Youssfi.
              Design and development of a secure credit application
              workflow, from customer submission to advisor decision.
            </p>

            <ul className="project-details">

              <li>
                Spring Boot credit microservice with its own database
                and API integration through the existing API Gateway.
              </li>

              <li>
                Two submission channels: Angular application and
                Telegram chatbot connected through MCP.
              </li>

              <li>
                Kafka event publishing and notification microservice
                for credit application decisions.
              </li>

              <li>
                Keycloak, OpenID Connect, OAuth 2.0 and Spring Security
                for authentication and role-based access control.
              </li>

            </ul>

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


          {/* Project 5 */}
          <article className="project-card">

            <span className="project-number">
              05 / GENERATIVE AI
            </span>

            <h3>MRE AI — Intelligent Real Estate Assistant</h3>

            <p>
              Development of an intelligent assistant based on
              Retrieval-Augmented Generation (RAG), designed to retrieve
              relevant information and answer questions about real estate
              and taxation.
            </p>

            <div className="project-tags">
              <span>Python</span>
              <span>FastAPI</span>
              <span>LangChain</span>
              <span>ChromaDB</span>
              <span>bge-m3</span>
              <span>LLM</span>
            </div>

            <div className="project-footer">
              <span>AI & RAG · Internship Project</span>
            </div>

          </article>


          {/* Project 6 */}
          <article className="project-card">

            <span className="project-number">
              06 / COMPUTER VISION
            </span>

            <h3>AgriBot — Plant Disease Detection</h3>

            <p>
              Development of an AI-based application for apple disease
              detection using Convolutional Neural Networks, with a Flask
              interface to make image-based predictions accessible.
            </p>

            <div className="project-tags">
              <span>Python</span>
              <span>CNN</span>
              <span>Deep Learning</span>
              <span>Flask</span>
              <span>Computer Vision</span>
            </div>

            <div className="project-footer">
              <span>AI · Internship Project</span>
            </div>

          </article>

        </div>

      </section>


      {/* ================= CONTACT SECTION ================= */}
      <section className="section contact" id="contact">

        <p className="section-label">05 — GET IN TOUCH</p>

        <h2>Let's build something great together.</h2>

        <a href="mailto:biyiwissal@gmail.com">
          biyiwissal@gmail.com ↗
        </a>

      </section>


      {/* ================= FOOTER ================= */}
      <footer>
        © 2026 Wissal Biyi · Designed with passion.
      </footer>

    </div>
  )
}

export default App
