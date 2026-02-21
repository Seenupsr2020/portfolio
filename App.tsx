
import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import LoginModal from './components/LoginModal';
import { SKILLS as initialSkills, CERTIFICATIONS as initialCerts, PROJECTS as initialProjects } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // State for dynamic content
  const [skills, setSkills] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_skills');
      return saved ? JSON.parse(saved) : initialSkills;
    } catch (e) {
      return initialSkills;
    }
  });

  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_projects');
      return saved ? JSON.parse(saved) : initialProjects;
    } catch (e) {
      return initialProjects;
    }
  });

  const [experience, setExperience] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_experience');
      const initialExp = [
        {
          id: 1,
          title: "Website Developer",
          type: "Full time",
          company: "Tamizha Software Solutions",
          location: "Thiruthangal, Sivakasi",
          period: "02/2025 – Present",
          points: [
            "Developing and customizing WordPress-based websites, including themes and plugins.",
            "Designing user-friendly interfaces and optimizing site performance.",
            "Implementing client-specific features using HTML, CSS, JavaScript, PHP, and MySQL."
          ],
          color: "indigo"
        },
        {
          id: 2,
          title: "Front End Developement internship",
          type: "Internship",
          company: "Software Internship",
          location: "Tuticorin",
          period: "01/2024 – 03/2024",
          points: [
            "Developed and maintained responsive webpages using HTML, CSS, and JAVASCRIPT.",
            "Collaborated with designers and back-end developers for UI implementation.",
            "Tested and debugged code for cross-browser compatibility and performance."
          ],
          color: "cyan"
        }
      ];
      return saved ? JSON.parse(saved) : initialExp;
    } catch (e) {
      return [];
    }
  });

  const [certifications, setCertifications] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_certs');
      return saved ? JSON.parse(saved) : initialCerts;
    } catch (e) {
      return initialCerts;
    }
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('portfolio_skills', JSON.stringify(skills));
  }, [skills]);

  useEffect(() => {
    localStorage.setItem('portfolio_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('portfolio_experience', JSON.stringify(experience));
  }, [experience]);

  useEffect(() => {
    localStorage.setItem('portfolio_certs', JSON.stringify(certifications));
  }, [certifications]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAdminTrigger = () => {
    if (isAuthenticated) {
      setIsAdminOpen(true);
    } else {
      setIsLoginOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setIsLoginOpen(false);
    setIsAdminOpen(true);
  };

  return (
    <div className="min-h-screen text-slate-200 selection:bg-indigo-500/30">
      <Navbar activeSection={activeSection} onLogoDoubleClick={handleAdminTrigger} />
      
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <section id="about">
          <About />
        </section>
        
        <section id="skills">
          {/* Key forces re-render when count changes */}
          <Skills key={`skills-${skills.length}`} skills={skills} />
        </section>
        
        <section id="projects">
          <Projects key={`projects-${projects.length}`} projects={projects} />
        </section>
        
        <section id="experience">
          <Experience key={`exp-${experience.length}`} experience={experience} />
        </section>
        
        <section id="certifications">
          <Certifications key={`certs-${certifications.length}`} certifications={certifications} />
        </section>
        
        <section id="contact">
          <Contact />
        </section>
      </main>
      
      <Footer />

      {isLoginOpen && (
        <LoginModal 
          onClose={() => setIsLoginOpen(false)} 
          onSuccess={handleLoginSuccess}
        />
      )}

      {isAdminOpen && isAuthenticated && (
        <AdminPanel 
          onClose={() => setIsAdminOpen(false)}
          skills={skills}
          setSkills={setSkills}
          projects={projects}
          setProjects={setProjects}
          experience={experience}
          setExperience={setExperience}
          certifications={certifications}
          setCertifications={setCertifications}
          onLogout={() => {
            setIsAuthenticated(false);
            setIsAdminOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default App;
