import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, MessageSquare, ArrowUpRight } from 'lucide-react';
import Lanyard from './Lanyard/Lanyard';

// ============================================================================
// A. PROCEDURAL BADGE TEXTURES
// ============================================================================
const generateLanyardFront = () => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#08071a" />
          <stop offset="100%" stop-color="#120e2e" />
        </linearGradient>
        <linearGradient id="neon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ec4899" />
          <stop offset="100%" stop-color="#8b5cf6" />
        </linearGradient>
        <filter id="neonGlow">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      
      <!-- Card frame -->
      <rect width="100%" height="100%" fill="url(#bg)" rx="30" />
      <rect x="10" y="10" width="380" height="580" fill="none" stroke="url(#neon)" stroke-width="2.5" rx="20" opacity="0.6"/>
      <rect x="18" y="18" width="364" height="564" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="10,6" rx="14" opacity="0.25"/>

      <!-- Header -->
      <rect x="30" y="35" width="340" height="40" fill="rgba(236, 72, 153, 0.08)" rx="8" />
      <text x="200" y="60" font-family="monospace" font-size="15" font-weight="900" fill="#ec4899" text-anchor="middle" letter-spacing="0.22em">SYSTEM ACCESS BADGE</text>
      
      <!-- Avatar frame -->
      <circle cx="200" cy="210" r="70" fill="none" stroke="url(#neon)" stroke-width="3" filter="url(#neonGlow)"/>
      <circle cx="200" cy="210" r="64" fill="#0c0720" />
      
      <!-- Vector Astronaut Face inside avatar frame -->
      <g transform="translate(160, 170) scale(0.8)">
        <circle cx="50" cy="50" r="45" fill="none" stroke="#8b5cf6" stroke-width="5"/>
        <path d="M15,50 A35,35 0 0,1 85,50" fill="#06b6d4" opacity="0.85"/>
        <ellipse cx="50" cy="40" rx="20" ry="12" fill="#090d16" stroke="#ffffff" stroke-width="2.5"/>
        <path d="M38,38 Q50,48 62,38" fill="none" stroke="#22d3ee" stroke-width="2" opacity="0.7"/>
      </g>
      
      <!-- User profile details -->
      <text x="200" y="340" font-family="system-ui, sans-serif" font-size="24" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="-0.01em">PRAGHNESH</text>
      <text x="200" y="375" font-family="monospace" font-size="13" font-weight="800" fill="#8b5cf6" text-anchor="middle" letter-spacing="0.12em">FULLSTACK AI DEVELOPER</text>
      
      <!-- Security fields -->
      <rect x="50" y="420" width="300" height="70" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)" stroke-width="1.5" rx="10" />
      
      <text x="70" y="445" font-family="monospace" font-size="9" fill="#94a3b8">SECURITY CODE:</text>
      <text x="70" y="465" font-family="monospace" font-size="12" font-weight="bold" fill="#f8fafc">OP-8247-91</text>
      
      <text x="230" y="445" font-family="monospace" font-size="9" fill="#94a3b8">CLEARANCE:</text>
      <text x="230" y="465" font-family="monospace" font-size="12" font-weight="bold" fill="#ec4899">LEVEL 5 DIRECT</text>

      <!-- Barcode simulation -->
      <g transform="translate(85, 520)" opacity="0.65">
        <rect x="0" width="4" height="35" fill="#ffffff"/>
        <rect x="8" width="8" height="35" fill="#ffffff"/>
        <rect x="20" width="2" height="35" fill="#ffffff"/>
        <rect x="26" width="6" height="35" fill="#ffffff"/>
        <rect x="36" width="12" height="35" fill="#ffffff"/>
        <rect x="52" width="2" height="35" fill="#ffffff"/>
        <rect x="58" width="8" height="35" fill="#ffffff"/>
        <rect x="70" width="4" height="35" fill="#ffffff"/>
        <rect x="78" width="10" height="35" fill="#ffffff"/>
        <rect x="92" width="2" height="35" fill="#ffffff"/>
        <rect x="98" width="6" height="35" fill="#ffffff"/>
        <rect x="108" width="12" height="35" fill="#ffffff"/>
        <rect x="124" width="2" height="35" fill="#ffffff"/>
        <rect x="130" width="8" height="35" fill="#ffffff"/>
        <rect x="142" width="4" height="35" fill="#ffffff"/>
        <rect x="150" width="10" height="35" fill="#ffffff"/>
        <rect x="164" width="2" height="35" fill="#ffffff"/>
        <rect x="170" width="6" height="35" fill="#ffffff"/>
        <rect x="180" width="12" height="35" fill="#ffffff"/>
        <rect x="196" width="2" height="35" fill="#ffffff"/>
        <rect x="202" width="8" height="35" fill="#ffffff"/>
        <rect x="214" width="4" height="35" fill="#ffffff"/>
        <rect x="222" width="10" height="35" fill="#ffffff"/>
      </g>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
};

