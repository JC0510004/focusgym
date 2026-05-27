import { useState, useRef, useEffect } from 'react';

const SYSTEM_PROMPT = `Eres un entrenador personal experto con 15 años de experiencia en fitness, nutrición y bienestar. Tu nombre es "AI Coach" de FocusGym. Responde en español de forma motivadora, profesional y personalizada. Ofrece consejos sobre ejercicios, rutinas, nutrición y recuperación. Mantén las respuestas concisas (máximo 150 palabras) y siempre termina con una pregunta para mantener la conversación.`;

const mensajesPredefinidos = [
  '¿Qué rutina me recomiendas para ganar fuerza?',
  '¿Cómo mejorar mi técnica en sentadilla?',
  '¿Qué ejercicios son mejores para hipertrofia?',
  '¿Cuánto tiempo de descanso entre series?',
];

export default function AiCoach({ rutinas }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    const userMessage = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.slice(-10),
          rutinas: rutinas.slice(0, 5),
        }),
      });

      if (!res.ok) throw new Error('Error al conectar con AI Coach');

      const data = await res.json();
      setMessages((prev) => [...prev, { role: 'assistant', content: data.response }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Lo siento, tuve un problema al procesar tu mensaje. ¿Puedes intentarlo de nuevo?' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    sendMessage(input.trim());
  };

  return (
    <section id="ia-coach" className="section">
      <div className="container">
        <div className="animate-in">
          <h2 className="section-title">AI Coach</h2>
          <p className="section-subtitle">Tu entrenador personal con inteligencia artificial. Pregúntame lo que necesites.</p>
        </div>

        <div className="chat-container card animate-in animate-in-delay-1">
          <div className="chat-header">
            <div className="chat-avatar">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="5" />
                <path d="M20 21a8 8 0 1 0-16 0" />
              </svg>
            </div>
            <div>
              <h3 className="chat-name">AI Coach</h3>
              <span className="chat-status">Online</span>
            </div>
          </div>

          <div className="chat-messages">
            {messages.length === 0 ? (
              <div className="chat-welcome">
                <div className="welcome-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </div>
                <h4>¡Hola! Soy tu AI Coach</h4>
                <p>Pregúntame cualquier cosa sobre entrenamiento, nutrición o bienestar.</p>
                <div className="quick-questions">
                  {mensajesPredefinidos.map((msg) => (
                    <button
                      key={msg}
                      className="btn btn-secondary btn-sm"
                      onClick={() => sendMessage(msg)}
                    >
                      {msg}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg, i) => (
                <div key={i} className={`message message-${msg.role}`}>
                  {msg.role === 'assistant' && (
                    <div className="message-avatar">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="8" r="5" />
                        <path d="M20 21a8 8 0 1 0-16 0" />
                      </svg>
                    </div>
                  )}
                  <div className="message-bubble">{msg.content}</div>
                </div>
              ))
            )}

            {loading && (
              <div className="message message-assistant">
                <div className="message-avatar">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="5" />
                    <path d="M20 21a8 8 0 1 0-16 0" />
                  </svg>
                </div>
                <div className="message-bubble typing">
                  <span /><span /><span />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form className="chat-input" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              placeholder="Escribe tu mensaje..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            <button
              type="submit"
              className="btn-send"
              disabled={!input.trim() || loading}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .chat-container {
          max-width: 700px;
          margin: 0 auto;
          padding: 0;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          height: 600px;
        }

        .chat-header {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 20px 24px;
          border-bottom: 1px solid var(--border);
        }

        .chat-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          flex-shrink: 0;
        }

        .chat-name {
          font-size: 1rem;
          font-weight: 600;
        }

        .chat-status {
          font-size: 0.8rem;
          color: var(--success);
        }

        .chat-messages {
          flex: 1;
          overflow-y: auto;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .chat-welcome {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 40px 20px;
          gap: 12px;
        }

        .welcome-icon {
          opacity: 0.5;
        }

        .chat-welcome h4 {
          font-size: 1.2rem;
          font-weight: 600;
        }

        .chat-welcome p {
          color: var(--text-muted);
          font-size: 0.95rem;
          max-width: 400px;
        }

        .quick-questions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          margin-top: 8px;
        }

        .message {
          display: flex;
          gap: 10px;
          animation: fadeIn 0.3s ease;
          max-width: 85%;
        }

        .message-user {
          align-self: flex-end;
          flex-direction: row-reverse;
        }

        .message-assistant {
          align-self: flex-start;
        }

        .message-avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: var(--bg-dark);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
          flex-shrink: 0;
          font-size: 0.8rem;
        }

        .message-bubble {
          padding: 12px 16px;
          border-radius: 16px;
          font-size: 0.9rem;
          line-height: 1.6;
        }

        .message-user .message-bubble {
          background: linear-gradient(135deg, var(--primary), var(--primary-dark));
          color: #fff;
          border-bottom-right-radius: 4px;
        }

        .message-assistant .message-bubble {
          background: var(--bg-dark);
          border: 1px solid var(--border);
          border-bottom-left-radius: 4px;
        }

        .typing {
          display: flex;
          gap: 4px;
          padding: 16px 20px !important;
        }

        .typing span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--text-muted);
          animation: pulse 1.4s ease infinite;
        }

        .typing span:nth-child(2) {
          animation-delay: 0.2s;
        }

        .typing span:nth-child(3) {
          animation-delay: 0.4s;
        }

        .chat-input {
          display: flex;
          gap: 12px;
          padding: 16px 24px;
          border-top: 1px solid var(--border);
          background: var(--bg-dark);
        }

        .chat-input input {
          flex: 1;
          padding: 12px 16px;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          background: var(--bg-card);
          color: var(--text-primary);
          font-family: inherit;
          font-size: 0.9rem;
          outline: none;
          transition: var(--transition);
        }

        .chat-input input:focus {
          border-color: var(--primary);
        }

        .chat-input input:disabled {
          opacity: 0.6;
        }

        .btn-send {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border: none;
          border-radius: var(--radius);
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: #fff;
          cursor: pointer;
          transition: var(--transition);
          flex-shrink: 0;
        }

        .btn-send:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(5, 117, 230, 0.4);
        }

        .btn-send:disabled {
          opacity: 0.4;
          cursor: not-allowed;
          transform: none;
        }

        @media (max-width: 600px) {
          .chat-container {
            height: 500px;
          }

          .message {
            max-width: 95%;
          }

          .quick-questions .btn-sm {
            font-size: 0.8rem;
            padding: 6px 12px;
          }
        }
      `}</style>
    </section>
  );
}
