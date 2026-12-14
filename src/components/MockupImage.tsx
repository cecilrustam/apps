import { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface MockupImageProps {
  fileName: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

export function MockupImage({
  fileName,
  alt,
  className = '',
  eager = false,
}: MockupImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative w-full aspect-[5/9] flex items-center justify-center ${className}`}
    >
      {!hasError ? (
        <img
          src={`/mockups/${fileName}`}
          alt={alt}
          onError={() => setHasError(true)}
          className="w-full h-full object-contain select-none"
          loading={eager ? 'eager' : 'lazy'}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full bg-white border-[3px] border-[#111111] rounded-[24px] shadow-[6px_6px_0_#111111] p-6 flex flex-col items-center justify-center text-center gap-4"
        >
          <div className="w-14 h-14 rounded-2xl bg-[#FFDF80] border-[3px] border-[#111111] flex items-center justify-center">
            <Smartphone className="w-7 h-7 text-[#111111]" aria-hidden="true" />
          </div>
          <p className="text-sm font-bold text-[#111111] break-all px-2">
            {fileName}
          </p>
        </div>
      )}
    </div>
  );
}
