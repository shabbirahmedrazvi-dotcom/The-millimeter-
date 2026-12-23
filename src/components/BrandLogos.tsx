import React from 'react';

interface LogoProps {
  className?: string;
  idSuffix?: string;
}

export const RazviLogo: React.FC<LogoProps> = ({
  className = 'h-8 w-auto',
}) => {
  return (
    <picture className="contents">
      <source type="image/webp" srcSet="/images/razvi-logo-320w.webp" />
      <img
        src="/assets/aistudio/interiors_logo_-_final_e389871b.png"
        alt="Razvi Interior — innovation interiors"
        width={320}
        height={78}
        decoding="async"
        className={`${className} object-contain shrink-0`}
      />
    </picture>
  );
};

interface MillimeterLogoProps extends LogoProps {
  variant?: 'light' | 'dark';
}

export const MillimeterLogo: React.FC<MillimeterLogoProps> = ({
  variant = 'light',
  className = 'h-8 w-auto',
  idSuffix = 'hdr',
}) => {
  const s1 = `mm-slab-1-${variant}-${idSuffix}`;
  const s2 = `mm-slab-2-${variant}-${idSuffix}`;
  const s3 = `mm-slab-3-${variant}-${idSuffix}`;
  const s4 = `mm-slab-4-${variant}-${idSuffix}`;
  const lv = `mm-line-v-${variant}-${idSuffix}`;
  const lz = `mm-laser-${variant}-${idSuffix}`;
  const glow = `mm-glow-${variant}-${idSuffix}`;

  const isDark = variant === 'dark';
  const wordColor = isDark ? '#FFFFFF' : '#1C1B19';
  const prefixColor = isDark ? '#D4D2CC' : '#555555';
  const subColor = isDark ? '#B9B6AE' : '#666666';

  return (
    <svg
      className={className}
      viewBox="0 0 280 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="the Millimeter"
    >
      <defs>
        {isDark && (
          <filter id={glow} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
        <linearGradient id={s1} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFB703" />
          <stop offset="100%" stopColor="#FB5607" />
        </linearGradient>
        <linearGradient id={s2} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF4D8D" />
          <stop offset="100%" stopColor="#D9046B" />
        </linearGradient>
        <linearGradient id={s3} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9D4EDD" />
          <stop offset="100%" stopColor="#5A189A" />
        </linearGradient>
        <linearGradient id={s4} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4CC9F0" />
          <stop offset="100%" stopColor="#0077B6" />
        </linearGradient>
        <linearGradient id={lv} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF9F1C" />
          <stop offset="50%" stopColor="#E43D6B" />
          <stop offset="100%" stopColor="#7B3FB2" />
        </linearGradient>
        <linearGradient id={lz} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FF9F1C" />
          <stop offset="50%" stopColor="#E43D6B" />
          <stop offset="100%" stopColor="#0096C7" />
        </linearGradient>
      </defs>
      <polygon points="8,24 22,18 22,54 8,48" fill={`url(#${s1})`} />
      <polygon points="25,18 41,11 41,61 25,54" fill={`url(#${s2})`} />
      <polygon points="44,21 54,17 54,55 44,51" fill={`url(#${s3})`} />
      <polygon points="57,17 69,11 69,61 57,55" fill={`url(#${s4})`} />
      <polygon points="25,18 41,11 41,28 25,37" fill="#FFFFFF" opacity="0.22" />
      <polygon points="57,17 69,11 69,28 57,37" fill="#FFFFFF" opacity="0.22" />
      <line x1="79" y1="8" x2="79" y2="64" stroke={`url(#${lv})`} strokeWidth="2" />
      <text x="90" y="21" fontFamily="DM Sans, sans-serif" fontSize="11" fontWeight="500" fill={prefixColor}>
        the
      </text>
      <line x1="114" y1="17" x2="262" y2="17" stroke={`url(#${lz})`} strokeWidth="1.6" />
      <g filter={isDark ? `url(#${glow})` : undefined}>
        <circle cx="242" cy="17" r="7.5" stroke={`url(#${lz})`} strokeWidth="1.5" fill="none" />
        <line x1="242" y1="6" x2="242" y2="28" stroke="#E43D6B" strokeWidth="1.2" />
        <circle cx="242" cy="17" r="2.2" fill="#E43D6B" />
      </g>
      <text
        x="89"
        y="45"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="28"
        fontWeight="800"
        fill={wordColor}
        letterSpacing="-0.5"
      >
        Millimeter
      </text>
      <text x="230" y="34" fontFamily="DM Sans, sans-serif" fontSize="8" fontWeight="700" fill={prefixColor}>
        TM
      </text>
      <line x1="90" y1="58" x2="108" y2="58" stroke="#FF9F1C" strokeWidth="1.2" />
      <text
        x="112"
        y="61"
        fontFamily="DM Sans, sans-serif"
        fontSize="9"
        fontWeight="500"
        fill={subColor}
        letterSpacing="0.8"
      >
        Precision in Millimetre
      </text>
      <line x1="230" y1="58" x2="248" y2="58" stroke="#0096C7" strokeWidth="1.2" />
    </svg>
  );
};
