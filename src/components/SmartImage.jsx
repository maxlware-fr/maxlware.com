import { useEffect, useRef, useState } from 'react';

export default function SmartImage({
  src,
  alt,
  label,
  className = '',
  compact = false,
  loading = 'lazy',
  ...rest
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    setLoaded(Boolean(img && img.complete && img.naturalWidth > 0));
  }, [src]);

  if (!src || failed) {
    return (
      <span
        className={`media-missing${compact ? ' media-missing--compact' : ''} ${className}`.trim()}
        role="img"
        aria-label={alt || label || 'Image manquante'}
      >
        <span className="media-missing__label">{label || alt || 'Image'}</span>
        {!compact && <code>{src}</code>}
      </span>
    );
  }

  return (
    <img
      ref={imgRef}
      className={`${className} smart-image${loaded ? ' is-loaded' : ''}`.trim()}
      src={src}
      alt={alt}
      loading={loading}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
