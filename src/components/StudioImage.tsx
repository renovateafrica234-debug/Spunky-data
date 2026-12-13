import {useState} from 'react';
import {AudioLines} from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function StudioImage({src, alt, title, className = ''}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative aspect-[4/5] w-full overflow-hidden bg-neutral-100 ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="eager"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 ease-out"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-neutral-900 to-neutral-800 p-6 text-center text-white">
          <AudioLines className="mb-3 h-8 w-8 text-[#FF8A5C]" aria-hidden="true" />
          <span className="font-display text-sm font-bold tracking-tight">
            {title}
          </span>
        </div>
      )}
    </div>
  );
}
