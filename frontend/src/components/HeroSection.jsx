export default function HeroSection() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-bg" />
      <div className="hero-content container">
        <div className="hero-text animate-in">
          <span className="hero-badge">🚀 Inteligencia Artificial + Fitness</span>
          <h1 className="hero-title">
            Transforma tu cuerpo<br />
            con <span className="gradient-text">AI Coach</span>
          </h1>
          <p className="hero-description">
            FocusGym AI es la primera plataforma que combina rutinas de ejercicio
            personalizadas con inteligencia artificial. Registra tus entrenamientos,
            recibe recomendaciones inteligentes y alcanza tus metas más rápido.
          </p>
          <div className="hero-actions">
            <a href="#rutinas" className="btn btn-primary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Crear Rutina
            </a>
            <a href="#ia-coach" className="btn btn-secondary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />
                <path d="M12 6v6l4 2" />
              </svg>
              Probar AI Coach
            </a>
          </div>
        </div>

        <div className="hero-visual animate-in animate-in-delay-2">
          <div className="hero-card-glow" />
          <div className="hero-stats-card">
            <div className="stat-item">
              <span className="stat-value gradient-text">IA</span>
              <span className="stat-label">Powered</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-value gradient-text">100%</span>
              <span className="stat-label">Personalizado</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-value gradient-text">24/7</span>
              <span className="stat-label">Disponible</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-wave">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L60 50C120 40 240 20 360 25C480 30 600 60 720 65C840 70 960 50 1080 40C1200 30 1320 30 1380 30L1440 30V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V60Z" fill="#0a0e1a" />
        </svg>
      </div>

      <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
          padding-top: 80px;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse at 20% 50%, rgba(5, 117, 230, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 20%, rgba(0, 242, 96, 0.05) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 80%, rgba(5, 117, 230, 0.05) 0%, transparent 50%);
          pointer-events: none;
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          position: relative;
          z-index: 1;
          width: 100%;
        }

        .hero-text {
          opacity: 0;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          background: rgba(5, 117, 230, 0.1);
          border: 1px solid rgba(5, 117, 230, 0.2);
          border-radius: 100px;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--secondary);
          margin-bottom: 24px;
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.03em;
          margin-bottom: 20px;
        }

        .gradient-text {
          background: linear-gradient(135deg, var(--secondary), var(--primary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-description {
          font-size: 1.1rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 32px;
          max-width: 540px;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
          opacity: 0;
        }

        .hero-card-glow {
          position: absolute;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(0, 242, 96, 0.15), transparent 70%);
          filter: blur(40px);
        }

        .hero-stats-card {
          position: relative;
          display: flex;
          align-items: center;
          gap: 24px;
          padding: 40px;
          background: rgba(17, 24, 39, 0.8);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }

        .stat-value {
          font-size: 2rem;
          font-weight: 800;
        }

        .stat-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .stat-divider {
          width: 1px;
          height: 50px;
          background: var(--border);
        }

        .hero-wave {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          line-height: 0;
        }

        @media (max-width: 968px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 40px;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-description {
            margin: 0 auto 32px;
          }

          .hero-actions {
            justify-content: center;
          }

          .hero-visual {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }
        }
      `}</style>
    </section>
  );
}
