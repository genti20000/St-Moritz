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
