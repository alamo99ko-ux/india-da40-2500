import { useState } from 'react';
import { Plane } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[16/9]',
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative overflow-hidden border border-[#E7E2D8] bg-[#F3EFE7] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EFEAE0] to-[#E5DFD2] p-6 text-center text-[#57534E]">
            <Plane className="h-8 w-8 text-[#1E3A8A]/70" strokeWidth={1.5} />
            <p className="max-w-sm text-xs font-medium leading-relaxed">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 font-serif text-xs italic leading-relaxed text-[#57534E]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
