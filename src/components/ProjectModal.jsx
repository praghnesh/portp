import { useEffect, useRef } from 'react';
import { X, ExternalLink, ShieldCheck, Cpu, Globe, Rocket } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null);

  // Close modal when pressing ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden'; // Lock background scroll
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset'; // Unlock scroll
    };
  }, [onClose]);

  if (!project) return null;

  // Custom features lists depending on project name to build deep content
  const getProjectDetails = (name) => {
    switch (name) {
      case 'NRK Travels':
        return {
          features: [
            "Seamless ticket booking interface with real-time seat tracking.",
            "Dynamic booking dashboard with CRUD management for operators.",
            "Instant WhatsApp notifications containing booking receipts & routes.",
            "Modular travel itinerary builder with pricing structures."
          ],
          challenges: "Designing a robust real-time synchronization model for concurrent ticket purchases and styling a clean responsive grid for mobile users.",
          database: "MongoDB with mongoose ORM schemas."
        };
      case 'Fast Car Travels':
        return {
          features: [
            "Instant cab booking locator engine with distance calculation.",
            "Fare estimation interface across Hatchback, Sedan, and SUV classes.",
            "One-click driver details dispatching system via SMS/WhatsApp.",
            "24/7 call assistance triggers and emergency locator integration."
          ],
          challenges: "Optimizing Google Maps distance matrix calculations to maintain quick response times and designing a clean dark-mode UI for night travel bookings.",
          database: "PostgreSQL with Knex queries."
        };
      case 'Devi Sri Dry Fruits':
        return {
          features: [
            "Premium visual dry fruits catalog with category separation.",
            "Responsive shopping cart with dynamic pricing and bulk discount calculation.",
            "Secure payment gateway integrations (UPI, Cards, Wallets).",
            "Order confirmation dashboard with automated email receipt dispatch."
          ],
          challenges: "Creating high-fidelity, high-definition visual thumbnails that load fast on mobile devices using modern image delivery format pipelines.",
          database: "Supabase PG database."
        };
      case 'Dilshaj Infotech':
        return {
          features: [
            "Sleek corporate service offerings catalog (Cloud, Cybersecurity, DevOps).",
            "Client testimonial slides with premium fading animations.",
            "Interactive consultation booking form with email alerts.",
            "SEO-optimized blogging engine for tech newsletters."
          ],
          challenges: "Fulfilling structural SEO best practices to ensure first-page indexing on search engines and building fully reusable content sections.",
          database: "MySQL."
        };
      case 'Sri Vari Marriage Bureau':
        return {
          features: [
            "Premium profile matching filters (location, profession, horoscope).",
            "Secure matrimonial photo uploads and verification queues.",
            "Shortlisting system for saving and comparing potential matches.",
            "Direct contact request triggers with profile visibility filters."
          ],
          challenges: "Building a user access control gate ensuring profile privacy, securing sensitive user data, and optimizing static page loads.",
          database: "Local JSON storage / PHP Admin Panel."
        };
      case 'Mehaboob Designs':
        return {
          features: [
            "Design portfolio layout showcasing tailoring, stitching, and fashion work.",
            "High-resolution interactive image carousel with touch gestures.",
            "WhatsApp design inquiry link with custom pre-filled messaging.",
            "Client contact forms and reviews integrations."
          ],
          challenges: "Maintaining high image fidelity while resizing media for lightning-fast page loading speeds.",
          database: "Firebase Firestore."
        };
      case 'Vizag VIP Cabs':
        return {
          features: [
            "VIP cab options featuring premium sedans and luxury cars.",
            "Hourly tour packages selector (Vizag to Araku, local sightseeing).",
            "Seamless WhatsApp CTA booking shortcuts for rapid confirmations.",
            "Transparent pricing grids with no hidden tolls calculation."
          ],
          challenges: "Designing simple, large-button navigation flows optimized for elderly travelers who book cabs online.",
          database: "Local Storage & WhatsApp Integrations."
        };
      case 'Nissi Wesly':
        return {
          features: [
            "Premium personal portfolio showcasing career achievements.",
            "Dynamic client project showcases with modern sorting categories.",
            "Social links integration and contact form triggers.",
            "GSAP-powered layout entries and transitions."
          ],
          challenges: "Balancing visually rich interactive micro-animations with high performance across all mobile viewports.",
          database: "Static schema."
        };
      default:
        return {
          features: [
            "Clean and semantic HTML5 structures with layout divisions.",
            "Fully responsive styling working across all viewport dimensions.",
            "Interactive buttons and user engagement points."
          ],
          challenges: "Ensuring cross-browser CSS support.",
          database: "Not applicable."
        };
    }
  };

  const details = getProjectDetails(project.name);

  const handleLaunchClick = () => {
    // Fire confetti from multiple angles for a premium effect!
    const duration = 2.5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    setTimeout(() => {
      window.open(project.url, '_blank', 'noopener,noreferrer');
    }, 800);
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(3, 3, 13, 0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px',
        animation: 'fadeIn 0.3s ease forwards',
      }}
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="glass"
        style={{
          width: '100%',
          maxWidth: '700px',
          maxHeight: '90vh',
          overflowY: 'auto',
          position: 'relative',
          padding: '36px',
          boxShadow: '0 25px 50px -12px rgba(6, 182, 212, 0.15), 0 0 30px rgba(139, 92, 246, 0.15)',
          animation: 'slideIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        }}
        onClick={(e) => e.stopPropagation()} // Stop click from closing when clicking inside modal
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          onTouchStart={(e) => {
            e.stopPropagation();
            onClose();
          }}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '50%',
            color: 'var(--text-primary)',
            padding: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease',
            zIndex: 100,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.15)';
            e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.3)';
            e.currentTarget.style.color = '#ef4444';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
            e.currentTarget.style.color = 'var(--text-primary)';
          }}
        >
          <X size={18} />
        </button>

        {/* Modal Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '8px' }}>
              <h2 style={{ fontSize: '1.75rem', color: '#f8fafc' }}>{project.name}</h2>
              {project.status && (
                <span
                  style={{
                    background: 'rgba(245, 158, 11, 0.15)',
                    border: '1px solid rgba(245, 158, 11, 0.4)',
                    color: '#fbbf24',
                    fontSize: '0.75rem',
                    padding: '3px 8px',
                    borderRadius: '12px',
                    fontWeight: 600,
                  }}
                >
                  🚧 {project.status}
                </span>
              )}
            </div>
            
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: '0.9rem',
                color: 'var(--color-secondary)',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontWeight: 500,
              }}
              onMouseEnter={(e) => (e.target.style.textDecoration = 'underline')}
              onMouseLeave={(e) => (e.target.style.textDecoration = 'none')}
            >
              <Globe size={14} /> {project.url.replace('https://', '').split('/')[0]} <ExternalLink size={12} />
            </a>
          </div>

          {/* Description Block */}
          <div style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', borderLeft: '3px solid var(--color-primary)' }}>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
              {project.description}
            </p>
          </div>

          {/* Key Features Section */}
          <div>
            <h3 style={{ fontSize: '1.1rem', color: '#f8fafc', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={18} style={{ color: 'var(--color-accent)' }} /> Key Implementation Highlights
            </h3>
            
            <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {details.features.map((feat, index) => (
                <li
                  key={index}
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                    position: 'relative',
                    paddingLeft: '20px',
                  }}
                >
                  <span style={{ position: 'absolute', left: 0, color: 'var(--color-secondary)' }}>•</span>
                  {feat}
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering Challenges */}
          <div>
            <h3 style={{ fontSize: '1.1rem', color: '#f8fafc', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Cpu size={18} style={{ color: 'var(--color-primary)' }} /> Developer Challenges & Details
            </h3>
            
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {details.challenges}
            </p>
          </div>

          {/* Infrastructure */}
          <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px' }}>
            <div>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>Target Database</span>
              <p style={{ fontSize: '0.9rem', color: '#f8fafc', fontWeight: 500, marginTop: '4px' }}>{details.database}</p>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>Distribution</span>
              <p style={{ fontSize: '0.9rem', color: '#f8fafc', fontWeight: 500, marginTop: '4px' }}>Production Live</p>
            </div>
          </div>

          {/* Footer CTAs */}
          <div
            style={{
              display: 'flex',
              gap: '12px',
              justifyContent: 'flex-end',
              marginTop: '10px',
            }}
          >
            <button
              onClick={onClose}
              onTouchStart={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="btn-secondary"
              style={{ padding: '12px 24px', borderRadius: '10px' }}
            >
              Close Details
            </button>
            
            <button
              onClick={handleLaunchClick}
              className="btn-primary"
              style={{
                padding: '12px 24px',
                borderRadius: '10px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              Launch Live App <Rocket size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Slide-in & Fade-in animations inline styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
