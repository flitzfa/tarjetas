import { describe, expect, it, beforeEach, vi } from 'vitest';
import { render, screen, waitFor, within, fireEvent } from '@testing-library/react';
import { App } from '../src/App';
import { DEMO_CARDS } from '../src/cards';
import { draValeriaMendez } from '../src/cards/dra-valeria-mendez';
import { estudioBrava } from '../src/cards/estudio-brava';
import { generateVCard } from '../src/lib/vcard';
import { buildServiceWhatsAppUrl, buildWhatsAppUrl } from '../src/lib/whatsapp';

function resetUrl(search = '') {
  const target = search ? `/${search}` : '/';
  window.history.replaceState({}, '', target);
}

describe('Tarjetas Digitales Interactivas Pro', () => {
  beforeEach(() => {
    resetUrl();
    vi.restoreAllMocks();
  });

  describe('Showroom y navegación a las 3 demos', () => {
    it('renderiza el showroom con los 3 modelos y permite navegar a cada tarjeta', () => {
      render(<App />);

      expect(
        screen.getByRole('heading', {
          name: /tu tarjeta digital interactiva lista para agendar/i,
        }),
      ).toBeInTheDocument();

      for (const card of DEMO_CARDS) {
        const plate = screen.getByTestId(`demo-plate-${card.slug}`);
        expect(within(plate).getByText(card.fullName)).toBeInTheDocument();

        const openLink = within(plate).getByRole('link', { name: /abrir tarjeta/i });
        fireEvent.click(openLink);

        expect(window.location.search).toBe(`?c=${card.slug}`);
        expect(
          screen.getByRole('heading', { level: 1, name: card.fullName }),
        ).toBeInTheDocument();
        expect(screen.getByTestId('save-vcard-btn')).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: /catálogo flitzfa/i }));
        expect(window.location.search).toBe('');
      }
    });
  });

  describe('Generador vCard (.vcf) RFC', () => {
    it('genera un vCard 3.0 válido con acentos UTF-8, teléfono, email, URL y dirección', () => {
      const vcf = generateVCard(
        draValeriaMendez,
        'https://flitzfa.github.io/tarjetas/?c=dra-valeria-mendez',
      );

      expect(vcf.startsWith('BEGIN:VCARD\r\nVERSION:3.0\r\n')).toBe(true);
      expect(vcf.endsWith('END:VCARD\r\n')).toBe(true);
      expect(vcf).toContain('FN;CHARSET=UTF-8:Dra. Valeria Méndez\r\n');
      expect(vcf).toContain('N;CHARSET=UTF-8:Méndez;Dra. Valeria;;;\r\n');
      expect(vcf).toContain('ORG;CHARSET=UTF-8:Estudio Méndez & Asoc.\r\n');
      expect(vcf).toContain('TITLE;CHARSET=UTF-8:Abogada laboral y civil\r\n');
      expect(vcf).toContain('TEL;TYPE=CELL,VOICE:+5491148209130\r\n');
      expect(vcf).toContain('EMAIL;TYPE=INTERNET,WORK:valeria@estudiomendez.com.ar\r\n');
      expect(vcf).toContain('URL:https://flitzfa.github.io/tarjetas/?c=dra-valeria-mendez\r\n');
      expect(vcf).toContain(
        'ADR;TYPE=WORK;CHARSET=UTF-8:;;Lavalle 1425\\, Piso 6\\, Of. B;CABA\\, Buenos Aires;;;Argentina\r\n',
      );
    });
  });

  describe('Constructor de URLs de WhatsApp', () => {
    it('sanitiza el número y codifica el mensaje correctamente', () => {
      const url = buildWhatsAppUrl('+54 9 11 4820-9130', 'Hola Dra. Méndez, quiero consultar.');
      expect(url).toBe(
        'https://wa.me/5491148209130?text=Hola%20Dra.%20M%C3%A9ndez%2C%20quiero%20consultar.',
      );
    });

    it('incluye el nombre del servicio en la consulta directa por ítem', () => {
      const serviceUrl = buildServiceWhatsAppUrl(estudioBrava, 'Balayage y nutrición capilar');
      expect(serviceUrl).toContain('https://wa.me/5491163407782?text=');
      expect(decodeURIComponent(serviceUrl)).toContain('Balayage y nutrición capilar');
      expect(decodeURIComponent(serviceUrl)).toContain('Estudio Brava');
    });
  });

  describe('Modal de código QR', () => {
    it('abre el modal QR, renderiza el SVG real y permite cerrarlo con Escape', async () => {
      resetUrl('?c=martinez-propiedades');
      render(<App />);

      fireEvent.click(screen.getByTestId('open-qr-btn'));

      const dialog = screen.getByRole('dialog');
      expect(dialog).toBeInTheDocument();
      expect(
        within(dialog).getByRole('button', {
          name: /descargar qr para imprimir \(png 1000×1000\)/i,
        }),
      ).toBeInTheDocument();
      expect(within(dialog).getByRole('button', { name: /copiar link/i })).toBeInTheDocument();

      await waitFor(() => {
        const svgContainer = screen.getByTestId('qr-svg-container');
        expect(svgContainer.querySelector('svg')).not.toBeNull();
      });

      fireEvent.keyDown(window, { key: 'Escape' });
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  describe('Copia en 1 toque de Alias y CBU', () => {
    it('copia el Alias y el CBU en Estudio Brava y muestra feedback inmediato', async () => {
      const writeText = vi.fn().mockResolvedValue(undefined);
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText },
      });

      resetUrl('?c=estudio-brava');
      render(<App />);

      const aliasBtn = screen.getByTestId('copy-alias-btn');
      fireEvent.click(aliasBtn);

      await waitFor(() => {
        expect(writeText).toHaveBeenCalledWith('estudio.brava.mp');
        expect(within(aliasBtn).getByText(/copiado/i)).toBeInTheDocument();
      });

      const cbuBtn = screen.getByTestId('copy-cbu-btn');
      fireEvent.click(cbuBtn);

      await waitFor(() => {
        expect(writeText).toHaveBeenCalledWith('0000003100084512903412');
        expect(within(cbuBtn).getByText(/copiado/i)).toBeInTheDocument();
      });
    });
  });
});
