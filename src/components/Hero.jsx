import { ArrowRight, Sparkles, Code2, Globe2, HeartHandshake } from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        zIndex: 10,
        paddingTop: '120px',
        paddingBottom: '60px',
        textAlign: 'center',
      }}
    >
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px' }}>
        {/* Top Tagline Badges */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(139, 92, 246, 0.1)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            padding: '8px 16px',
            borderRadius: '30px',
            color: '#c084fc',
            fontSize: '0.9rem',
            fontWeight: 600,
            animation: 'float 4s ease-in-out infinite',
          }}
        >
          <Sparkles size={16} /> Full-Stack Developer & Designer
        </div>

        {/* Title */}
        <div style={{ maxWidth: '850px' }}>
          <h1
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              lineHeight: 1.1,
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              letterSpacing: '-0.03em',
              marginBottom: '20px',
            }}
          >
            Building Premium Platforms for the <span className="cyan-purple-gradient">Digital Universe</span>
          </h1>
          
          <p
            style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              maxWidth: '650px',
              margin: '0 auto',
            }}
          >
            Specialized in crafting modern web solutions, corporate technology hubs, cab services, and interactive custom platforms that elevate business potential.
          </p>
        </div>

        {/* Call to Actions */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px',
            justifyContent: 'center',
          }}
        >
          <button
            onClick={() => handleScrollTo('projects')}
            className="btn-primary"
            style={{ fontSize: '1rem', padding: '14px 28px' }}
          >
            Explore Universe <ArrowRight size={18} />
          </button>
          
          <button
            onClick={() => handleScrollTo('contact')}
            className="btn-secondary"
            style={{ fontSize: '1rem', padding: '14px 28px' }}
          >
            Get In Touch
          </button>
        </div>

        {/* Highlighting Capabilities */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px',
            width: '100%',
            maxWidth: '900px',
            marginTop: '40px',
          }}
        >
          {[
            {
              icon: <Code2 size={24} style={{ color: 'var(--color-secondary)' }} />,
              title: "Modern Tech Stacks",
              desc: "React, Node, Express, Vite, databases, API integrations, and cloud platforms."
            },
            {
              icon: <Globe2 size={24} style={{ color: 'var(--color-primary)' }} />,
              title: "Interactive Client Sites",
              desc: "From dry fruit businesses to marriage bureaus, cabs services, and booking engines."
            },
            {
              icon: <HeartHandshake size={24} style={{ color: 'var(--color-accent)' }} />,
              title: "Production Ready",
              desc: "Focused on clean code, responsive design, fast load times, and custom solutions."
            }
          ].map((stat, i) => (
            <div
              key={i}
              className="glass"
              style={{
                padding: '24px',
                textAlign: 'left',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                transition: 'all 0.3s ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.borderColor = 'rgba(6, 182, 212, 0.3)';
                e.currentTarget.style.boxShadow = '0 10px 20px rgba(6, 182, 212, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ marginBottom: '16px' }}>{stat.icon}</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: '#f8fafc' }}>
                {stat.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
