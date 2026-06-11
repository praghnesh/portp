import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

const ROLES = ["Jr. AI/ML Engineer", "Frontend Developer", "Jr. FastAPI Backend"];

export default function IntroSection({ isArrived }) {
  if (!isArrived) return null;

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);
  const [startTypewriter, setStartTypewriter] = useState(false);

  // Delay typewriter until its stagger entrance is ready
  useEffect(() => {
    const startTimer = setTimeout(() => {
      setStartTypewriter(true);
    }, 750);
    return () => clearTimeout(startTimer);
  }, []);

  // Typewriter Loop Logic
  useEffect(() => {
    if (!startTypewriter) return;

    let timer;
    const currentFullText = ROLES[roleIndex];

    if (isDeleting) {
      // Deleting characters
      timer = setTimeout(() => {
        setDisplayText(prev => prev.slice(0, -1));
        setTypingSpeed(40);
      }, typingSpeed);
    } else {
      // Adding characters
      timer = setTimeout(() => {
        setDisplayText(currentFullText.slice(0, displayText.length + 1));
        setTypingSpeed(100);
      }, typingSpeed);
    }

    // Word completed typing
    if (!isDeleting && displayText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 1500); // Wait 1.5s before delete
    } 
    // Word fully deleted
    else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setRoleIndex(prev => (prev + 1) % ROLES.length);
      setTypingSpeed(150); // Pause before next word starts
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typingSpeed, startTypewriter]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.15 }
    }
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  const silhouetteVariants = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.7, ease: 'easeOut' }
    }
  };

  const nameVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  const titleVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  const descriptionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 10,
        padding: 'clamp(80px, 15vw, 120px) 24px clamp(40px, 8vw, 80px)',
        textAlign: 'center',
      }}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
          maxWidth: '850px',
        }}
      >
        {/* Animated Badge */}
        <motion.div
          variants={badgeVariants}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(6, 182, 212, 0.1)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            padding: '8px 16px',
            borderRadius: '30px',
            color: '#22d3ee',
            fontSize: '0.9rem',
            fontWeight: 600,
          }}
        >
          <Sparkles size={16} /> Coordinate Uplink Live
        </motion.div>

        {/* Holographic Silhouette Box */}
        <motion.div
          variants={silhouetteVariants}
          style={{
            position: 'relative',
            width: 'clamp(120px, 25vw, 180px)',
            height: 'clamp(120px, 25vw, 180px)',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, rgba(6, 182, 212, 0.05) 70%)',
            border: '1px solid rgba(6, 182, 212, 0.25)',
            boxShadow: '0 0 20px rgba(6, 182, 212, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Hologram Profile Photo */}
          <img 
            src="/assets/face.png" 
            alt="Profile Avatar"
            style={{ 
              width: '82%', 
              height: '82%', 
              borderRadius: '50%',
              objectFit: 'cover', 
              filter: 'drop-shadow(0 0 10px rgba(6,182,212,0.6))',
              background: 'rgba(5, 5, 20, 0.8)'
            }} 
          />

          {/* Glowing HUD Dashed Ring */}
          <div
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              border: '2px dashed rgba(139, 92, 246, 0.3)',
              borderRadius: '50%',
              animation: 'spinSlow 15s linear infinite',
            }}
          />
        </motion.div>

        {/* Name Title card */}
        <motion.h1
          variants={nameVariants}
          style={{
            fontSize: 'clamp(2.5rem, 5.5vw, 4rem)',
            lineHeight: 1.1,
            fontWeight: 800,
            fontFamily: 'var(--font-heading)',
            letterSpacing: '-0.03em',
            marginBottom: '12px',
          }}
        >
          Kavuloori Sai <span className="cyan-purple-gradient">Praghnesh</span> Kumar
        </motion.h1>
        
        {/* Premium Typewriter Role Subheading */}
        <motion.div
          variants={titleVariants}
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'center', 
            alignItems: 'center', 
            marginBottom: '16px',
            minHeight: '60px' // Prevent layout shift when "(using AI)" is displayed
          }}
        >
          <div style={{ height: '32px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <span 
              style={{
                fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
                color: '#38bdf8',
                fontWeight: 600,
                fontFamily: 'monospace',
                letterSpacing: '0.05em',
                textShadow: '0 0 8px rgba(56,189,248,0.4)',
              }}
            >
              {displayText}
              {startTypewriter && <span className="typewriter-cursor">|</span>}
            </span>
          </div>
          {displayText.toLowerCase().includes("backend") && (
            <span 
              style={{
                fontSize: 'clamp(0.8rem, 2vw, 1.0rem)',
                color: '#a855f7',
                fontWeight: 600,
                fontFamily: 'monospace',
                marginTop: '4px',
                letterSpacing: '0.05em',
                textShadow: '0 0 6px rgba(168,85,247,0.4)',
              }}
            >
              (using AI)
            </span>
          )}
        </motion.div>

        {/* Description paragraph */}
        <motion.p
          variants={descriptionVariants}
          style={{
            fontSize: '1rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
            maxWidth: '650px',
            margin: '0 auto',
          }}
        >
          Creative developer crafting high-performance 3D vector universes. I bridge WebGL coordinates, neural networks, and scalable database microservices.
        </motion.p>
      </motion.div>

      <style>{`
        .typewriter-cursor {
          animation: blinkCursor 0.8s step-end infinite;
          color: #38bdf8;
          margin-left: 2px;
        }
        @keyframes blinkCursor {
          from, to { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
