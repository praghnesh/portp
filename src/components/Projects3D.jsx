import { motion, AnimatePresence } from 'framer-motion';
import { Landmark, ArrowLeft, ExternalLink, Github, Search } from 'lucide-react';
import { useState } from 'react';

const CITIES_DATA = {
  booking: {
    name: "Booking System Tower",
    description: "Travel booking platforms and cab coordination engines.",
    color: "#06b6d4",
    projects: [
      { name: "NRK Travels", url: "https://nrk-travels-lake.vercel.app/", desc: "Travel booking platform with booking management and WhatsApp integration.", status: "Active" },
      { name: "Fast Car Travels", url: "https://fastcartravels.in/", desc: "Travel and cab booking platform.", status: "Active" },
      { name: "Vizag VIP Cabs", url: "https://www.vizagvipcabs.in/", desc: "Premium cab booking services database.", status: "Active" }
    ]
  },
  software: {
    name: "Software Tower",
    description: "Matrimonial engines and corporate enterprise services.",
    color: "#8b5cf6",
    projects: [
      { name: "Sri Vari Marriage Bureau", url: "https://srivarimarriagebureau.com/Project/Pages/index.html", desc: "Matrimonial matchmaking platform.", status: "Active" },
      { name: "Dilshaj Infotech", url: "https://dilshajinfotech.tech/", desc: "Corporate technology services website.", status: "Active" }
    ]
  },
  ecommerce: {
    name: "E-Commerce Project Tower",
    description: "Bespoke digital storefronts and dry fruit inventory nodes.",
    color: "#fbbf24",
    projects: [
      { name: "Devi Sri Dry Fruits", url: "https://devisridryfruits.com/", desc: "Dry fruits business website and catalogue.", status: "Active" }
    ]
  },
  portfolio: {
    name: "Portfolio Tower",
    description: "Showcases of business layout portfolios and portfolios.",
    color: "#ec4899",
    projects: [
      { name: "Mehaboob Designs", url: "https://mehaboobdesigns.com/index.html", desc: "Bespoke designer portfolio website.", status: "Active" },
      { name: "Nissi Wesly", url: "https://nissiwesly.com/", desc: "Professional portfolio website.", status: "Active" }
    ]
  },
  ai: {
    name: "AI Project Lab",
    description: "Intelligent agents, neural networks, and prompt coordination engines.",
    color: "#10b981",
    projects: [
      { name: "Aegis AI System", url: "#", desc: "Local database optimization and response compiler core.", status: "Internal Core" }
    ]
  }
};

export default function Projects3D({ activeDetail, setActiveDetail, onSelectProject }) {
  const currentCity = activeDetail && CITIES_DATA[activeDetail] ? CITIES_DATA[activeDetail] : null;
  const [searchQuery, setSearchQuery] = useState("");

  const handleCityClick = (cityId) => {
    setActiveDetail(cityId);
  };

  const handleBack = () => {
    setActiveDetail(null);
  };

  return (
    <section
      id="projects"
      style={{
        position: 'relative',
        zIndex: 10,
        padding: '20px 24px',
        maxWidth: '1000px',
        margin: '0 auto',
      }}
    >
      <div className="container">
        <AnimatePresence mode="wait">
          {/* Default City Landmark Selection Grid */}
          {!currentCity && (
            <motion.div
              key="cities-grid"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: '16px' }}>
                  Project <span className="cyan-purple-gradient">Universe</span>
                </h2>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1rem', lineHeight: 1.5 }}>
                  Orbiting the Projects Planet. Click on any city skyscraper sector to guide the spaceship into the district.
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '24px',
                }}
              >
                {Object.keys(CITIES_DATA).map((cityId) => {
                  const city = CITIES_DATA[cityId];
                  return (
                    <div
                      key={cityId}
                      onClick={() => handleCityClick(cityId)}
                      className="glass group project-city-card"
                      style={{
                        padding: '30px',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        cursor: 'pointer',
                        transition: 'all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = city.color;
                        e.currentTarget.style.boxShadow = `0 15px 30px ${city.color}15`;
                        e.currentTarget.style.transform = 'translateY(-6px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                        e.currentTarget.style.boxShadow = 'none';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          top: '10px',
                          right: '10px',
                          background: `${city.color}15`,
                          color: city.color,
                          padding: '8px',
                          borderRadius: '50%',
                        }}
                      >
                        <Landmark size={20} />
                      </div>

                      <h3 style={{ fontSize: '1.4rem', color: '#f8fafc', marginBottom: '12px', marginTop: '16px' }}>{city.name}</h3>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5, marginBottom: '20px' }}>{city.description}</p>
                      
                      <span style={{ fontSize: '0.8rem', color: city.color, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        Fly into City District →
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* District Inside Closeups */}
          {currentCity && (
            <motion.div
              key="district-details"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="glass"
              style={{
                padding: '36px',
                border: `1px solid ${currentCity.color}40`,
                background: 'rgba(3, 3, 13, 0.95)',
                boxShadow: `0 20px 40px ${currentCity.color}10`,
                borderRadius: '16px',
              }}
            >
              <button 
                onClick={handleBack} 
                className="btn-secondary" 
                style={{ marginBottom: '24px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <ArrowLeft size={16} /> Return to Project Orbit
              </button>

              <div style={{ marginBottom: '30px' }}>
                <h3 style={{ fontSize: '2rem', color: '#f8fafc', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: currentCity.color }}><Landmark size={30} /></span>
                  {currentCity.name} District
                </h3>
                <p style={{ color: 'var(--text-secondary)' }}>{currentCity.description}</p>
              </div>

              {/* Skyscrapers Open: Display projects */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
                {currentCity.projects.map((proj) => (
                  <div 
                    key={proj.name}
                    style={{
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      padding: '24px',
                      borderRadius: '12px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '16px'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <h4 style={{ fontSize: '1.25rem', color: '#f8fafc' }}>{proj.name}</h4>
                        <span style={{ fontSize: '0.75rem', background: `${currentCity.color}15`, color: currentCity.color, padding: '4px 8px', borderRadius: '6px', fontWeight: 600 }}>
                          {proj.status}
                        </span>
                      </div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                        {proj.desc}
                      </p>
                    </div>

                    {/* Screenshots Placeholder Mock & Links */}
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                      <a 
                        href={proj.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="btn-primary" 
                        style={{
                          background: `linear-gradient(135deg, ${currentCity.color} 0%, rgba(3, 3, 13, 0.8) 100%)`,
                          boxShadow: `0 4px 15px ${currentCity.color}30`,
                          fontSize: '0.85rem',
                          padding: '8px 16px',
                        }}
                      >
                        Launch Live App <ExternalLink size={14} />
                      </a>
                      
                      <a 
                        href="#" 
                        onClick={(e) => { e.preventDefault(); alert("Redirecting to source repository..."); }}
                        className="btn-secondary"
                        style={{
                          fontSize: '0.85rem',
                          padding: '8px 16px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                      >
                        Code Repo <Github size={14} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
