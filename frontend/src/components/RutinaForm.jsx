import { useState } from 'react';
import { supabase } from '../lib/supabase';

const ejerciciosSugeridos = [
  'Press de banca',
  'Sentadilla',
  'Peso muerto',
  'Dominadas',
  'Remo con barra',
  'Press militar',
  'Curl de bíceps',
  'Fondos en paralelas',
  'Zancadas',
  'Plancha',
];

export default function RutinaForm({ onRutinaAdded }) {
  const [form, setForm] = useState({
    ejercicio: '',
    series: '',
    repeticiones: '',
    objetivo: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.ejercicio || !form.series || !form.repeticiones || !form.objetivo) {
      setError('Todos los campos son obligatorios');
      return;
    }

    setLoading(true);
    try {
      const { data, error: supabaseError } = await supabase
        .from('rutinas')
        .insert([
          {
            ejercicio: form.ejercicio,
            series: parseInt(form.series),
            repeticiones: parseInt(form.repeticiones),
            objetivo: form.objetivo,
          },
        ])
        .select()
        .single();

      if (supabaseError) throw supabaseError;

      setForm({ ejercicio: '', series: '', repeticiones: '', objetivo: '' });
      if (onRutinaAdded) onRutinaAdded(data);
    } catch (err) {
      setError(err.message || 'Error al crear la rutina');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="rutinas" className="section">
      <div className="container">
        <div className="animate-in">
          <h2 className="section-title">Registrar Rutina</h2>
          <p className="section-subtitle">Crea un nuevo ejercicio para tu plan de entrenamiento personalizado</p>
        </div>

        <form className="rutina-form card animate-in animate-in-delay-1" onSubmit={handleSubmit}>
          {error && <div className="form-error">{error}</div>}

          <div className="form-grid">
            <div className="input-group">
              <label htmlFor="ejercicio">Ejercicio</label>
              <div className="input-with-suggestions">
                <input
                  id="ejercicio"
                  name="ejercicio"
                  list="ejercicios-sugeridos"
                  placeholder="Ej: Press de banca"
                  value={form.ejercicio}
                  onChange={handleChange}
                  autoComplete="off"
                />
                <datalist id="ejercicios-sugeridos">
                  {ejerciciosSugeridos.map((ej) => (
                    <option key={ej} value={ej} />
                  ))}
                </datalist>
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="series">Series</label>
              <input
                id="series"
                name="series"
                type="number"
                min="1"
                max="20"
                placeholder="Ej: 4"
                value={form.series}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label htmlFor="repeticiones">Repeticiones</label>
              <input
                id="repeticiones"
                name="repeticiones"
                type="number"
                min="1"
                max="100"
                placeholder="Ej: 12"
                value={form.repeticiones}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label htmlFor="objetivo">Objetivo</label>
              <select
                id="objetivo"
                name="objetivo"
                value={form.objetivo}
                onChange={handleChange}
              >
                <option value="">Seleccionar objetivo...</option>
                <option value="Fuerza">💪 Fuerza</option>
                <option value="Hipertrofia">🏋️ Hipertrofia</option>
                <option value="Resistencia">🔥 Resistencia</option>
                <option value="Definición">📐 Definición</option>
                <option value="Rehabilitación">🩺 Rehabilitación</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner" />
                Guardando...
              </>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Agregar a mi rutina
              </>
            )}
          </button>
        </form>
      </div>

      <style>{`
        .rutina-form {
          max-width: 720px;
          margin: 0 auto;
        }

        .form-error {
          padding: 12px 16px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: var(--radius);
          color: var(--error);
          font-size: 0.9rem;
          margin-bottom: 20px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 24px;
        }

        .form-grid .input-group:first-child {
          grid-column: 1 / -1;
        }

        .btn-submit {
          width: 100%;
          padding: 14px;
          font-size: 1rem;
        }

        .btn-submit:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .spinner {
          width: 20px;
          height: 20px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }

        @media (max-width: 600px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
