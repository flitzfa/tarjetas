import type { ThemeId } from '../types/card';

interface MonogramCrestProps {
  monogram: string;
  theme: ThemeId;
  size?: 'md' | 'sm';
}

export function MonogramCrest({ monogram, theme, size = 'md' }: MonogramCrestProps) {
  const letters = monogram.slice(0, 2).toUpperCase();
  const dimensions = size === 'sm' ? 52 : 76;

  if (theme === 'profesional') {
    return (
      <div className={`monogram-crest monogram-crest--${size}`} aria-hidden="true">
        <svg
          width={dimensions}
          height={dimensions}
          viewBox="0 0 76 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="2" y="2" width="72" height="72" rx="4" stroke="#A68246" strokeWidth="1.25" />
          <rect
            x="7"
            y="7"
            width="62"
            height="62"
            rx="2"
            stroke="#A68246"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <path d="M12 12H18M58 12H64M12 64H18M58 64H64" stroke="#A68246" strokeWidth="1.25" />
          <text
            x="38"
            y="46"
            textAnchor="middle"
            fill="#FAF9F5"
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontSize="28"
            fontWeight="600"
            letterSpacing="2"
          >
            {letters}
          </text>
        </svg>
      </div>
    );
  }

  if (theme === 'inmobiliaria') {
    return (
      <div className={`monogram-crest monogram-crest--${size}`} aria-hidden="true">
        <svg
          width={dimensions}
          height={dimensions}
          viewBox="0 0 76 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="3"
            y="3"
            width="70"
            height="70"
            fill="#1D362B"
            stroke="#7CA98C"
            strokeOpacity="0.55"
            strokeWidth="1.25"
          />
          <path
            d="M3 17V3H17M59 3H73V17M73 59V73H59M17 73H3V59"
            stroke="#94BF9F"
            strokeWidth="2"
          />
          <line x1="15" y1="61" x2="61" y2="61" stroke="#4D7B5E" strokeWidth="1" />
          <text
            x="38"
            y="45"
            textAnchor="middle"
            fill="#F4F5F2"
            fontFamily="'Space Grotesk', system-ui, sans-serif"
            fontSize="25"
            fontWeight="600"
            letterSpacing="1.5"
          >
            {letters}
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className={`monogram-crest monogram-crest--${size}`} aria-hidden="true">
      <svg
        width={dimensions}
        height={dimensions}
        viewBox="0 0 76 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8 38C8 21.4315 21.4315 8 38 8C54.5685 8 68 21.4315 68 38V68H8V38Z"
          fill="#2E211D"
          stroke="#D47B5E"
          strokeOpacity="0.7"
          strokeWidth="1.25"
        />
        <path
          d="M14 38C14 24.7452 24.7452 14 38 14C51.2548 14 62 24.7452 62 38V62H14V38Z"
          stroke="#D47B5E"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <text
          x="38"
          y="46"
          textAnchor="middle"
          fill="#FAF7F4"
          fontFamily="'Fraunces', Georgia, serif"
          fontSize="25"
          fontWeight="600"
          letterSpacing="1"
        >
          {letters}
        </text>
      </svg>
    </div>
  );
}
