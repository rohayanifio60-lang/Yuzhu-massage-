import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#14533D] via-[#1B644A] to-[#0F3E2E] p-6 text-center text-[#F6F8F7] ${containerClassName}`}
      >
        <Leaf className="mb-2 h-8 w-8 text-[#DFE7E3]" strokeWidth={1.5} />
        <span className="font-display text-base font-medium tracking-tight">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#E9F0EC] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
