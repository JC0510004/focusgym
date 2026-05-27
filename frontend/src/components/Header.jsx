import { useState, useEffect } from 'react';

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#rutinas', label: 'Rutinas' },
  { href: '#ia-coach', label: 'AI Coach' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="header-inner container">
        <a href="#inicio" className="logo">
          <div className="logo-icon">
            <svg width="28" height="28" viewBox="0 0 100 100" fill="none">
              <rect width="100" height="100" rx="20" fill="url(#logoGrad)" />
              <text x="50" y="68" fontFamily="Arial" fontWeight="bold" fontSize="50" fill="white" textAnchor="middle">F</text>
            </svg>
          </div>
          <span className="logo-text">Focus<span className="logo-highlight">Gym</span></span>
        </a>

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          className={`hamburger ${menuOpen ? 'hamburger-active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
        >
          <span /><span /><span />
        </button>
      </div>

      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 16px 0;
          transition: var(--transition);
        }

        .header-scrolled {
          background: rgba(10, 14, 26, 0.85);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
          padding: 10px 0;
        }

        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }

        .logo-icon {
          display: flex;
          align-items: center;
        }

        .logo-text {
          font-size: 1.4rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.03em;
        }

        .logo-highlight {
          background: linear-gradient(135deg, var(--secondary), var(--primary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nav {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .nav-link {
          color: var(--text-secondary);
          font-size: 0.9rem;
          font-weight: 500;
          transition: var(--transition);
          text-decoration: none;
          position: relative;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--secondary), var(--primary));
          transition: var(--transition);
        }

        .nav-link:hover {
          color: var(--text-primary);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
        }

        .hamburger span {
          display: block;
          width: 24px;
          height: 2px;
          background: var(--text-primary);
          border-radius: 2px;
          transition: var(--transition);
        }

        .hamburger-active span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }

        .hamburger-active span:nth-child(2) {
          opacity: 0;
        }

        .hamburger-active span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }

        @media (max-width: 768px) {
          .nav {
            position: fixed;
            top: 0;
            right: -100%;
            width: 280px;
            height: 100vh;
            background: var(--bg-card);
            flex-direction: column;
            padding: 80px 32px 32px;
            gap: 24px;
            transition: var(--transition);
            border-left: 1px solid var(--border);
            align-items: flex-start;
          }

          .nav-open {
            right: 0;
          }

          .hamburger {
            display: flex;
            z-index: 101;
          }
        }
      `}</style>
    </header>
  );
}
