import { useState, type ImgHTMLAttributes } from 'react';

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Architectural Render',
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

  return (
    <div className="relative w-full h-full bg-[#262824]/10 overflow-hidden">
      <img
        src={src}
        alt={alt}
        decoding="async"
        onError={() => setErrored(true)}
        className={className}
        {...props}
      />
    </div>
  );
}
