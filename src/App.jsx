import { useState, useEffect } from 'react';
import Loader3D from './components/Loader3D';
import MouseFollower from './components/MouseFollower';
import SpaceCanvas from './components/SpaceCanvas';
import PillNav from './components/PillNav';
import logo from './assets/logo.svg';
import IntroSection from './components/IntroSection';
import Skills3D from './components/Skills3D';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import soundManager from './utils/SoundManager';
import './App.css';

const SKILLS_LIST = [
  { id: 'frontend', name: 'Frontend', level: 'Expert', projects: 25, tech: ['React', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Bootstrap', 'Tailwind', 'GSAP', 'Framer Motion'], desc: 'Interactive visual interfaces, vector transitions, and responsive state modules.', color: '#06b6d4', orbitIndex: 0 },
  { id: 'mobile', name: 'Mobile App Dev', level: 'Advanced', projects: 16, tech: ['React Native', 'Expo', 'iOS & Android', 'Cross-Platform', 'Mobile UI/UX', 'Native Bridges'], desc: 'Cross-platform mobile apps built with React Native, smooth gesture animations, and native device feature integration.', color: '#6366f1', orbitIndex: 1 },
  { id: 'backend', name: 'Backend', level: 'Advanced', projects: 18, tech: ['Python', 'FastAPI', 'REST APIs', 'WebSockets', 'JWT', 'Auth'], desc: 'High-concurrency servers, JWT authentication gates, API routing, and webhooks.', color: '#ec4899', orbitIndex: 2 },
  { id: 'database', name: 'Database', level: 'Expert', projects: 15, tech: ['SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Indexing', 'Optimization'], desc: 'Optimized relational database schemas, high-speed document indexing, and cluster queries.', color: '#fbbf24', orbitIndex: 3 },
  { id: 'ai', name: 'AI/ML', level: 'Advanced', projects: 12, tech: ['Machine Learning', 'Deep Learning', 'Neural Networks', 'TensorFlow', 'Scikit-learn', 'CNN', 'RNN', 'OpenCV', 'NLP', 'AIML Algorithms'], desc: 'Neural network vectors, model layers, statistical regression, and data cleaning.', color: '#10b981', orbitIndex: 4 },
  { id: 'deployment', name: 'Deployment', level: 'Advanced', projects: 10, tech: ['Git', 'GitHub', 'CI/CD', 'GitHub Actions', 'Vercel', 'Serverless'], desc: 'Automated compile and test flows and container registries.', color: '#a855f7', orbitIndex: 5 },
  { id: 'analytics', name: 'Data Analytics', level: 'Advanced', projects: 14, tech: ['Excel', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'], desc: 'Statistical analysis engines, data cleaning pipelines, and visual chart plots.', color: '#38bdf8', orbitIndex: 6 }
];

const NAV_ITEMS = [
  { label: 'Profile', href: '#profile' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' }
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activePlanet, setActivePlanet] = useState(0); // 0: Profile, 1: Skills, 2: Projects, 3: Contact
  const [exploded, setExploded] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [muted, setMuted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isProfileArrived, setIsProfileArrived] = useState(false);
  const [isProjectsArrived, setIsProjectsArrived] = useState(false);
  const [isContactArrived, setIsContactArrived] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Initialize Ambience sound upon interaction
  useEffect(() => {
    const startAudio = () => {
      soundManager.startAmbience();
      window.removeEventListener('click', startAudio);
      window.removeEventListener('scroll', startAudio);
    };
    window.addEventListener('click', startAudio);
    window.addEventListener('scroll', startAudio);
    return () => {
      window.removeEventListener('click', startAudio);
      window.removeEventListener('scroll', startAudio);
    };
  }, []);

  // Monitor Scroll Progress
  useEffect(() => {
    if (isLoading) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const maxScroll = docHeight - winHeight;
      const progress = maxScroll > 0 ? scrollTop / maxScroll : 0;
      setScrollProgress(progress);

      // Phase checkpoints:
      // Profile: 0.0 - 0.25
      // Skills: 0.25 - 0.50
      // Projects: 0.50 - 0.75
      // Contact: 0.75 - 1.0
      if (progress < 0.25) {
        setActivePlanet(0);
      } else if (progress < 0.50) {
        setActivePlanet(1);
      } else if (progress < 0.75) {
        setActivePlanet(2);
      } else {
        setActivePlanet(3);
      }

      // Check for explosion milestone (triggered on skills page)
      if (progress >= 0.25) {
        if (!exploded) {
          setExploded(true);
          soundManager.playExplosion();
        }
      } else {
        if (exploded) {
          setExploded(false);
          setSelectedSkill(null); // Reset focus if scrolled back up
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Trigger initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLoading, exploded]);

  // Smooth navigation anchors
  const handleNavigate = (index) => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    // Map navigation items: Profile (0.125), Skills (0.375), Projects (0.625), Contact (0.875)
    let targetRatio = 0.125;
    if (index === 1) targetRatio = 0.375;
    else if (index === 2) targetRatio = 0.625;
    else if (index === 3) targetRatio = 0.875;

    const targetScroll = maxScroll * targetRatio;
    
    setSelectedSkill(null);
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    });
  };

  const handleToggleMute = () => {
    const newMute = soundManager.toggleMute();
    setMuted(newMute);
  };

  const handleSelectSkill = (skillId) => {
    const skill = SKILLS_LIST.find(s => s.id === skillId);
    if (skill) {
      setSelectedSkill(skill);
      soundManager.playClick();
    }
  };

  const handleCloseSkill = () => {
    setSelectedSkill(null);
    soundManager.playClick();
  };

  const isProfileActive = scrollProgress < 0.18;
  const isSkillsActive = scrollProgress >= 0.31 && scrollProgress < 0.44;
  const isProjectsActive = scrollProgress >= 0.56 && scrollProgress < 0.69;
  const isContactActive = scrollProgress >= 0.81;

  return (
    <>
      <MouseFollower />

      {/* 3D WebGL space canvas */}
      <SpaceCanvas
        scrollProgress={scrollProgress}
        activePlanet={activePlanet}
        exploded={exploded}
        selectedSkill={selectedSkill}
        onSelectSkill={handleSelectSkill}
        isIntroActive={isLoading}
        skillsList={SKILLS_LIST}
        onProfileArrivalChange={setIsProfileArrived}
        onProjectsArrivalChange={setIsProjectsArrived}
        onContactArrivalChange={setIsContactArrived}
      />

      {/* Loader */}
      {isLoading && (
        <Loader3D onComplete={() => setIsLoading(false)} />
      )}

      {/* Navigation Header */}
      {!isLoading && (
        <PillNav
          logo={logo}
          logoAlt="Praghnesh Logo"
          items={NAV_ITEMS}
          activeIndex={activePlanet}
          onNavigate={handleNavigate}
          ease="power2.out"
          baseColor="rgba(3, 3, 13, 0.75)"
          pillColor="linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)"
          pillTextColor="#94a3b8"
          hoveredPillTextColor="#ffffff"
          theme="dark"
          initialLoadAnimation={true}
          muted={muted}
          onToggleMute={handleToggleMute}
        />
      )}

      {/* Height scroll engine (Dummy scroll spacer) */}
      {!isLoading && (
        <div style={{ height: '600vh', width: '100vw', pointerEvents: 'none', position: 'absolute', top: 0, left: 0, zIndex: 0 }} />
      )}



      {/* Fixed HUD Screen Content Layer */}
      {!isLoading && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            pointerEvents: (isSkillsActive && !selectedSkill) ? 'none' : 'auto',
            zIndex: 10,
            overflow: 'hidden'
          }}
        >
          {/* Section 1: Intro/Profile panel */}
          <div
            className="hud-panel"
            style={{
              opacity: isProfileArrived ? 1 : 0,
              pointerEvents: isProfileArrived ? 'auto' : 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              height: '100%',
              position: 'absolute',
              top: 0,
              left: 0,
              transition: 'opacity 0.6s ease'
            }}
          >
            <IntroSection isArrived={isProfileArrived} />
          </div>

          {/* Section 2: Skills panel */}
          <div
            className="hud-panel scroll-overlay"
            style={{
              opacity: isSkillsActive ? 1 : 0,
              pointerEvents: (selectedSkill && isSkillsActive) ? 'auto' : 'none',
              width: '100%',
              height: '100%',
              position: 'absolute',
              top: 0,
              left: 0,
              transition: 'opacity 0.6s ease',
              overflowY: 'auto'
            }}
          >
            <Skills3D 
              exploded={exploded} 
              selectedSkill={selectedSkill} 
              onCloseSkill={handleCloseSkill} 
            />
          </div>

          {/* Section 3: Projects panel */}
          <div
            className="hud-panel scroll-overlay"
            style={{
              opacity: isProjectsArrived ? 1 : 0,
              pointerEvents: isProjectsArrived ? 'auto' : 'none',
              width: '100%',
              height: '100%',
              position: 'absolute',
              top: 0,
              left: 0,
              transition: 'opacity 0.6s ease',
              overflowY: 'auto'
            }}
          >
            <ProjectsSection isArrived={isProjectsArrived} />
          </div>

          {/* Section 4: Contact panel */}
          <div
            className="hud-panel scroll-overlay"
            style={{
              opacity: isContactArrived ? 1 : 0,
              pointerEvents: isContactArrived ? 'auto' : 'none',
              width: '100%',
              height: '100%',
              position: 'absolute',
              top: 0,
              left: 0,
              transition: 'opacity 0.6s ease',
              overflowY: 'auto'
            }}
          >
            <ContactSection isArrived={isContactArrived} />
          </div>
        </div>
      )}

      <style>{`
        .scroll-overlay::-webkit-scrollbar {
          width: 6px;
        }
        .scroll-overlay::-webkit-scrollbar-track {
          background: transparent;
        }
        .scroll-overlay::-webkit-scrollbar-thumb {
          background: rgba(6, 182, 212, 0.15);
          border-radius: 3px;
        }
        .scroll-overlay::-webkit-scrollbar-thumb:hover {
          background: rgba(6, 182, 212, 0.35);
        }
      `}</style>
    </>
  );
}