import { useState, type ImgHTMLAttributes } from 'react';

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Architectural Render',
  priority = false,
  loading,
  sizes = '(max-width: 768px) 100vw, 1344px',
  ...props
}: SafeImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E8E3D9] text-[#5C5B55] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8C6849]">
          {fallbackLabel}
        </span>
        <span className="mt-1 text-xs">{alt}</span>
      </div>
    );
  }

  const localMatch = typeof src === 'string' && /^\/images\/([^/]+)\.jpg$/i.exec(src);
  const base = localMatch ? `/images/${localMatch[1]}` : null;
  const resolvedLoading = priority ? 'eager' : loading ?? 'lazy';

  return (
    <div className="relative w-full h-full bg-[#262824]/10 overflow-hidden">
      <picture className="block w-full h-full">
        {base && (
          <>
            <source
              type="image/avif"
              srcSet={`${base}-640.avif 640w, ${base}.avif 1344w`}
              sizes={sizes}
            />
            <source
              type="image/webp"
              srcSet={`${base}-640.webp 640w, ${base}.webp 1344w`}
              sizes={sizes}
            />
          </>
        )}
        <img
          src={src}
          alt={alt}
          loading={resolvedLoading}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          onError={() => setErrored(true)}
          className={className}
          {...props}
        />
      </picture>
    </div>
  );
}
