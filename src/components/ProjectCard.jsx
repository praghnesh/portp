import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ArrowUpRight, Play, ExternalLink, Calendar } from 'lucide-react';

// Custom high-end SVG representations for project niches
const ProjectThumbnail = ({ name }) => {
  const getTheme = () => {
    switch (name) {
      case 'NRK Travels':
        return {
          grad: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
          accent: '#60a5fa',
          svg: (
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '60px', height: '60px' }}>
              <path d="M20 50 C20 30, 80 30, 80 50 C80 70, 20 70, 20 50 Z" stroke="rgba(255,255,255,0.15)" strokeWidth="2" strokeDasharray="4 4" />
              <circle cx="50" cy="50" r="8" fill="#3b82f6" opacity="0.3" />
              <path d="M50 35 L55 45 L65 45 L57 51 L60 61 L50 55 L40 61 L43 51 L35 45 L45 45 Z" fill="#60a5fa" />
              <circle cx="20" cy="50" r="4" fill="#38bdf8" />
              <circle cx="80" cy="50" r="4" fill="#f43f5e" />
            </svg>
          )
        };
      case 'Fast Car Travels':
        return {
          grad: 'linear-gradient(135deg, #111827 0%, #06b6d4 100%)',
          accent: '#22d3ee',
          svg: (
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '60px', height: '60px' }}>
              <path d="M15 65 L85 65 M15 65 L30 45 L70 45 L85 65 Z" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" />
              <circle cx="35" cy="65" r="8" fill="#111827" stroke="#22d3ee" strokeWidth="2" />
              <circle cx="65" cy="65" r="8" fill="#111827" stroke="#22d3ee" strokeWidth="2" />
              <path d="M40 52 L60 52" stroke="#22d3ee" strokeWidth="2" />
              <path d="M75 52 L80 57" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )
        };
      case 'Devi Sri Dry Fruits':
        return {
          grad: 'linear-gradient(135deg, #451a03 0%, #b45309 100%)',
          accent: '#fbbf24',
          svg: (
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '60px', height: '60px' }}>
              <path d="M50 20 C65 35, 75 50, 70 70 C60 75, 40 75, 30 70 C25 50, 35 35, 50 20 Z" fill="#b45309" opacity="0.3" stroke="#fbbf24" strokeWidth="2" />
              <path d="M50 20 C40 40, 40 60, 50 72" stroke="#fcd34d" strokeWidth="2" />
              <circle cx="50" cy="45" r="3" fill="#fbbf24" />
              <circle cx="45" cy="55" r="2.5" fill="#fcd34d" />
              <circle cx="55" cy="55" r="2.5" fill="#fcd34d" />
            </svg>
          )
        };
      case 'Dilshaj Infotech':
        return {
          grad: 'linear-gradient(135deg, #311042 0%, #6b21a8 100%)',
          accent: '#c084fc',
          svg: (
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '60px', height: '60px' }}>
              <rect x="25" y="25" width="50" height="50" rx="8" stroke="#c084fc" strokeWidth="2" />
              <rect x="35" y="35" width="30" height="30" rx="4" fill="#6b21a8" opacity="0.4" stroke="#c084fc" strokeWidth="1" />
              <circle cx="50" cy="50" r="4" fill="#a855f7" />
              <line x1="50" y1="25" x2="50" y2="15" stroke="#c084fc" strokeWidth="2" />
              <line x1="50" y1="75" x2="50" y2="85" stroke="#c084fc" strokeWidth="2" />
              <line x1="25" y1="50" x2="15" y2="50" stroke="#c084fc" strokeWidth="2" />
              <line x1="75" y1="50" x2="85" y2="50" stroke="#c084fc" strokeWidth="2" />
            </svg>
          )
        };
      case 'Sri Vari Marriage Bureau':
        return {
          grad: 'linear-gradient(135deg, #500724 0%, #be185d 100%)',
          accent: '#f472b6',
          svg: (
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '60px', height: '60px' }}>
              <circle cx="40" cy="50" r="18" stroke="#f472b6" strokeWidth="2.5" />
              <circle cx="60" cy="50" r="18" stroke="#be185d" strokeWidth="2.5" />
              <path d="M50 42 C50 35, 55 30, 60 30 C65 30, 70 35, 70 42 C70 50, 50 65, 50 65 C50 65, 30 50, 30 42 C30 35, 35 30, 40 30 C45 30, 50 35, 50 42 Z" fill="#ec4899" opacity="0.3" />
            </svg>
          )
        };
      case 'Mehaboob Designs':
        return {
          grad: 'linear-gradient(135deg, #0f172a 0%, #475569 100%)',
          accent: '#94a3b8',
          svg: (
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '60px', height: '60px' }}>
              <path d="M25 25 L75 25 L75 75 L25 75 Z" stroke="#94a3b8" strokeWidth="2" />
              <path d="M25 25 L75 75" stroke="#475569" strokeWidth="1.5" />
              <path d="M75 25 L25 75" stroke="#475569" strokeWidth="1.5" />
              <circle cx="50" cy="50" r="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
              <path d="M45 50 L55 50 M50 45 L50 55" stroke="#38bdf8" strokeWidth="1.5" />
            </svg>
          )
        };
      case 'Vizag VIP Cabs':
        return {
          grad: 'linear-gradient(135deg, #1e1b4b 0%, #b45309 100%)',
          accent: '#f59e0b',
          svg: (
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '60px', height: '60px' }}>
              <polygon points="50,20 60,40 82,40 65,55 72,78 50,65 28,78 35,55 18,40 40,40" stroke="#f59e0b" strokeWidth="2.5" fill="#f59e0b" fillOpacity="0.2" />
              <circle cx="50" cy="50" r="30" stroke="rgba(245, 158, 11, 0.15)" strokeWidth="1.5" />
            </svg>
          )
        };
      case 'Nissi Wesly':
        return {
          grad: 'linear-gradient(135deg, #064e3b 0%, #059669 100%)',
          accent: '#34d399',
          svg: (
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '60px', height: '60px' }}>
              <circle cx="50" cy="45" r="18" stroke="#34d399" strokeWidth="2" />
              <path d="M25 80 C25 65, 35 60, 50 60 C65 60, 75 65, 75 80" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
              <circle cx="72" cy="30" r="4" fill="#34d399" />
              <line x1="28" y1="28" x2="38" y2="38" stroke="#34d399" strokeWidth="2" />
            </svg>
          )
        };
      default:
        return {
          grad: 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
          accent: '#94a3b8',
          svg: (
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '60px', height: '60px' }}>
              <circle cx="50" cy="50" r="25" stroke="#94a3b8" strokeWidth="2" />
            </svg>
          )
        };
    }
  };

  const theme = getTheme();

  return (
    <div
      style={{
        width: '100%',
        height: '160px',
        background: theme.grad,
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        borderTopLeftRadius: '15px',
        borderTopRightRadius: '15px',
      }}
    >
      {/* Decorative Grid Line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundSize: '16px 16px',
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
        }}
      />
      
      {/* Glow Center */}
      <div
        style={{
          position: 'absolute',
          width: '100px',
          height: '100px',
          background: theme.accent,
          filter: 'blur(40px)',
          opacity: 0.2,
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 2 }}>{theme.svg}</div>
    </div>
  );
};

