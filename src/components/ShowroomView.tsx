import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Minus,
  QrCode,
  UserPlus,
} from 'lucide-react';
import { DEMO_CARDS } from '../cards';
import { navigateToCard } from '../lib/url';
import { MonogramCrest } from './MonogramCrest';

const CAPABILITIES = [
  {
    icon: UserPlus,
    title: 'Guardado en agenda con un toque',
    description:
      'Genera un archivo vCard (.vcf) compatible con Android y iPhone para agendar nombre, teléfono, correo, especialidad y dirección sin tipear.',
  },
  {
    icon: QrCode,
    title: 'Código QR listo para imprimir en mostrador o papelería',
    description:
      'Incluye descarga directa en PNG de 1000×1000 píxeles de alta nitidez para tarjetas impresas, vidrieras, folletos o presentaciones.',
  },
  {
    icon: MessageCircle,
    title: 'Consultas precargadas en WhatsApp por servicio',
    description:
      'Cada especialidad, propiedad o tratamiento abre WhatsApp con el mensaje listo para que el cliente te escriba en segundos.',
  },
  {
    icon: Copy,
    title: 'Copia de Alias y CBU en un toque',
    description:
      'Ideal para estudios, comercios y prestadores que cobran señas o transferencias sin errores al dictar datos bancarios.',
  },
  {
    icon: MapPin,
    title: 'Ubicación, horarios y redes sin abonos mensuales',
    description:
      'Enlace permanente sin vencimiento ni tarifas recurrentes. Todo centralizado en una sola dirección web para tu perfil de Instagram o firma de correo.',
  },
];

const COMPARISON_ROWS = [
  {
    feature: 'Agendar contacto directo en el celular (.vcf)',
    digital: true,
    legacy: false,
  },
  {
    feature: 'Botones de WhatsApp con consulta precargada por servicio',
    digital: true,
    legacy: false,
  },
  {
    feature: 'Código QR en alta resolución listo para imprimir',
    digital: true,
    legacy: false,
  },
  {
    feature: 'Copia de Alias y CBU con un toque para señas',
    digital: true,
    legacy: false,
  },
  {
    feature: 'Legible en cualquier pantalla sin hacer zoom',
    digital: true,
    legacy: false,
  },
  {
    feature: 'Pago único sin suscripciones ni reimpresiones',
    digital: true,
    legacy: false,
  },
];

