import React, { useState } from 'react';
import { Music } from 'lucide-react';

interface VenueImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  aspectClass?: string;
}

export const VenueImage: React.FC<VenueImageProps> = ({
  src,
  alt,
  className = '',
  priority = false,
  aspectClass = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#1A1719] via-[#121113] to-[#09090A] border border-[#C8A252]/15 flex flex-col items-center justify-center p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Music className="w-7 h-7 text-[#C8A252]/60 mb-2" aria-hidden="true" />
        <span className="font-display text-lg text-[#F2ECE1]/80">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={`${aspectClass} ${className}`}
    />
  );
};

interface EditorialPhotoFrameProps {
  src: string;
  alt: string;
  eyebrow?: string;
  caption?: string;
  attribution?: string;
  priority?: boolean;
  className?: string;
}

export const EditorialPhotoFrame: React.FC<EditorialPhotoFrameProps> = ({
  src,
  alt,
  eyebrow,
  caption,
  attribution,
  priority = false,
  className = '',
}) => {
  return (
    <figure
      className={`relative overflow-hidden bg-[#121113] border border-[#C8A252]/25 flex flex-col justify-end ${className}`}
    >
      <VenueImage
        src={src}
        alt={alt}
        priority={priority}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#09090A] via-[#09090A]/45 to-[#6E1423]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-[#C8A252]/20"
      />
      {(eyebrow || caption || attribution) && (
        <figcaption className="relative z-10 p-5 sm:p-6 space-y-1">
          {eyebrow && (
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8A252]">
              {eyebrow}
            </p>
          )}
          {caption && (
            <p className="font-display text-xl sm:text-2xl text-[#F2ECE1] leading-snug">
              {caption}
            </p>
          )}
          {attribution && (
            <p className="text-[10px] font-mono text-[#B4AA9B]/85 pt-0.5">{attribution}</p>
          )}
        </figcaption>
      )}
    </figure>
  );
};

