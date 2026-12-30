import React, { useState } from 'react';
import { Gem } from 'lucide-react';

interface JewelleryImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export const JewelleryImage: React.FC<JewelleryImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle = 'Malabar Gold & Diamonds',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#F4EFE6] via-[#FAF7F2] to-[#EBE3D5] text-[#4A0E1B] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Gem className="w-7 h-7 text-[#C5A059] mb-2" strokeWidth={1.35} />
        <span className="font-display text-lg font-medium tracking-wide">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F4EFE6] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
      />
    </div>
  );
};