export function ShowroomView() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="showroom-page">
      <header className={`showroom-header${scrolled ? ' showroom-header--scrolled' : ''}`}>
        <div className="showroom-container showroom-header-inner">
          <a href="#inicio" className="showroom-brand">
            flitzfa
          </a>
          <nav className="showroom-nav" aria-label="Secciones principales">
            <a href="#modelos" className="showroom-nav-link">
              Modelos
            </a>
            <a href="#funciones" className="showroom-nav-link">
              Funciones
            </a>
            <a href="#comparativa" className="showroom-nav-link">
              Comparativa
            </a>
          </nav>
        </div>
      </header>

      <main id="inicio">
        <section className="showroom-hero">
          <div className="showroom-container showroom-hero-inner">
            <h1 className="showroom-hero-title">
              Tu tarjeta digital interactiva lista para agendar
            </h1>
            <p className="showroom-hero-copy">
              Reemplazá el PDF estático por una tarjeta web con agenda en un toque, WhatsApp
              directo, mapa y código QR imprimible.
            </p>
            <div className="showroom-hero-cta">
              <a href="#modelos" className="showroom-btn-primary">
                <span>Ver los 3 modelos en vivo</span>
                <ArrowRight size={17} strokeWidth={1.9} />
              </a>
            </div>
          </div>
        </section>

        <section id="modelos" className="showroom-models">
          <div className="showroom-container">
            <div className="showroom-section-head">
              <h2 className="showroom-h2">Tres estilos pensados para cada rubro</h2>
              <p className="showroom-section-desc">
                Abrí cualquiera de las demos interactivas para probar la descarga de contacto, los
                accesos directos y el generador de código QR en vivo.
              </p>
            </div>

            <div className="showroom-plates-grid">
              {DEMO_CARDS.map((card) => (
                <article
                  key={card.slug}
                  className="demo-plate"
                  data-theme={card.theme}
                  data-testid={`demo-plate-${card.slug}`}
                >
                  <div className="demo-plate-top">
                    <div className="demo-plate-identity">
                      <MonogramCrest monogram={card.monogram} theme={card.theme} size="sm" />
                      <div>
                        <p className="demo-plate-category">{card.categoryLabel}</p>
                        <h3 className="demo-plate-name">{card.fullName}</h3>
                        <p className="demo-plate-role">{card.role}</p>
                      </div>
                    </div>
                    {card.credential && (
                      <p className="demo-plate-credential">{card.credential}</p>
                    )}
                  </div>

                  <div className="demo-plate-body">
                    <p className="demo-plate-bio">{card.bio}</p>

                    <ul className="demo-plate-preview-list">
                      {card.services.slice(0, 2).map((item) => (
                        <li key={item.title} className="demo-plate-preview-item">
                          <span className="demo-plate-preview-title">{item.title}</span>
                          {item.price && (
                            <span className="demo-plate-preview-price">{item.price}</span>
                          )}
                        </li>
                      ))}
                    </ul>

                    <div className="demo-plate-foot">
                      <span className="demo-plate-city">{card.city}</span>
                      <a
                        href={`?c=${card.slug}`}
                        className="demo-plate-open"
                        onClick={(event) => {
                          event.preventDefault();
                          navigateToCard(card.slug);
                        }}
                      >
                        <span>Abrir tarjeta</span>
                        <ArrowUpRight size={16} strokeWidth={1.9} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="funciones" className="showroom-capabilities">
          <div className="showroom-container showroom-capabilities-grid">
            <div className="showroom-capabilities-lead">
              <h2 className="showroom-h2">Todo lo que necesita tu cliente en un solo toque</h2>
              <p className="showroom-body">
                Cada tarjeta funciona como una aplicación liviana desde el navegador del celular,
                sin instalaciones previas y lista para compartir por WhatsApp, Instagram o código
                QR.
              </p>
            </div>

            <ul className="showroom-capabilities-list">
              {CAPABILITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="capability-row">
                    <div className="capability-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.7} />
                    </div>
                    <div>
                      <h3 className="capability-title">{item.title}</h3>
                      <p className="capability-desc">{item.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="comparativa" className="showroom-comparison">
          <div className="showroom-container">
            <div className="showroom-section-head">
              <h2 className="showroom-h2">Por qué supera a un PDF de Canva o al papel</h2>
              <p className="showroom-section-desc">
                Un archivo estático obliga a hacer zoom y copiar números a mano. Tu tarjeta web
                convierte cada visita en una acción directa.
              </p>
            </div>

            <div className="comparison-table-wrap">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th scope="col">Experiencia para tu cliente</th>
                    <th scope="col" className="comparison-col-highlight">
                      Tarjeta Digital Pro
                    </th>
                    <th scope="col">PDF de Canva o papel</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td>{row.feature}</td>
                      <td className="comparison-cell-status comparison-col-highlight">
                        <span className="status-yes">
                          <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                          <span>Incluido</span>
                        </span>
                      </td>
                      <td className="comparison-cell-status">
                        <span className="status-no">
                          <Minus size={16} strokeWidth={2} aria-hidden="true" />
                          <span>No disponible</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="showroom-offer">
          <div className="showroom-container showroom-offer-inner">
            <div className="showroom-offer-copy">
              <h2 className="showroom-offer-title">
                Pago único, entrega en el día y enlace permanente
              </h2>
              <p className="showroom-offer-desc">
                Personalización completa con tus datos, servicios, horarios, archivo de agenda
                automático y QR imprimible en alta resolución por $33.500 ARS. Sin abonos
                mensuales.
              </p>
            </div>

            <a
              href={`?c=${DEMO_CARDS[0].slug}`}
              className="showroom-btn-light"
              onClick={(event) => {
                event.preventDefault();
                navigateToCard(DEMO_CARDS[0].slug);
              }}
            >
              <span>Probar tarjeta en vivo</span>
              <ArrowUpRight size={17} strokeWidth={1.9} />
            </a>
          </div>
        </section>
      </main>

      <footer className="showroom-footer">
        <div className="showroom-container showroom-footer-inner">
          <span className="showroom-footer-brand">flitzfa</span>
          <p className="showroom-footer-note">
            Tarjetas Digitales Interactivas Pro · Desarrollo web a medida en Argentina
          </p>
        </div>
      </footer>
    </div>
  );
}
