export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-logo">
              Focus<span className="logo-highlight">Gym</span>
            </span>
            <p className="footer-desc">
              Transforma tu cuerpo y mente con la ayuda de la inteligencia artificial.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <h4>Plataforma</h4>
              <a href="#inicio">Inicio</a>
              <a href="#rutinas">Rutinas</a>
              <a href="#ia-coach">AI Coach</a>
            </div>
            <div className="footer-col">
              <h4>Tecnología</h4>
              <span>React + Vite</span>
              <span>Supabase</span>
              <span>Gemini AI</span>
              <span>Vercel</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} FocusGym AI. Todos los derechos reservados.</p>
          <p className="footer-made">Hecho con 💪 para tu bienestar</p>
        </div>
      </div>

      <style>{`
        .footer {
          margin-top: auto;
          border-top: 1px solid var(--border);
          padding: 60px 0 32px;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 60px;
          margin-bottom: 40px;
        }

        .footer-logo {
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .footer-desc {
          color: var(--text-muted);
          font-size: 0.9rem;
          margin-top: 12px;
          max-width: 320px;
          line-height: 1.6;
        }

        .footer-links {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }

        .footer-col h4 {
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          margin-bottom: 16px;
        }

        .footer-col a,
        .footer-col span {
          display: block;
          color: var(--text-muted);
          font-size: 0.9rem;
          margin-bottom: 10px;
          transition: var(--transition);
        }

        .footer-col a:hover {
          color: var(--primary);
        }

        .footer-bottom {
          border-top: 1px solid var(--border);
          padding-top: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .footer-made {
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .footer-links {
            gap: 24px;
          }

          .footer-bottom {
            flex-direction: column;
            gap: 8px;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
