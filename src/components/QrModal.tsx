import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, X } from 'lucide-react';
import type { BusinessCardData } from '../types/card';
import { copyText } from '../lib/clipboard';
import { getCardShareUrl } from '../lib/url';

interface QrModalProps {
  card: BusinessCardData;
  isOpen: boolean;
  onClose: () => void;
}

const THEME_QR_DARK: Record<BusinessCardData['theme'], string> = {
  profesional: '#121C2B',
  inmobiliaria: '#172B22',
  estetica: '#241A17',
};

export function QrModal({ card, isOpen, onClose }: QrModalProps) {
  const [svgMarkup, setSvgMarkup] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadDone, setDownloadDone] = useState(false);

  const shareUrl = getCardShareUrl(card.slug);
  const qrDark = THEME_QR_DARK[card.theme];

  useEffect(() => {
    if (!isOpen) return;
    let active = true;

    QRCode.toString(shareUrl, {
      type: 'svg',
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: qrDark,
        light: '#FFFFFF',
      },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        if (active) setSvgMarkup('');
      });

    return () => {
      active = false;
    };
  }, [isOpen, shareUrl, qrDark]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadPng = async () => {
    setDownloading(true);
    try {
      const dataUrl = await QRCode.toDataURL(shareUrl, {
        width: 1000,
        margin: 3,
        errorCorrectionLevel: 'H',
        color: {
          dark: qrDark,
          light: '#FFFFFF',
        },
      });
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `${card.slug}-qr-1000x1000.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadDone(true);
      window.setTimeout(() => setDownloadDone(false), 2400);
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyLink = async () => {
    const ok = await copyText(shareUrl);
    if (ok) {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  return (
    <div
      className="qr-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="qr-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="qr-modal-title"
        data-theme={card.theme}
      >
        <div className="qr-modal-head">
          <div>
            <h2 id="qr-modal-title" className="qr-modal-title">
              Código QR de {card.fullName}
            </h2>
            <p className="qr-modal-subtitle">
              Escaneá con la cámara del celular o descargalo en alta resolución para imprimir.
            </p>
          </div>
          <button
            type="button"
            className="qr-close-btn"
            onClick={onClose}
            aria-label="Cerrar ventana de código QR"
          >
            <X size={20} strokeWidth={1.75} />
          </button>
        </div>

        <div className="qr-stage">
          <div
            className="qr-svg-plate"
            data-testid="qr-svg-container"
            aria-label={`Código QR para ${card.fullName}`}
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
          <p className="qr-url-preview">{shareUrl}</p>
        </div>

        <div className="qr-actions">
          <button
            type="button"
            className="qr-btn-primary"
            onClick={handleDownloadPng}
            disabled={downloading}
          >
            {downloadDone ? (
              <>
                <Check size={18} strokeWidth={2} />
                <span>QR descargado (PNG 1000×1000)</span>
              </>
            ) : (
              <>
                <Download size={18} strokeWidth={1.85} />
                <span>Descargar QR para imprimir (PNG 1000×1000)</span>
              </>
            )}
          </button>

          <button type="button" className="qr-btn-secondary" onClick={handleCopyLink}>
            {copiedLink ? (
              <>
                <Check size={17} strokeWidth={2} />
                <span>Link copiado</span>
              </>
            ) : (
              <>
                <Copy size={17} strokeWidth={1.85} />
                <span>Copiar link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
