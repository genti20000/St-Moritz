import React from 'react';

interface EditorialMotifProps {
  variant?: 'hero' | 'stage' | 'bar' | 'lounge' | 'wardour';
  eyebrow?: string;
  caption?: string;
  className?: string;
}

/**
 * Original abstract architectural & editorial typography artwork in obsidian,
 * burgundy (#6E1423), vintage cream (#F2ECE1), and warm gold (#C8A252).
 * Used intentionally instead of synthetic or unverified photography.
 */
export const EditorialMotif: React.FC<EditorialMotifProps> = ({
  variant = 'stage',
  eyebrow = 'Beneath Wardour Street · Est. 1960',
  caption = 'Soho, London W1',
  className = '',
}) => {
  return (
    <div
      className={`relative overflow-hidden bg-[#121113] border border-[#C8A252]/20 flex flex-col justify-between p-7 md:p-9 select-none ${className}`}
      aria-hidden="true"
    >
      {/* Subtle 35mm grain */}
      <div className="absolute inset-0 soho-grain pointer-events-none opacity-80" />

      {/* Original geometric SVG lines */}
      <svg
        viewBox="0 0 480 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full opacity-55 pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect x="18" y="18" width="444" height="284" stroke="#C8A252" strokeOpacity="0.22" strokeWidth="1" />
        <rect x="28" y="28" width="424" height="264" stroke="#6E1423" strokeOpacity="0.45" strokeWidth="1" />

        {variant === 'hero' && (
          <>
            <circle cx="240" cy="160" r="118" stroke="#C8A252" strokeOpacity="0.25" strokeWidth="1" />
            <circle cx="240" cy="160" r="78" stroke="#6E1423" strokeOpacity="0.5" strokeWidth="1.2" />
            <path d="M240 24 L376 160 L240 296 L104 160 Z" stroke="#C8A252" strokeOpacity="0.18" strokeWidth="1" />
          </>
        )}

        {variant === 'stage' && (
          <>
            <path d="M90 250 Q240 70 390 250" stroke="#C8A252" strokeOpacity="0.3" strokeWidth="1" />
            <path d="M130 250 Q240 120 350 250" stroke="#6E1423" strokeOpacity="0.6" strokeWidth="1.4" />
            <line x1="240" y1="54" x2="240" y2="266" stroke="#C8A252" strokeOpacity="0.15" strokeWidth="1" />
          </>
        )}

        {variant === 'bar' && (
          <>
            <polygon points="180,90 300,90 240,175" stroke="#C8A252" strokeOpacity="0.32" strokeWidth="1" />
            <line x1="240" y1="175" x2="240" y2="245" stroke="#C8A252" strokeOpacity="0.32" strokeWidth="1" />
            <line x1="196" y1="245" x2="284" y2="245" stroke="#C8A252" strokeOpacity="0.32" strokeWidth="1" />
            <circle cx="240" cy="160" r="110" stroke="#6E1423" strokeOpacity="0.4" strokeWidth="1" />
          </>
        )}

        {(variant === 'lounge' || variant === 'wardour') && (
          <>
            <path d="M120 260 V135 A120 100 0 0 1 360 135 V260" stroke="#C8A252" strokeOpacity="0.28" strokeWidth="1" />
            <path d="M155 260 V148 A85 72 0 0 1 325 148 V260" stroke="#6E1423" strokeOpacity="0.55" strokeWidth="1.2" />
            <line x1="70" y1="260" x2="410" y2="260" stroke="#C8A252" strokeOpacity="0.22" strokeWidth="1" />
          </>
        )}
      </svg>

      {/* Burgundy subtle vignette accent */}
      <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-[#6E1423]/25 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8A252]">
        <span>{eyebrow}</span>
        <span>1960</span>
      </div>

      <div className="relative z-10 my-auto py-8 text-center space-y-2">
        <div className="w-8 h-px bg-[#C8A252]/50 mx-auto" />
        <p className="font-display text-2xl md:text-3xl tracking-[0.14em] uppercase text-[#F2ECE1]">
          St Moritz Soho
        </p>
        <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#B4AA9B]">
          {caption}
        </p>
        <div className="w-8 h-px bg-[#C8A252]/50 mx-auto" />
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-[#B4AA9B]/80">
        <span>Wardour Street</span>
        <span>London W1</span>
      </div>
    </div>
  );
};
