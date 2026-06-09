import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Send, CheckCircle, Mail, Phone } from 'lucide-react';
import { gsap } from 'gsap';
import confetti from 'canvas-confetti';

export default function ContactPortal({ rocketLaunched, setRocketLaunched }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [stage, setStage] = useState('idle'); // idle -> disintegrating -> launching -> success
  const flashRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Begin cinematic submission sequence
    setStage('disintegrating');

    // Stage 1: Form disintegrates/dissolves (duration 1s)
    setTimeout(() => {
      setStage('launching');
      setRocketLaunched(true); // Trigger 3D rocket engine ignition & launch in SpaceCanvas
      
      // Stage 2: Screen Flash on Orbit Exit
      setTimeout(() => {
        if (flashRef.current) {
          gsap.fromTo(flashRef.current,
            { opacity: 0 },
            { 
              opacity: 1, 
              duration: 0.1, 
              yoyo: true, 
              repeat: 1,
              onComplete: () => {
                setStage('success');
                // Celebrate with confetti!
                confetti({
                  particleCount: 150,
                  spread: 80,
                  origin: { y: 0.6 }
                });
              }
            }
          );
        } else {
          setStage('success');
        }
      }, 1500);
    }, 1000);
  };

  const handleReset = () => {
    setStage('idle');
    setFormData({ name: '', email: '', message: '' });
    setRocketLaunched(false); // Reset the 3D rocket back to its launchpad
  };

  return (
    <section
      id="contact"
      style={{
        position: 'relative',
        zIndex: 10,
        padding: '20px 24px',
        maxWidth: '900px',
        margin: '0 auto',
        overflow: 'hidden',
      }}
    >
      {/* Lightning Flash Overlay on orbit exit */}
      <div
        ref={flashRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(255, 255, 255, 0.95)',
          zIndex: 9999,
          pointerEvents: 'none',
          opacity: 0,
        }}
      />

      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              marginBottom: '16px',
            }}
          >
            Contact <span className="cyan-purple-gradient">Portal</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1rem', lineHeight: 1.5 }}>
            Submit your transmission parameters to ignite the rocket engines and send the message into orbit.
          </p>
        </div>

        {/* Double-Panel Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '30px',
            alignItems: 'stretch',
          }}
          className="contact-double-grid"
        >
          {/* Left Panel: Direct Links */}
          <div
            className="glass"
            style={{
              padding: '36px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              minHeight: '320px',
              background: 'rgba(3, 3, 13, 0.9)'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', color: '#f8fafc', marginBottom: '8px' }}>
                  Direct Frequencies
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Reach out immediately using standard direct communication relays.
                </p>
              </div>

              {/* Direct links */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <a
                  href="mailto:Praghnesh8764@gmail.com"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#06b6d4'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                >
                  <span style={{ padding: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                    <Mail size={16} />
                  </span>
                  Praghnesh8764@gmail.com
                </a>

                <a
                  href="tel:+918247818568"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#8b5cf6'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                >
                  <span style={{ padding: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                    <Phone size={16} />
                  </span>
                  +91 8247818568
                </a>
              </div>
            </div>

            {/* WhatsApp CTA Link */}
            <div>
              <a
                href="https://wa.me/918247818568?text=Hi%20Praghnesh,%20I'd%20like%20to%20collaborate!"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  boxShadow: '0 4px 15px rgba(16, 185, 129, 0.2)',
                  fontSize: '0.9rem',
                  padding: '10px 20px',
                }}
              >
                Fast WhatsApp Chat <Send size={14} />
              </a>
            </div>
          </div>

          {/* Right Panel: The Interactive Submit Form */}
          <div
            className="glass"
            style={{
              padding: '36px',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              minHeight: '320px',
              background: 'rgba(3, 3, 13, 0.9)'
            }}
          >
            <AnimatePresence mode="wait">
              {stage === 'idle' && (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  exit={{ opacity: 0, scale: 0.9, y: -20, transition: { duration: 0.5 } }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}
                >
                  <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', marginBottom: '4px' }}>Transmit Message</h3>
                  
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Call Sign / Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={inputStyle}
                      className="contact-input"
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Your Return Frequency / Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={inputStyle}
                      className="contact-input"
                    />
                  </div>

                  <div>
                    <textarea
                      required
                      rows="3"
                      placeholder="Transmission payload / project specs..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      style={inputStyle}
                      className="contact-input"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{
                      justifyContent: 'center',
                      borderRadius: '8px',
                      padding: '12px',
                    }}
                  >
                    Ignite Launch Sequence <Send size={16} />
                  </button>
                </motion.form>
              )}

              {stage === 'disintegrating' && (
                <motion.div
                  key="disintegrate"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ textAlign: 'center', color: '#06b6d4' }}
                >
                  <p style={{ fontSize: '1.1rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                    Compiling Data Packets...
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '16px' }}>
                    <span className="particle-dot pulse-1" />
                    <span className="particle-dot pulse-2" />
                    <span className="particle-dot pulse-3" />
                  </div>
                </motion.div>
              )}

              {stage === 'launching' && (
                <motion.div
                  key="launching-rocket"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ textAlign: 'center', color: '#10b981' }}
                >
                  <p style={{ fontSize: '1.1rem', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '20px' }}>
                    Engines Ignited! Sending Payload...
                  </p>
                  <div
                    style={{
                      display: 'inline-flex',
                      padding: '24px',
                      background: 'rgba(16, 185, 129, 0.1)',
                      borderRadius: '50%',
                      border: '2px dashed #10b981',
                      animation: 'spinSlow 6s linear infinite',
                    }}
                  >
                    <Rocket size={40} style={{ transform: 'rotate(-45deg)', color: '#10b981' }} />
                  </div>
                </motion.div>
              )}

              {stage === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}
                >
                  <div
                    style={{
                      background: 'rgba(16, 185, 129, 0.1)',
                      color: '#10b981',
                      padding: '16px',
                      borderRadius: '50%',
                    }}
                  >
                    <CheckCircle size={40} />
                  </div>

                  <div>
                    <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '8px' }}>
                      Transmission Sent!
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                      Rocket has exited orbit. Payload compiled successfully.
                    </p>
                  </div>

                  <button
                    onClick={handleReset}
                    className="btn-secondary"
                    style={{ borderRadius: '8px', padding: '8px 16px', fontSize: '0.85rem' }}
                  >
                    Transmit New Call Sign
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .contact-double-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        .contact-input:focus {
          border-color: var(--color-secondary) !important;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.2);
          background: rgba(3, 3, 13, 0.7) !important;
        }
        
        .particle-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #06b6d4;
        }
        .pulse-1 { animation: pulse 0.6s ease-in-out infinite alternate; }
        .pulse-2 { animation: pulse 0.6s ease-in-out infinite 0.2s alternate; }
        .pulse-3 { animation: pulse 0.6s ease-in-out infinite 0.4s alternate; }
        
        @keyframes pulse {
          from { transform: scale(0.6); opacity: 0.3; }
          to { transform: scale(1.4); opacity: 1; }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}

const inputStyle = {
  width: '100%',
  background: 'rgba(3, 3, 13, 0.4)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  borderRadius: '8px',
  padding: '12px 14px',
  color: '#f8fafc',
  fontSize: '0.9rem',
  outline: 'none',
  transition: 'all 0.3s ease',
  fontFamily: 'var(--font-body)',
};
