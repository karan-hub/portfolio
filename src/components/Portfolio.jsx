import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Menu, X, Code, Briefcase, Award, GraduationCap, User, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const skills = {
    languages: ['Java', 'JavaScript', 'SQL', 'HTML', 'CSS', 'Python'],
    technologies: ['ReactJs', 'MySQL', 'Pandas'],
    softSkills: ['Leadership', 'Teamwork', 'Time Management', 'Problem Solving']
  };

  const projects = [
    {
      title: 'Social Media App - Frontend',
      description: 'Developed a responsive social media interface with features to create, delete, and display posts, focusing on clean UI design and an intuitive user experience.',
      tech: ['React', 'JavaScript', 'CSS']
    },
    {
      title: 'IRCTC Java Console App',
      description: 'Simulated train ticket booking with user registration and login. Designed menu-driven interface using Java control structures.',
      tech: ['Java', 'OOP']
    },
    {
      title: 'Portfolio Website',
      description: 'A fully responsive personal portfolio website, responsive for all devices, built using React.',
      tech: ['React', 'JavaScript', 'CSS']
    }
  ];

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          overflow-x: hidden;
        }

        .app {
          min-height: 100vh;
          background: linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%);
          background-attachment: fixed;
          color: white;
        }

        /* Navigation */
        .nav {
          position: fixed;
          top: 0;
          width: 100%;
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(10px);
          z-index: 1000;
          border-bottom: 1px solid rgba(168, 85, 247, 0.2);
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 64px;
        }

        .logo {
          font-size: 28px;
          font-weight: bold;
          background: linear-gradient(to right, #c084fc, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nav-menu {
          display: flex;
          gap: 32px;
          list-style: none;
        }

        .nav-menu button {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          font-size: 16px;
          transition: color 0.3s;
        }

        .nav-menu button:hover,
        .nav-menu button.active {
          color: #c084fc;
        }

        .menu-toggle {
          display: none;
          background: none;
          border: none;
          color: white;
          cursor: pointer;
        }

        .mobile-menu {
          display: none;
          background: #1e293b;
          border-top: 1px solid rgba(168, 85, 247, 0.2);
        }

        .mobile-menu.open {
          display: block;
        }

        .mobile-menu button {
          display: block;
          width: 100%;
          text-align: left;
          padding: 16px 20px;
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          transition: background 0.3s;
        }

        .mobile-menu button:hover {
          background: #334155;
        }

        /* Sections */
        section {
          min-height: 100vh;
          padding: 100px 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .section-container {
          max-width: 1200px;
          width: 100%;
        }

        /* Hero Section */
        .hero {
          text-align: center;
        }

        .hero-avatar {
          width: 128px;
          height: 128px;
          margin: 0 auto 24px;
          border-radius: 50%;
          background: linear-gradient(to right, #c084fc, #ec4899);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 48px;
          font-weight: bold;
        }

        .hero h1 {
          font-size: 56px;
          font-weight: bold;
          margin-bottom: 24px;
          background: linear-gradient(to right, #c084fc, #ec4899, #c084fc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 24px;
          color: #d1d5db;
          margin-bottom: 32px;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 24px;
          margin-bottom: 48px;
        }

        .social-link {
          width: 48px;
          height: 48px;
          background: #1e293b;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s;
          color: white;
          text-decoration: none;
        }

        .social-link:hover {
          background: #7c3aed;
          transform: scale(1.1);
        }

        .scroll-indicator {
          animation: bounce 2s infinite;
          cursor: pointer;
          color: #c084fc;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        /* About Section */
        .section-header {
          display: flex;
          align-items: center;
          font-size: 36px;
          font-weight: bold;
          margin-bottom: 32px;
        }

        .section-header svg {
          margin-right: 16px;
          color: #c084fc;
        }

        .card {
          background: rgba(30, 41, 59, 0.5);
          backdrop-filter: blur(10px);
          padding: 32px;
          border-radius: 16px;
          border: 1px solid rgba(168, 85, 247, 0.2);
        }

        .about-text {
          font-size: 18px;
          color: #d1d5db;
          line-height: 1.8;
          margin-bottom: 24px;
        }

        /* Skills Section */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 32px;
        }

        .skill-card {
          background: rgba(30, 41, 59, 0.5);
          backdrop-filter: blur(10px);
          padding: 24px;
          border-radius: 16px;
          border: 1px solid rgba(168, 85, 247, 0.2);
          transition: border-color 0.3s;
        }

        .skill-card:hover {
          border-color: rgba(168, 85, 247, 0.5);
        }

        .skill-card h3 {
          font-size: 24px;
          margin-bottom: 24px;
          color: #c084fc;
        }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .skill-tag {
          padding: 8px 16px;
          background: #334155;
          border-radius: 20px;
          font-size: 14px;
          transition: background 0.3s;
        }

        .skill-tag:hover {
          background: #7c3aed;
        }

        /* Experience Section */
        .experience-card {
          background: rgba(30, 41, 59, 0.5);
          backdrop-filter: blur(10px);
          padding: 32px;
          border-radius: 16px;
          border: 1px solid rgba(168, 85, 247, 0.2);
        }

        .experience-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .experience-title {
          font-size: 24px;
          font-weight: 600;
          color: #c084fc;
        }

        .experience-company {
          font-size: 20px;
          color: #d1d5db;
        }

        .experience-date {
          color: #9ca3af;
        }

        .experience-list {
          list-style: none;
          margin-bottom: 24px;
        }

        .experience-list li {
          color: #d1d5db;
          margin-bottom: 12px;
          padding-left: 20px;
          position: relative;
        }

        .experience-list li:before {
          content: "•";
          color: #c084fc;
          position: absolute;
          left: 0;
        }

        .tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .tech-tag {
          padding: 6px 12px;
          background: #334155;
          border-radius: 16px;
          font-size: 12px;
          color: #c084fc;
        }

        /* Projects Section */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
        }

        .project-card {
          background: rgba(30, 41, 59, 0.5);
          backdrop-filter: blur(10px);
          padding: 24px;
          border-radius: 16px;
          border: 1px solid rgba(168, 85, 247, 0.2);
          transition: all 0.3s;
        }

        .project-card:hover {
          border-color: rgba(168, 85, 247, 0.5);
          transform: scale(1.05);
        }

        .project-title {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 12px;
          color: #c084fc;
        }

        .project-description {
          color: #d1d5db;
          font-size: 14px;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        /* Education Section */
        .education-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 32px;
          margin-bottom: 48px;
        }

        .education-card {
          background: rgba(30, 41, 59, 0.5);
          backdrop-filter: blur(10px);
          padding: 24px;
          border-radius: 16px;
          border: 1px solid rgba(168, 85, 247, 0.2);
        }

        .education-degree {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 8px;
          color: #c084fc;
        }

        .education-school {
          color: #d1d5db;
          margin-bottom: 8px;
        }

        .education-date {
          color: #9ca3af;
          font-size: 14px;
          margin-bottom: 8px;
        }

        .education-score {
          color: #c084fc;
          font-weight: 600;
        }

        .certifications h3 {
          font-size: 28px;
          font-weight: 600;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
        }

        .certifications h3 svg {
          margin-right: 12px;
          color: #c084fc;
        }

        .cert-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 16px;
        }

        .cert-card {
          background: rgba(30, 41, 59, 0.5);
          backdrop-filter: blur(10px);
          padding: 16px;
          border-radius: 12px;
          border: 1px solid rgba(168, 85, 247, 0.2);
          color: #d1d5db;
          transition: border-color 0.3s;
        }

        .cert-card:hover {
          border-color: rgba(168, 85, 247, 0.5);
        }

        /* Contact Section */
        .contact {
          text-align: center;
        }

        .contact h2 {
          font-size: 36px;
          font-weight: bold;
          margin-bottom: 32px;
        }

        .contact-text {
          font-size: 20px;
          color: #d1d5db;
          margin-bottom: 48px;
        }

        .contact-buttons {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 24px;
        }

        .contact-btn {
          display: flex;
          align-items: center;
          padding: 16px 32px;
          border-radius: 50px;
          text-decoration: none;
          color: white;
          font-weight: 500;
          transition: all 0.3s;
        }

        .contact-btn svg {
          margin-right: 8px;
        }

        .contact-btn.primary {
          background: #7c3aed;
        }

        .contact-btn.primary:hover {
          background: #6d28d9;
          transform: scale(1.05);
        }

        .contact-btn.secondary {
          background: #1e293b;
        }

        .contact-btn.secondary:hover {
          background: #334155;
          transform: scale(1.05);
        }

        /* Footer */
        footer {
          background: #0f172a;
          border-top: 1px solid rgba(168, 85, 247, 0.2);
          padding: 32px 20px;
          text-align: center;
          color: #9ca3af;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .nav-menu {
            display: none;
          }

          .menu-toggle {
            display: block;
          }

          .hero h1 {
            font-size: 36px;
          }

          .hero-subtitle {
            font-size: 18px;
          }

          .section-header {
            font-size: 28px;
          }

          .skills-grid,
          .education-grid,
          .cert-grid {
            grid-template-columns: 1fr;
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="app">
        {/* Navigation */}
        <nav className="nav">
          <div className="nav-container">
            <div className="logo">TB</div>
            
            <ul className="nav-menu">
              {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className={activeSection === item.toLowerCase() ? 'active' : ''}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>

            <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
            {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].map((item) => (
              <button key={item} onClick={() => scrollToSection(item.toLowerCase())}>
                {item}
              </button>
            ))}
          </div>
        </nav>

        {/* Hero Section */}
        <section id="home">
          <div className="section-container hero">
            <div className="hero-avatar">TB</div>
            <h1>Tabasum Baig</h1>
            <p className="hero-subtitle">Full Stack Developer | Data Analyst | Problem Solver</p>
            <div className="social-links">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <Linkedin size={24} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <Github size={24} />
              </a>
              <a href="mailto:tabasumbaig7@gmail.com" className="social-link">
                <Mail size={24} />
              </a>
            </div>
            <div className="scroll-indicator" onClick={() => scrollToSection('about')}>
              <ChevronDown size={32} />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about">
          <div className="section-container">
            <h2 className="section-header">
              <User size={36} />
              About Me
            </h2>
            <div className="card">
              <p className="about-text">
                I'm a passionate Full Stack Developer and Data Analyst currently pursuing my Bachelor of Engineering 
                at Indira College of Engineering and Management, Pune. With a strong foundation in both frontend and 
                backend technologies, I love building responsive web applications and deriving insights from data.
              </p>
              <p className="about-text">
                My experience ranges from developing intuitive user interfaces with React to analyzing complex datasets 
                with Python and Pandas. I'm constantly learning and seeking opportunities to apply my skills to real-world 
                problems.
              </p>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills">
          <div className="section-container">
            <h2 className="section-header">
              <Code size={36} />
              Technical Skills
            </h2>
            <div className="skills-grid">
              <div className="skill-card">
                <h3>Languages</h3>
                <div className="skill-tags">
                  {skills.languages.map((skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="skill-card">
                <h3>Technologies</h3>
                <div className="skill-tags">
                  {skills.technologies.map((skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="skill-card">
                <h3>Soft Skills</h3>
                <div className="skill-tags">
                  {skills.softSkills.map((skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience">
          <div className="section-container">
            <h2 className="section-header">
              <Briefcase size={36} />
              Work Experience
            </h2>
            <div className="experience-card">
              <div className="experience-header">
                <div>
                  <div className="experience-title">Data Analyst Intern</div>
                  <div className="experience-company">NexGen Analytics</div>
                </div>
                <span className="experience-date">May 2025</span>
              </div>
              <ul className="experience-list">
                <li>Analyzed datasets in the restaurant and detergent industries using Excel and Python (Pandas)</li>
                <li>Created dashboards with Pivot Tables & Charts for data visualization</li>
                <li>Delivered insights into customer behavior, product trends, and performance</li>
              </ul>
              <div className="tech-tags">
                {['Python', 'Pandas', 'Excel', 'Data Visualization'].map((tech) => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects">
          <div className="section-container">
            <h2 className="section-header">
              <Code size={36} />
              Projects
            </h2>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <div key={index} className="project-card">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tech-tags">
                    {project.tech.map((tech) => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Certifications Section */}
        <section id="education">
          <div className="section-container">
            <h2 className="section-header">
              <GraduationCap size={36} />
              Education & Certifications
            </h2>
            
            <div className="education-grid">
              <div className="education-card">
                <h3 className="education-degree">Bachelor of Engineering</h3>
                <p className="education-school">Indira College of Engineering and Management, Pune</p>
                <p className="education-date">Nov. 2026</p>
                <p className="education-score">CGPA: 8.69/10</p>
              </div>
              <div className="education-card">
                <h3 className="education-degree">Higher Secondary (HSC)</h3>
                <p className="education-school">Jawaharlal Nehru College, Barbara</p>
                <p className="education-date">March 2022</p>
                <p className="education-score">Percentage: 92.5%</p>
              </div>
            </div>

            <div className="certifications">
              <h3>
                <Award size={28} />
                Certifications
              </h3>
              <div className="cert-grid">
                <div className="cert-card">Full Stack Java Development Certificate</div>
                <div className="cert-card">React Developer Professional Certificate</div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact">
          <div className="section-container contact">
            <h2>Get In Touch</h2>
            <p className="contact-text">
              I'm always open to new opportunities and collaborations. Feel free to reach out!
            </p>
            <div className="contact-buttons">
              <a href="mailto:tabasumbaig7@gmail.com" className="contact-btn primary">
                <Mail size={20} />
                Email Me
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-btn secondary">
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-btn secondary">
                <Github size={20} />
                GitHub
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer>
          <p>&copy; 2025 Tabasum Baig. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}