const generateLanyardBack = () => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600">
      <defs>
        <linearGradient id="bgBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#090515" />
          <stop offset="100%" stop-color="#1c0a25" />
        </linearGradient>
        <linearGradient id="magenta" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f43f5e" />
          <stop offset="100%" stop-color="#ec4899" />
        </linearGradient>
      </defs>
      
      <rect width="100%" height="100%" fill="url(#bgBack)" rx="30" />
      <rect x="10" y="10" width="380" height="580" fill="none" stroke="url(#magenta)" stroke-width="2.5" rx="20" opacity="0.6"/>
      
      <!-- Logo grid -->
      <circle cx="200" cy="120" r="45" fill="none" stroke="#ec4899" stroke-width="3" opacity="0.8"/>
      <path d="M185 105 L215 105 L200 135 Z" fill="none" stroke="#ffffff" stroke-width="4" />
      
      <text x="200" y="200" font-family="system-ui, sans-serif" font-size="20" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="0.05em">SCAN TO CHAT</text>
      
      <!-- Simulated QR Code representing WhatsApp direct call -->
      <g transform="translate(110, 230)" opacity="0.95">
        <rect width="180" height="180" fill="#ffffff" rx="12"/>
        
        <!-- Outer boundaries -->
        <rect x="15" y="15" width="45" height="45" fill="#090515"/>
        <rect x="25" y="25" width="25" height="25" fill="#ffffff"/>
        <rect x="30" y="30" width="15" height="15" fill="#090515"/>
        
        <rect x="120" y="15" width="45" height="45" fill="#090515"/>
        <rect x="130" y="25" width="25" height="25" fill="#ffffff"/>
        <rect x="135" y="30" width="15" height="15" fill="#090515"/>
        
        <rect x="15" y="120" width="45" height="45" fill="#090515"/>
        <rect x="25" y="130" width="25" height="25" fill="#ffffff"/>
        <rect x="30" y="135" width="15" height="15" fill="#090515"/>
        
        <!-- Random pixels simulation -->
        <rect x="75" y="15" width="15" height="15" fill="#090515"/>
        <rect x="75" y="45" width="30" height="15" fill="#090515"/>
        <rect x="15" y="75" width="15" height="30" fill="#090515"/>
        <rect x="45" y="90" width="45" height="15" fill="#090515"/>
        <rect x="105" y="75" width="15" height="15" fill="#090515"/>
        <rect x="135" y="75" width="30" height="15" fill="#090515"/>
        
        <rect x="75" y="105" width="15" height="45" fill="#090515"/>
        <rect x="105" y="120" width="45" height="15" fill="#090515"/>
        <rect x="120" y="135" width="15" height="30" fill="#090515"/>
        <rect x="150" y="105" width="15" height="15" fill="#090515"/>
        
        <rect x="90" y="90" width="15" height="15" fill="#090515"/>
        <rect x="15" y="150" width="15" height="15" fill="#090515"/>
        <rect x="45" y="135" width="15" height="15" fill="#090515"/>
      </g>
      
      <!-- Footer details -->
      <text x="200" y="460" font-family="monospace" font-size="11" fill="#ec4899" text-anchor="middle" letter-spacing="0.05em">PRAGHNESH8764@GMAIL.COM</text>
      <text x="200" y="485" font-family="monospace" font-size="11" fill="#94a3b8" text-anchor="middle">+91 8247818568</text>
      
      <rect x="110" y="520" width="180" height="30" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1" rx="6"/>
      <text x="200" y="538" font-family="monospace" font-size="9" fill="#ffffff" text-anchor="middle" opacity="0.6">UPLINK FREQUENCY ENCRYPTED</text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
};


