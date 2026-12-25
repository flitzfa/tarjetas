import { useEffect, useState } from 'react';
import { getCardBySlug } from './cards';
import { getCurrentCardSlug, navigateToCard } from './lib/url';
import { BusinessCardView } from './components/BusinessCardView';
import { ShowroomView } from './components/ShowroomView';

export function App() {
  const [slug, setSlug] = useState<string | null>(() => getCurrentCardSlug());

  useEffect(() => {
    const syncSlug = () => setSlug(getCurrentCardSlug());
    window.addEventListener('popstate', syncSlug);
    return () => window.removeEventListener('popstate', syncSlug);
  }, []);

  const activeCard = getCardBySlug(slug);

  useEffect(() => {
    if (activeCard) {
      document.title = `${activeCard.fullName} | ${activeCard.role}`;
    } else {
      document.title = 'Tarjetas Digitales Interactivas Pro | flitzfa';
    }
  }, [activeCard]);

  if (slug && !activeCard) {
    return (
      <div className="not-found-page">
        <div className="not-found-sheet">
          <h1>Tarjeta no encontrada</h1>
          <p>
            El enlace solicitado no corresponde a una tarjeta activa. Podés explorar los modelos
            disponibles en el catálogo.
          </p>
          <button
            type="button"
            className="showroom-btn-primary"
            onClick={() => navigateToCard(null)}
          >
            Volver al catálogo
          </button>
        </div>
      </div>
    );
  }

  if (activeCard) {
    return <BusinessCardView card={activeCard} />;
  }

  return <ShowroomView />;
}

export default App;
