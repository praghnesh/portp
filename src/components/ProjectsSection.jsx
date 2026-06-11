import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, MessageSquare, X, Info, Check } from 'lucide-react';
import DomeGallery from './DomeGallery/DomeGallery';

// ============================================================================
// A. PROCEDURAL SVG CARD GENERATOR (DATA URIS)
// ============================================================================
function getSvgIcon(iconType, color) {
  if (iconType === 'car') {
    return `
      <path d="M140 210 L160 170 L240 170 L260 210 H280 V240 H120 V210 Z M150 240 V255 H170 V240 Z M230 240 V255 H250 V240 Z" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="160" cy="225" r="8" fill="${color}" />
      <circle cx="240" cy="225" r="8" fill="${color}" />
    `;
  } else if (iconType === 'cart') {
    return `
      <path d="M130 150 H160 L180 230 H250 L270 170 H175" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="190" cy="255" r="8" fill="${color}" />
      <circle cx="240" cy="255" r="8" fill="${color}" />
    `;
  } else if (iconType === 'globe') {
    return `
      <circle cx="200" cy="200" r="40" fill="none" stroke="${color}" stroke-width="6" />
      <ellipse cx="200" cy="200" rx="40" ry="16" fill="none" stroke="${color}" stroke-width="4" />
      <ellipse cx="200" cy="200" rx="16" ry="40" fill="none" stroke="${color}" stroke-width="4" />
    `;
  } else if (iconType === 'heart') {
    return `
      <path d="M200 230 C160 190, 150 160, 175 145 C200 130, 200 170, 200 170 C200 170, 200 130, 225 145 C250 160, 240 190, 200 230 Z" fill="none" stroke="${color}" stroke-width="6" stroke-linejoin="round" />
    `;
  } else if (iconType === 'portfolio') {
    return `
      <path d="M150 160 H250 V260 H150 Z M180 160 V145 H220 V160" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      <line x1="170" y1="200" x2="230" y2="200" stroke="${color}" stroke-width="4" stroke-linecap="round" />
      <line x1="170" y1="225" x2="210" y2="225" stroke="${color}" stroke-width="4" stroke-linecap="round" />
    `;
  } else if (iconType === 'terminal') {
    return `
      <path d="M140 160 L175 200 L140 240 M190 230 H235" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
    `;
  } else {
    return `
      <path d="M150 170 L130 200 L150 230 M250 170 L270 200 L250 230 M180 240 L220 160" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round" />
    `;
  }
}

function generateProjectThumbnail(title, subtitle, color, iconType) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 550" width="400" height="550">
      <defs>
        <linearGradient id="bgGrad_${title.replace(/\s+/g, '')}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#050515" />
          <stop offset="100%" stop-color="#0e0c25" />
        </linearGradient>
        <linearGradient id="neonGrad_${title.replace(/\s+/g, '')}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="${color}" />
          <stop offset="100%" stop-color="#8b5cf6" />
        </linearGradient>
        <filter id="glow_${title.replace(/\s+/g, '')}" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      
      <!-- Backplate -->
      <rect width="100%" height="100%" fill="url(#bgGrad_${title.replace(/\s+/g, '')})" rx="30" />
      <rect x="8" y="8" width="384" height="534" fill="none" stroke="url(#neonGrad_${title.replace(/\s+/g, '')})" stroke-width="2" rx="22" opacity="0.45"/>
      
      <!-- Focal Glow Circle -->
      <circle cx="200" cy="200" r="75" fill="none" stroke="${color}" stroke-width="3" filter="url(#glow_${title.replace(/\s+/g, '')})" opacity="0.75"/>
      <circle cx="200" cy="200" r="68" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="6,6" opacity="0.3"/>
      
      <!-- Icon -->
      <g transform="translate(0, 0)">
        ${getSvgIcon(iconType, color)}
      </g>
      
      <!-- Title & Subtitle -->
      <text x="200" y="375" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="-0.02em">${title}</text>
      <text x="200" y="415" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="${color}" text-anchor="middle" letter-spacing="0.12em">${subtitle.toUpperCase()}</text>
      
      <!-- UI Accents -->
      <rect x="60" y="465" width="280" height="3" fill="#ffffff" opacity="0.06" rx="1.5"/>
      <rect x="115" y="482" width="170" height="26" fill="none" stroke="url(#neonGrad_${title.replace(/\s+/g, '')})" stroke-width="1.5" rx="13"/>
      <text x="200" y="499" font-family="monospace" font-size="10" font-weight="bold" fill="#ffffff" text-anchor="middle" opacity="0.75" letter-spacing="0.05em">SPECIFICATIONS</text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
}

