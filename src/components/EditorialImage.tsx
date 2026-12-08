import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`overflow-hidden rounded-2xl bg-[#EFEAE0] ${className}`}>
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFEAE0] via-[#F9F7F3] to-[#E8EEE7] p-8 text-center">
            <span className="font-display text-2xl text-[#2D332B]">D&amp;D Languages</span>
            <span className="mt-2 max-w-xs text-sm text-[#5F665D]">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="border-t border-[#2D332B]/10 bg-white/80 px-5 py-3 text-xs text-[#5F665D]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
