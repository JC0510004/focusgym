import { useState, useCallback } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import RutinaForm from './components/RutinaForm';
import RutinaList from './components/RutinaList';
import AiCoach from './components/AiCoach';
import Footer from './components/Footer';

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [rutinas, setRutinas] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const handleRutinaAdded = useCallback((data) => {
    setRefreshKey((k) => k + 1);
    setRutinas((prev) => [data, ...prev]);
    showToast('¡Ejercicio agregado con éxito!');
  }, [showToast]);

  const handleDelete = useCallback(() => {
    setRefreshKey((k) => k + 1);
    showToast('Ejercicio eliminado', 'error');
  }, [showToast]);

  const handleRutinasLoaded = useCallback((data) => {
    setRutinas(data);
  }, []);

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <RutinaForm onRutinaAdded={handleRutinaAdded} />
        <RutinaList
          refreshKey={refreshKey}
          onDelete={handleDelete}
          onLoaded={handleRutinasLoaded}
        />
        <AiCoach rutinas={rutinas} />
      </main>
      <Footer />

      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.message}
        </div>
      )}
    </>
  );
}