// ============================================================================
// B. DATA ARRAY
// ============================================================================
const PROJECTS_LIST = [
  {
    name: "Fast Car Travels",
    subtitle: "Cab & Travel Booking",
    url: "https://fastcartravels.in/",
    icon: "car",
    color: "#06b6d4",
    isOnline: true,
    desc: "A premium online travel booking and cab coordination web application customized for packages, rental schemes, and tourist itineraries.",
    features: ["Instant package custom compilation", "Direct driver coordination relay", "Custom fare estimation panels", "Fully responsive layout presets"]
  },
  {
    name: "Devi Sri Dry Fruits",
    subtitle: "E-Commerce Catalogue",
    url: "https://devisridryfruits.com/",
    icon: "cart",
    color: "#fbbf24",
    isOnline: true,
    desc: "A high-end digital storefront catalog designed for premium dry fruits. Integrates direct customer queries and responsive order compiling.",
    features: ["Product category grids", "Interactive cart state memory", "WhatsApp cart dispatch gateways", "SEO schema markup optimization"]
  },
  {
    name: "NRK Travels",
    subtitle: "Travel Agency System",
    url: "https://nrk-travels-lake.vercel.app/",
    icon: "globe",
    color: "#10b981",
    isOnline: true,
    desc: "Modern package coordination and tourism booking portal with dynamic contact gates. Currently in the final development launch phase.",
    features: ["Dynamic package cards", "Interactive route planning guides", "Direct query submissions", "High-performance asset compression"]
  },
  {
    name: "By Shree",
    subtitle: "Fashion E-Store",
    url: "https://byshree.com/",
    icon: "cart",
    color: "#ec4899",
    isOnline: true,
    desc: "A premium designer wardrobe and boutique e-commerce showcase featuring high-res media loads, category arrays, and custom sizing pages.",
    features: ["Visual collection slides", "Responsive design grids", "Order checklist compilations", "Optimized mobile checkout relays"]
  },
  {
    name: "Sri Vari Marriage Bureau",
    subtitle: "Matrimonial Bureau",
    url: "https://srivarimarriagebureau.com/",
    icon: "heart",
    color: "#f43f5e",
    isOnline: true,
    desc: "A bespoke matchmaking portal featuring advanced criteria grids, registration panels, and secure data storage schemas.",
    features: ["Comprehensive search filters", "Profile recommendation indexes", "User security gates", "Admin coordination consoles"]
  },
  {
    name: "Nissi Wesly",
    subtitle: "Professional Portfolio",
    url: "https://nissiwesly.com/",
    icon: "portfolio",
    color: "#8b5cf6",
    isOnline: true,
    desc: "A highly interactive professional portfolio site built to display academic accomplishments, publications, and professional chronicles.",
    features: ["Custom visual milestones", "Dynamic contact form triggers", "Optimized page load speed", "Clean typography schema"]
  },
  {
    name: "Vizag VIP Cabs",
    subtitle: "Premium Cab Hire",
    url: "https://www.vizagvipcabs.in/",
    icon: "car",
    color: "#06b6d4",
    isOnline: true,
    desc: "Luxury cab reservation coordinate deck customized for VIP airport pick-ups, corporate travel leases, and outstation trips.",
    features: ["VIP booking coordinate gates", "High-fidelity pricing structures", "Live call relay dispatchers", "Interactive fleet cards"]
  },
  {
    name: "Dilshaj Infotech",
    subtitle: "Corporate Tech Portal",
    url: "https://dilshajinfotech.tech/",
    icon: "globe",
    color: "#38bdf8",
    isOnline: true,
    desc: "A robust corporate technology portal highlighting software architectures, cloud consulting setups, and custom IT services.",
    features: ["Interactive roadmaps", "Services category menus", "Lead collection nodes", "Clean neon UI panels"]
  },
  {
    name: "Retail POS Software",
    subtitle: "Offline Billing System",
    icon: "terminal",
    color: "#a855f7",
    isOnline: false,
    desc: "An advanced offline desktop Point of Sale application built for retail shops. Features rapid thermal print support, barcode scans, and secure inventory databases.",
    features: ["Instant barcode matching", "Automatic thermal receipt print", "Inventory low stock alarms", "Secure local sales ledger database"]
  },
  {
    name: "Supermarket POS",
    subtitle: "Multi-Counter Billing",
    icon: "terminal",
    color: "#6366f1",
    isOnline: false,
    desc: "High-throughput offline billing system optimized for supermarket registers. Coordinates multi-cashier shifts, weighing scale relays, and barcode scanning grids.",
    features: ["Support for thousands of items", "Multi-cashier registers balance", "Integrated weighing scales reading", "Offline local network replication"]
  },
  {
    name: "Wholesale Billing",
    subtitle: "Wholesale & B2B GST",
    icon: "terminal",
    color: "#10b981",
    isOnline: false,
    desc: "Offline B2B wholesale accounting and invoicing software featuring automatic GST invoice calculations, client ledgers, and credit limits management.",
    features: ["Integrated tax/GST invoices", "Custom client credit limits", "Accounts receivable registers", "Excel database synchronization"]
  }
];

