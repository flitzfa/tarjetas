import { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  QrCode,
  UserPlus,
} from 'lucide-react';
import type { BusinessCardData } from '../types/card';
import { downloadVCard } from '../lib/vcard';
import { buildServiceWhatsAppUrl, buildWhatsAppUrl } from '../lib/whatsapp';
import { copyText } from '../lib/clipboard';
import { navigateToCard } from '../lib/url';
import { MonogramCrest } from './MonogramCrest';
import { QrModal } from './QrModal';

interface BusinessCardViewProps {
  card: BusinessCardData;
}

export function BusinessCardView({ card }: BusinessCardViewProps) {
  const [qrOpen, setQrOpen] = useState(false);
  const [vcardSaved, setVcardSaved] = useState(false);
  const [copiedField, setCopiedField] = useState<'alias' | 'cbu' | null>(null);

  const mainWhatsAppUrl = buildWhatsAppUrl(card.whatsapp, card.whatsappDefaultMessage);

  const handleSaveContact = () => {
    downloadVCard(card);
    setVcardSaved(true);
    window.setTimeout(() => setVcardSaved(false), 2600);
  };

  const handleCopyPayment = async (field: 'alias' | 'cbu', value: string) => {
    const ok = await copyText(value);
    if (ok) {
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    }
  };

  const renderSocialIcon = () => {
    if (!card.social) return <Globe size={18} strokeWidth={1.75} />;
    if (card.social.platform === 'instagram') return <Instagram size={18} strokeWidth={1.75} />;
    if (card.social.platform === 'linkedin') return <Linkedin size={18} strokeWidth={1.75} />;
    return <Globe size={18} strokeWidth={1.75} />;
  };

  return (
    <div className="card-page" data-theme={card.theme}>
      <header className="card-topbar">
        <div className="card-topbar-inner">
          <button
            type="button"
            className="card-topbar-link"
            onClick={() => navigateToCard(null)}
          >
            <ArrowLeft size={16} strokeWidth={1.85} />
            <span>Catálogo flitzfa</span>
          </button>

          <button
            type="button"
            className="card-topbar-qr"
            onClick={() => setQrOpen(true)}
            aria-label="Abrir código QR"
          >
            <QrCode size={16} strokeWidth={1.85} />
            <span>Código QR</span>
          </button>
        </div>
      </header>

      <main className="card-stage">
        <article className="card-sheet">
          <section className="card-hero">
            <div className="card-hero-pattern" aria-hidden="true" />
            <div className="card-hero-content">
              <div className="card-identity-row">
                <MonogramCrest monogram={card.monogram} theme={card.theme} />
                <div className="card-identity-text">
                  <h1 className="card-name">{card.fullName}</h1>
                  <p className="card-role">{card.role}</p>
                  {card.credential && <p className="card-credential">{card.credential}</p>}
                </div>
              </div>

              <p className="card-org-line">
                {card.organization} · {card.city}
              </p>

              <p className="card-bio">{card.bio}</p>
            </div>
          </section>

          <section className="card-actions" aria-label="Acciones principales">
            <button
              type="button"
              className="card-btn-primary"
              onClick={handleSaveContact}
              data-testid="save-vcard-btn"
            >
              {vcardSaved ? (
                <>
                  <Check size={18} strokeWidth={2} />
                  <span>Contacto guardado (.vcf)</span>
                </>
              ) : (
                <>
                  <UserPlus size={18} strokeWidth={1.85} />
                  <span>Guardar en agenda (.vcf)</span>
                </>
              )}
            </button>

            <a
              href={mainWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-btn-whatsapp"
              data-testid="primary-whatsapp-link"
            >
              <MessageCircle size={18} strokeWidth={1.85} />
              <span>{card.whatsappCtaLabel}</span>
            </a>
          </section>

          <nav className="card-quick-grid" aria-label="Canales de contacto directo">
            <a
              href={card.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-quick-item"
            >
              <MapPin size={18} strokeWidth={1.75} />
              <span>Cómo llegar</span>
            </a>

            <a href={`mailto:${card.email}`} className="card-quick-item">
              <Mail size={18} strokeWidth={1.75} />
              <span>Email</span>
            </a>

            {card.social ? (
              <a
                href={card.social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-quick-item"
              >
                {renderSocialIcon()}
                <span>{card.social.label}</span>
              </a>
            ) : (
              <a href={`tel:+${card.whatsapp.replace(/\D/g, '')}`} className="card-quick-item">
                <MessageCircle size={18} strokeWidth={1.75} />
                <span>Teléfono</span>
              </a>
            )}

            <button
              type="button"
              className="card-quick-item"
              onClick={() => setQrOpen(true)}
              data-testid="open-qr-btn"
            >
              <QrCode size={18} strokeWidth={1.75} />
              <span>Ver QR</span>
            </button>
          </nav>

          <section className="card-section">
            <h2 className="card-section-heading">{card.servicesHeading}</h2>
            <ul className="card-services-list">
              {card.services.map((service) => (
                <li key={service.title} className="card-service-row">
                  <div className="card-service-main">
                    <h3 className="card-service-title">{service.title}</h3>
                    <p className="card-service-desc">{service.description}</p>
                  </div>
                  <div className="card-service-meta">
                    <div className="card-service-pricing">
                      {service.price && <span className="card-service-price">{service.price}</span>}
                      {service.detail && (
                        <span className="card-service-detail">{service.detail}</span>
                      )}
                    </div>
                    <a
                      href={buildServiceWhatsAppUrl(card, service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-service-inquiry"
                    >
                      <span>{service.inquiryLabel ?? 'Consultar'}</span>
                      <ArrowUpRight size={15} strokeWidth={1.9} />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {card.payment && (
            <section className="card-section card-payment-section">
              <h2 className="card-section-heading">
                {card.payment.heading ?? 'Datos para transferencias'}
              </h2>
              {card.payment.note && <p className="card-payment-note">{card.payment.note}</p>}

              <dl className="card-payment-list">
                <div className="card-payment-row">
                  <div>
                    <dt className="card-payment-label">Titular y entidad</dt>
                    <dd className="card-payment-value">
                      {card.payment.holder} · {card.payment.bank}
                    </dd>
                  </div>
                </div>

                <div className="card-payment-row card-payment-row--action">
                  <div>
                    <dt className="card-payment-label">Alias</dt>
                    <dd className="card-payment-value card-payment-code">{card.payment.alias}</dd>
                  </div>
                  <button
                    type="button"
                    className="card-copy-btn"
                    onClick={() => handleCopyPayment('alias', card.payment!.alias)}
                    data-testid="copy-alias-btn"
                  >
                    {copiedField === 'alias' ? (
                      <>
                        <Check size={15} strokeWidth={2} />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy size={15} strokeWidth={1.85} />
                        <span>Copiar alias</span>
                      </>
                    )}
                  </button>
                </div>

                {card.payment.cbu && (
                  <div className="card-payment-row card-payment-row--action">
                    <div className="card-payment-cbu-wrap">
                      <dt className="card-payment-label">CBU / CVU</dt>
                      <dd className="card-payment-value card-payment-code">{card.payment.cbu}</dd>
                    </div>
                    <button
                      type="button"
                      className="card-copy-btn"
                      onClick={() => handleCopyPayment('cbu', card.payment!.cbu!)}
                      data-testid="copy-cbu-btn"
                    >
                      {copiedField === 'cbu' ? (
                        <>
                          <Check size={15} strokeWidth={2} />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy size={15} strokeWidth={1.85} />
                          <span>Copiar CBU</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </dl>
            </section>
          )}

          <section className="card-section">
            <h2 className="card-section-heading">Horarios y ubicación</h2>

            <div className="card-hours-list">
              {card.hours.map((row) => (
                <div key={row.days} className="card-hours-row">
                  <span className="card-hours-days">
                    <Clock size={15} strokeWidth={1.75} aria-hidden="true" />
                    {row.days}
                  </span>
                  <span className="card-hours-time">{row.time}</span>
                </div>
              ))}
            </div>

            <div className="card-address-block">
              <div className="card-address-text">
                <p className="card-address-street">{card.address.street}</p>
                <p className="card-address-city">{card.address.city}</p>
              </div>
              <a
                href={card.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-maps-link"
              >
                <span>Abrir en Google Maps</span>
                <ArrowUpRight size={15} strokeWidth={1.9} />
              </a>
            </div>
          </section>

          <footer className="card-footer">
            <button
              type="button"
              className="card-footer-qr-btn"
              onClick={() => setQrOpen(true)}
            >
              <QrCode size={16} strokeWidth={1.8} />
              <span>Ver o descargar QR imprimible</span>
            </button>

            <div className="card-footer-meta">
              <span>{card.whatsappDisplay}</span>
              <button
                type="button"
                className="card-footer-brand"
                onClick={() => navigateToCard(null)}
              >
                Tarjeta digital por flitzfa
              </button>
            </div>
          </footer>
        </article>
      </main>

      <QrModal card={card} isOpen={qrOpen} onClose={() => setQrOpen(false)} />
    </div>
  );
}
