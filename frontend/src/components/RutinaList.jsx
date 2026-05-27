import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

const objetivoIcons = {
  Fuerza: '💪',
  Hipertrofia: '🏋️',
  Resistencia: '🔥',
  Definición: '📐',
  Rehabilitación: '🩺',
};

export default function RutinaList({ refreshKey, onDelete, onLoaded }) {
  const [rutinas, setRutinas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchRutinas = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('rutinas')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRutinas(data || []);
      if (onLoaded) onLoaded(data || []);
    } catch (err) {
      console.error('Error fetching rutinas:', err.message);
    } finally {
      setLoading(false);
    }
  }, [onLoaded]);

  useEffect(() => {
    fetchRutinas();
  }, [fetchRutinas, refreshKey]);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      const { error } = await supabase.from('rutinas').delete().eq('id', id);
      if (error) throw error;
      setRutinas((prev) => prev.filter((r) => r.id !== id));
      if (onDelete) onDelete(id);
    } catch (err) {
      console.error('Error deleting rutina:', err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const getObjetivoColor = (objetivo) => {
    const colors = {
      Fuerza: '#10b981',
      Hipertrofia: '#f59e0b',
      Resistencia: '#ef4444',
      Definición: '#8b5cf6',
      Rehabilitación: '#06b6d4',
    };
    return colors[objetivo] || '#64748b';
  };

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <div className="loading-state">
            <div className="spinner-lg" />
            <p>Cargando rutinas...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <div className="animate-in">
          <h2 className="section-title">Mis Rutinas</h2>
          <p className="section-subtitle">
            {rutinas.length > 0
              ? `Tienes ${rutinas.length} ejercicio${rutinas.length !== 1 ? 's' : ''} registrado${rutinas.length !== 1 ? 's' : ''}`
              : 'Aún no has registrado ningún ejercicio'}
          </p>
        </div>

        {rutinas.length === 0 ? (
          <div className="empty-state card animate-in animate-in-delay-1">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-muted)' }}>
              <path d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
              <path d="M12 8v8" />
              <path d="M8 12h8" />
            </svg>
            <h3>No hay ejercicios todavía</h3>
            <p>Comienza registrando tu primer ejercicio en el formulario de arriba.</p>
          </div>
        ) : (
          <div className="rutinas-grid">
            {rutinas.map((r, i) => (
              <div
                key={r.id}
                className="rutina-card card animate-in"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="rutina-header">
                  <div
                    className="objetivo-badge"
                    style={{
                      background: `${getObjetivoColor(r.objetivo)}20`,
                      color: getObjetivoColor(r.objetivo),
                      borderColor: `${getObjetivoColor(r.objetivo)}30`,
                    }}
                  >
                    {objetivoIcons[r.objetivo] || '🎯'} {r.objetivo}
                  </div>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(r.id)}
                    disabled={deletingId === r.id}
                    title="Eliminar ejercicio"
                  >
                    {deletingId === r.id ? (
                      <span className="spinner-sm" />
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                      </svg>
                    )}
                  </button>
                </div>

                <h3 className="rutina-title">{r.ejercicio}</h3>

                <div className="rutina-meta">
                  <div className="meta-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                    <span><strong>{r.series}</strong> series</span>
                  </div>
                  <div className="meta-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                    <span><strong>{r.repeticiones}</strong> reps</span>
                  </div>
                  <div className="meta-item meta-date">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                    <span>{new Date(r.created_at).toLocaleDateString('es-ES', {
                      day: 'numeric',
                      month: 'short',
                    })}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .loading-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          padding: 80px 0;
          color: var(--text-muted);
        }

        .spinner-lg {
          width: 40px;
          height: 40px;
          border: 3px solid var(--border);
          border-top-color: var(--primary);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        .empty-state {
          text-align: center;
          padding: 60px 32px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }

        .empty-state h3 {
          font-size: 1.2rem;
          font-weight: 600;
        }

        .empty-state p {
          color: var(--text-muted);
          font-size: 0.95rem;
        }

        .rutinas-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 20px;
        }

        .rutina-card {
          padding: 24px;
          opacity: 0;
        }

        .rutina-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
        }

        .objetivo-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          border-radius: 100px;
          font-size: 0.8rem;
          font-weight: 500;
          border: 1px solid;
        }

        .btn-delete {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: 8px;
          background: transparent;
          color: var(--error);
          cursor: pointer;
          transition: var(--transition);
          flex-shrink: 0;
        }

        .btn-delete:hover:not(:disabled) {
          background: rgba(239, 68, 68, 0.1);
          border-color: var(--error);
        }

        .btn-delete:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .spinner-sm {
          display: block;
          width: 14px;
          height: 14px;
          border: 2px solid rgba(239, 68, 68, 0.3);
          border-top-color: var(--error);
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }

        .rutina-title {
          font-size: 1.15rem;
          font-weight: 600;
          margin-bottom: 16px;
        }

        .rutina-meta {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .meta-item strong {
          color: var(--text-primary);
        }

        .meta-date {
          margin-left: auto;
        }

        @media (max-width: 600px) {
          .rutinas-grid {
            grid-template-columns: 1fr;
          }

          .meta-date {
            margin-left: 0;
          }
        }
      `}</style>
    </section>
  );
}