export default function ProjectsSection({ isArrived }) {
  if (!isArrived) return null;

  const [selectedProject, setSelectedProject] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [screenW, setScreenW] = useState(window.innerWidth);
  const [interactionsEnabled, setInteractionsEnabled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setInteractionsEnabled(true);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      setScreenW(window.innerWidth);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Responsive dome gallery settings — immersive on mobile
  const domefit = isMobile ? 0.78 : 0.75;
  const domeMinRadius = isMobile ? Math.max(160, Math.round(screenW * 0.7)) : 550;
  const domeMaxRadius = isMobile ? Math.round(screenW * 0.85) : 800;

  // Pre-generate images array with base64 svg representations
  const galleryImages = useMemo(() => {
    return PROJECTS_LIST.map(p => ({
      src: generateProjectThumbnail(p.name, p.subtitle, p.color, p.icon),
      alt: p.name
    }));
  }, []);

  const handleSelectTile = (item) => {
    const proj = PROJECTS_LIST.find(p => p.name === item.alt);
    if (proj) {
      setSelectedProject(proj);
    }
  };

  const handleRequestDemo = (name) => {
    const text = encodeURIComponent(`Hi Praghnesh, I visited your 3D portfolio and would love to get a demo of your offline billing software: "${name}"!`);
    window.open(`https://wa.me/918247818568?text=${text}`, '_blank');
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: 'easeOut' } 
    }
  };

  const subtitleVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { duration: 0.6, delay: 0.25, ease: 'easeOut' } 
    }
  };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >
      {/* HUD Header overlay */}
      <div
        style={{
          position: 'absolute',
          top: isMobile ? '60px' : '80px',
          zIndex: 15,
          textAlign: 'center',
          pointerEvents: 'none',
          padding: '0 16px',
          width: '100%',
          boxSizing: 'border-box'
        }}
      >
        <motion.h2
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          style={{
            fontSize: isMobile ? 'clamp(1.1rem, 5vw, 1.6rem)' : 'clamp(1.6rem, 3.5vw, 2.8rem)',
            fontWeight: 800,
            fontFamily: 'var(--font-heading)',
            marginBottom: '4px',
            color: '#f8fafc',
            textShadow: '0 0 15px rgba(6, 182, 212, 0.4)'
          }}
        >
          Project <span className="cyan-purple-gradient">Universe</span>
        </motion.h2>
        {!isMobile && (
          <motion.p
            variants={subtitleVariants}
            initial="hidden"
            animate="visible"
            style={{
              color: 'var(--text-secondary)',
              fontSize: 'clamp(0.8rem, 1.8vw, 0.95rem)',
              maxWidth: '500px',
              margin: '0 auto',
              lineHeight: 1.3
            }}
          >
            Drag the dome to spin the gallery. Tap any tile to view project specs.
          </motion.p>
        )}
        {isMobile && (
          <motion.p
            variants={subtitleVariants}
            initial="hidden"
            animate="visible"
            style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', lineHeight: 1.3, opacity: 0.8 }}
          >
            Drag to spin · Tap a tile to open
          </motion.p>
        )}
      </div>

      {/* Dome Gallery Core Wrapper */}
      <div
        style={{
          width: '100vw',
          height: '100vh',
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: 12,
          pointerEvents: interactionsEnabled ? 'auto' : 'none'
        }}
      >
        <DomeGallery
          images={galleryImages}
          fit={domefit}
          minRadius={domeMinRadius}
          maxRadius={domeMaxRadius}
          maxVerticalRotationDeg={0}
          segments={isMobile ? 28 : 34}
          dragDampening={2.2}
          grayscale={false}
          onSelect={handleSelectTile}
          openedImageWidth="0px"
          openedImageHeight="0px"
        />
      </div>

      {/* Mobile Section Navigation Arrows */}
      {isMobile && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          style={{
            position: 'absolute',
            bottom: '28px',
            left: 0,
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 20px',
            zIndex: 20,
            pointerEvents: 'none',
            boxSizing: 'border-box'
          }}
        >
          {/* Scroll Up → Skills */}
          <button
            onClick={() => {
              const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
              window.scrollTo({ top: maxScroll * 0.375, behavior: 'smooth' });
            }}
            style={{
              pointerEvents: 'auto',
              background: 'rgba(6, 182, 212, 0.15)',
              border: '1px solid rgba(6, 182, 212, 0.4)',
              borderRadius: '50px',
              color: '#06b6d4',
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '10px 16px',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
              letterSpacing: '0.05em',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            ← Skills
          </button>

          {/* Scroll dot indicator */}
          <div style={{ display: 'flex', gap: '6px', pointerEvents: 'none' }}>
            {['Profile','Skills','Projects','Contact'].map((s, i) => (
              <div key={s} style={{
                width: i === 2 ? '20px' : '7px',
                height: '7px',
                borderRadius: '4px',
                background: i === 2 ? '#06b6d4' : 'rgba(255,255,255,0.2)',
                transition: 'all 0.3s'
              }} />
            ))}
          </div>

          {/* Scroll Down → Contact */}
          <button
            onClick={() => {
              const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
              window.scrollTo({ top: maxScroll * 0.875, behavior: 'smooth' });
            }}
            style={{
              pointerEvents: 'auto',
              background: 'rgba(139, 92, 246, 0.15)',
              border: '1px solid rgba(139, 92, 246, 0.4)',
              borderRadius: '50px',
              color: '#a78bfa',
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '10px 16px',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
              letterSpacing: '0.05em',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            Contact →
          </button>
        </motion.div>
      )}

      {/* Glassmorphic Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(2, 2, 8, 0.65)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              zIndex: 50,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              boxSizing: 'border-box'
            }}
          >
            {/* Scrim click-close */}
            <div
              onClick={() => setSelectedProject(null)}
              style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                cursor: 'pointer'
              }}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              style={{
                position: 'relative',
                zIndex: 51,
                width: '100%',
                maxWidth: '600px',
                background: 'rgba(6, 6, 20, 0.92)',
                border: `1px solid ${selectedProject.color}40`,
                boxShadow: `0 0 35px ${selectedProject.color}25, inset 0 0 15px ${selectedProject.color}10`,
                borderRadius: '24px',
                padding: '30px',
                boxSizing: 'border-box',
                maxHeight: '90vh',
                overflowY: 'auto'
              }}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  color: '#94a3b8',
                  padding: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s',
                  zIndex: 100
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = '#ffffff';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = '#94a3b8';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                }}
              >
                <X size={18} />
              </button>

              {/* Title Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px', marginTop: '10px' }}>
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    background: `${selectedProject.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: `1.5px solid ${selectedProject.color}40`,
                    color: selectedProject.color
                  }}
                >
                  <Info size={24} />
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: '1.6rem',
                      fontWeight: 800,
                      color: '#f8fafc',
                      margin: 0,
                      letterSpacing: '-0.02em'
                    }}
                  >
                    {selectedProject.name}
                  </h3>
                  <span
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: selectedProject.color,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      marginTop: '4px',
                      display: 'block'
                    }}
                  >
                    {selectedProject.subtitle}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p
                style={{
                  color: '#94a3b8',
                  fontSize: '0.98rem',
                  lineHeight: 1.6,
                  marginBottom: '26px'
                }}
              >
                {selectedProject.desc}
              </p>

              {/* Features checklist */}
              <div style={{ marginBottom: '32px' }}>
                <h4
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    color: '#e2e8f0',
                    marginBottom: '12px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}
                >
                  Core System Specs
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px' }}>
                  {selectedProject.features.map((feat, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          background: 'rgba(16, 185, 129, 0.1)',
                          border: '1px solid rgba(16, 185, 129, 0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#10b981',
                          flexShrink: 0
                        }}
                      >
                        <Check size={10} strokeWidth={3} />
                      </div>
                      <span style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div style={{ display: 'flex', gap: '14px', marginTop: '10px' }}>
                {selectedProject.isOnline ? (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{
                      background: `linear-gradient(135deg, ${selectedProject.color} 0%, #8b5cf6 100%)`,
                      boxShadow: `0 4px 15px ${selectedProject.color}30`,
                      width: '100%',
                      padding: '14px',
                      borderRadius: '14px',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      fontWeight: 700,
                      color: '#ffffff',
                      fontSize: '0.95rem'
                    }}
                  >
                    Visit Live Site <ExternalLink size={16} />
                  </a>
                ) : (
                  <button
                    onClick={() => handleRequestDemo(selectedProject.name)}
                    className="btn-primary"
                    style={{
                      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)',
                      width: '100%',
                      padding: '14px',
                      borderRadius: '14px',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      fontWeight: 700,
                      color: '#ffffff',
                      fontSize: '0.95rem'
                    }}
                  >
                    Request Offline Demo <MessageSquare size={16} />
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
