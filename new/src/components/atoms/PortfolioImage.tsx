import { useState } from 'react';

interface PortfolioImageProps {
  src?: string;
  alt: string;
  aspectRatio: string;
  className?: string;
  placeholderText?: string;
}

export function PortfolioImage({
  src,
  alt,
  aspectRatio,
  className = '',
  placeholderText,
}: PortfolioImageProps): React.JSX.Element {
  return (
    <span className={`portfolio-image ${className}`} style={{ aspectRatio }}>
      <ImageContent
        key={src ?? ''}
        src={src}
        alt={alt}
        placeholderText={placeholderText}
      />
    </span>
  );
}

function ImageContent({
  src,
  alt,
  placeholderText,
}: Pick<
  PortfolioImageProps,
  'src' | 'alt' | 'placeholderText'
>): React.JSX.Element {
  const [failed, setFailed] = useState<boolean>(false);
  const showImage: boolean = Boolean(src) && !failed;
  const decorative: boolean = alt === '';

  return (
    <>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={(): void => setFailed(true)}
        />
      ) : (
        <span
          className="image-placeholder"
          role={decorative ? undefined : 'img'}
          aria-label={
            decorative ? undefined : `Afbeelding niet beschikbaar: ${alt}`
          }
          aria-hidden={decorative ? true : undefined}
        >
          <span className="placeholder-mark" aria-hidden="true">
            ✧
          </span>
          <span aria-hidden="true">
            {placeholderText ?? 'Beeld nog niet beschikbaar'}
          </span>
        </span>
      )}
    </>
  );
}
