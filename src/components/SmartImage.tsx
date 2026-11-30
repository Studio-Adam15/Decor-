import React, { useState, useEffect } from 'react';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

/**
 * Resilient architectural image wrapper with graceful fallback styling
 * and automatic error reset when `src` changes dynamically during scenes.
 */
export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt = '',
  className = '',
  fallbackLabel = 'ISTATIEH DECOR',
  loading = 'lazy',
  decoding = 'async',
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel}
        className={`flex flex-col items-center justify-center bg-[#1C060B] text-[#B6975B]/80 border border-[#B6975B]/20 select-none ${className}`}
      >
        <span className="font-serif-luxury text-xs uppercase ltr:tracking-[0.25em] rtl:tracking-normal font-semibold">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};