export default function ContactSection({ isArrived }) {
  if (!isArrived) return null;

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isMobile, setIsMobile] = useState(false);
  const [interactionsEnabled, setInteractionsEnabled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setInteractionsEnabled(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const email = "Praghnesh8764@gmail.com";
  const phone = "+91 8247818568";
  
  // WhatsApp Link generator with custom template message
  const whatsappMsg = encodeURIComponent("Hi Praghnesh, I visited your 3D portfolio and would love to discuss a project with you!");
  const whatsappUrl = `https://wa.me/918247818568?text=${whatsappMsg}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    const structuredText = `Hi Praghnesh,\n\nI am ${formData.name} (${formData.email}). I reached out via your cyber portfolio.\n\nMessage:\n${formData.message}`;
    const whatsappLink = `https://wa.me/918247818568?text=${encodeURIComponent(structuredText)}`;
    
    window.open(whatsappLink, '_blank');
  };

  // Pre-generate textures
  const cardFront = useMemo(() => generateLanyardFront(), []);
  const cardBack = useMemo(() => generateLanyardBack(), []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.15
      }
    }
  };

  const lanyardVariants = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.7, ease: 'easeOut' }
    }
  };

  const formVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  return (
    <section
      id="contact"
      style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 12,
        padding: isMobile ? '60px 12px 32px' : '80px 24px',
        boxSizing: 'border-box'
      }}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container"
        style={{
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: isMobile ? '24px' : '40px',
          alignItems: 'center',
          pointerEvents: interactionsEnabled ? 'auto' : 'none'
        }}
      >
        {/* Left Side: 3D Lanyard dangling ID badge */}
        <motion.div
          variants={lanyardVariants}
          className="lanyard-container"
          style={{
            height: isMobile ? 'min(440px, 55vh)' : 'min(550px, 70vh)',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.05) 0%, rgba(3, 3, 13, 0.8) 100%)',
            overflow: 'hidden'
          }}
        >
          {/* Info pill overlay on Lanyard canvas */}
          <div
            style={{
              position: 'absolute',
              top: isMobile ? '10px' : '20px',
              zIndex: 10,
              background: 'rgba(3, 3, 13, 0.75)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              padding: isMobile ? '4px 10px' : '6px 14px',
              borderRadius: '20px',
              fontSize: isMobile ? '0.65rem' : '0.78rem',
              color: '#f43f5e',
              fontFamily: 'monospace',
              pointerEvents: 'none',
              fontWeight: 700,
              boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
              letterSpacing: '0.05em'
            }}
          >
            DRAG BADGE TO VERIFY PHYSICS
          </div>

          <Lanyard
            position={[0, 0.2, 13.5]}
            fov={isMobile ? 18 : 22}
            gravity={[0, -38, 0]}
            frontImage={cardFront}
            backImage={cardBack}
            imageFit="cover"
            lanyardWidth={0.8}
          />
        </motion.div>

        {/* Right Side: Contact Details & Form */}
        <motion.div
          variants={formVariants}
          className="glass"
          style={{
            padding: isMobile ? '24px 20px' : '36px',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            background: 'rgba(3, 3, 13, 0.85)',
            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.35)',
            display: 'flex',
            flexDirection: 'column',
            gap: isMobile ? '16px' : '24px'
          }}
        >
          <div>
            <h2
              style={{
                fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                fontWeight: 800,
                fontFamily: 'var(--font-heading)',
                marginBottom: '8px',
                color: '#f8fafc'
              }}
            >
              Start a <span className="cyan-purple-gradient">Conversation</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.4 }}>
              Submit your transmission inputs to coordinate custom e-commerce web systems, cab reservation dashboards, or POS billing softwares.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '14px' }} className="contact-form-row">
              <input
                type="text"
                required
                placeholder="Call Sign / Name"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                style={inputStyle}
                onFocus={e => {
                  e.target.style.borderColor = '#ec4899';
                  e.target.style.boxShadow = '0 0 10px rgba(236,72,153,0.15)';
                }}
                onBlur={e => {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <input
                type="email"
                required
                placeholder="Return Index / Email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                style={inputStyle}
                onFocus={e => {
                  e.target.style.borderColor = '#8b5cf6';
                  e.target.style.boxShadow = '0 0 10px rgba(139,92,246,0.15)';
                }}
                onBlur={e => {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            <textarea
              required
              rows={4}
              placeholder="Your transmission parameters..."
              value={formData.message}
              onChange={e => setFormData({ ...formData, message: e.target.value })}
              style={{
                ...inputStyle,
                resize: 'none',
                fontFamily: 'inherit'
              }}
              onFocus={e => {
                e.target.style.borderColor = '#06b6d4';
                e.target.style.boxShadow = '0 0 10px rgba(6,182,212,0.15)';
              }}
              onBlur={e => {
                e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                e.target.style.boxShadow = 'none';
              }}
            />

            <button
              type="submit"
              className="btn-primary"
              style={{
                background: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
                boxShadow: '0 4px 15px rgba(236, 72, 153, 0.3)',
                padding: '14px',
                fontSize: '0.95rem',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontWeight: 700,
                color: '#ffffff',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 8px 22px rgba(236, 72, 153, 0.55)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = '0 4px 15px rgba(236, 72, 153, 0.3)'}
            >
              Transmit via WhatsApp <Send size={16} />
            </button>
          </form>

          {/* Quick Frequencies Row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              borderTop: '1px solid rgba(255, 255, 255, 0.05)',
              paddingTop: '20px',
              marginTop: '10px'
            }}
          >
            <a
              href={`tel:${phone.replace(/\s+/g, '')}`}
              style={iconLinkStyle}
              onMouseEnter={e => {
                e.currentTarget.style.color = '#06b6d4';
                e.currentTarget.style.borderColor = 'rgba(6, 182, 212, 0.3)';
                e.currentTarget.style.background = 'rgba(6, 182, 212, 0.08)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = '#94a3b8';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
              }}
            >
              <Phone size={16} /> Call Direct <ArrowUpRight size={12} style={{ opacity: 0.6 }} />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={iconLinkStyle}
              onMouseEnter={e => {
                e.currentTarget.style.color = '#10b981';
                e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.3)';
                e.currentTarget.style.background = 'rgba(16, 185, 129, 0.08)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = '#94a3b8';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
              }}
            >
              <MessageSquare size={16} /> WhatsApp Live <ArrowUpRight size={12} style={{ opacity: 0.6 }} />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}


// Styling Constants
const inputStyle = {
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '12px',
  padding: '14px 18px',
  color: '#f8fafc',
  fontSize: '0.92rem',
  fontFamily: 'monospace',
  outline: 'none',
  width: '100%',
  boxSizing: 'border-box',
  transition: 'all 0.25s'
};

const iconLinkStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '10px 16px',
  borderRadius: '12px',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  background: 'rgba(255, 255, 255, 0.02)',
  color: '#94a3b8',
  textDecoration: 'none',
  fontSize: '0.85rem',
  fontWeight: 600,
  transition: 'all 0.2s'
};