export default function ProjectCard({ project, onClick }) {
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  // Define tech tags based on project name for completeness
  const getTechStack = (name) => {
    switch (name) {
      case 'NRK Travels':
        return ['React', 'Next.js', 'WhatsApp API', 'TailwindCSS', 'Vercel'];
      case 'Fast Car Travels':
        return ['React', 'Vite', 'Google Maps API', 'CSS Modules', 'Node.js'];
      case 'Devi Sri Dry Fruits':
        return ['React', 'Responsive CSS', 'Razorpay', 'Vite', 'NodeJS'];
      case 'Dilshaj Infotech':
        return ['React', 'Express', 'Tailwind CSS', 'Vercel Deploy'];
      case 'Sri Vari Marriage Bureau':
        return ['HTML5', 'Vanilla JS', 'CSS Grid', 'Custom API'];
      case 'Mehaboob Designs':
        return ['HTML5', 'CSS Flexbox', 'Vanilla JS', 'Responsive UI'];
      case 'Vizag VIP Cabs':
        return ['React', 'Cab Booking Engine', 'WhatsApp API', 'Custom CSS'];
      case 'Nissi Wesly':
        return ['Vite React', 'GSAP', 'CSS Modules', 'Hostinger'];
      default:
        return ['HTML', 'CSS', 'JavaScript'];
    }
  };

  const techStack = getTechStack(project.name);

  // 3D Tilt Effect on mouse move
  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate rotation angles (-15 to 15 degrees)
    const rotateY = ((x / rect.width) - 0.5) * 20;
    const rotateX = -(((y / rect.height) - 0.5) * 20);

    // Update Card transform via GSAP for buttery smooth rendering
    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      transformPerspective: 800,
      scale: 1.02,
      duration: 0.3,
      ease: 'power2.out',
    });

    // Move hover glow circle to cursor coordinates
    gsap.to(glow, {
      left: `${x}px`,
      top: `${y}px`,
      opacity: 0.6,
      duration: 0.3,
    });
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;

    // Reset card to flat state
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.5,
      ease: 'power2.out',
    });

    // Hide glow
    gsap.to(glow, {
      opacity: 0,
      duration: 0.5,
    });
  };

  const handleButtonClick = (e, url) => {
    e.stopPropagation(); // Avoid triggering details modal when clicking links
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const isInDevelopment = project.status || project.name === 'NRK Travels';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(project)}
      style={{
        position: 'relative',
        cursor: 'pointer',
        transformStyle: 'preserve-3d',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
      className="glass"
    >
      {/* Neon Glow Circle (Follows Cursor) */}
      <div
        ref={glowRef}
        style={{
          position: 'absolute',
          width: '180px',
          height: '180px',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, rgba(139, 92, 246, 0.05) 50%, rgba(0,0,0,0) 100%)',
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          opacity: 0,
          zIndex: 3,
        }}
      />

      {/* SVG Thumbnail top header */}
      <ProjectThumbnail name={project.name} />

      {/* Status Overlay Badge */}
      {isInDevelopment && (
        <div
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(245, 158, 11, 0.15)',
            border: '1px solid rgba(245, 158, 11, 0.4)',
            color: '#fbbf24',
            fontSize: '0.75rem',
            padding: '4px 10px',
            borderRadius: '12px',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            zIndex: 4,
          }}
        >
          <Calendar size={12} />
          🚧 In Development
        </div>
      )}

      {/* Card Body */}
      <div
        style={{
          padding: '24px',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div>
          {/* Project Title */}
          <h3
            style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              color: '#f8fafc',
              marginBottom: '10px',
            }}
          >
            {project.name}
          </h3>

          {/* Description */}
          <p
            style={{
              fontSize: '0.88rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.5,
              marginBottom: '18px',
              minHeight: '44px',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {project.description}
          </p>

          {/* Tech stack badges */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '6px',
              marginBottom: '24px',
            }}
          >
            {techStack.map((tech) => (
              <span
                key={tech}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                  padding: '3px 8px',
                  borderRadius: '6px',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Buttons Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px',
            marginTop: 'auto',
          }}
        >
          {/* Live Demo */}
          <button
            onClick={(e) => handleButtonClick(e, project.url)}
            className="btn-primary"
            style={{
              fontSize: '0.8rem',
              padding: '10px 12px',
              justifyContent: 'center',
              borderRadius: '8px',
              gap: '4px',
            }}
          >
            <Play size={12} fill="#fff" /> Live Demo
          </button>

          {/* Visit Project */}
          <button
            onClick={(e) => handleButtonClick(e, project.url)}
            className="btn-secondary"
            style={{
              fontSize: '0.8rem',
              padding: '9px 12px',
              justifyContent: 'center',
              borderRadius: '8px',
              gap: '4px',
            }}
          >
            Visit Website <ExternalLink size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
