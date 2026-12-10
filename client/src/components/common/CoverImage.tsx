import { useEffect, useRef } from 'react';
import { parseCover } from '../../data/homeContent';

const align = { left: 0, center: 0.5, right: 1, top: 0, bottom: 1 };

export default function CoverImage({
  src,
  alt = '',
  position,
  className = '',
  motion = false,
}: {
  src: string;
  alt?: string;
  position?: string;
  className?: string;
  motion?: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img) return undefined;

    const place = () => {
      const width = frame.clientWidth;
      const height = frame.clientHeight;
      const naturalWidth = img.naturalWidth;
      const naturalHeight = img.naturalHeight;
      if (!width || !height || !naturalWidth || !naturalHeight) return;

      const { x, y } = parseCover(position);
      const cover = Math.max(width / naturalWidth, height / naturalHeight);
      const scale = cover * 1.18;
      const renderedWidth = naturalWidth * scale;
      const renderedHeight = naturalHeight * scale;
      img.style.width = `${renderedWidth}px`;
      img.style.height = `${renderedHeight}px`;
      img.style.left = `${(width - renderedWidth) * align[x]}px`;
      img.style.top = `${(height - renderedHeight) * align[y]}px`;
      img.style.transformOrigin = `${align[x] * 100}% ${align[y] * 100}%`;
    };

    const observer = new ResizeObserver(place);
    observer.observe(frame);
    img.addEventListener('load', place);
    if (img.complete) place();
    return () => {
      observer.disconnect();
      img.removeEventListener('load', place);
    };
  }, [position, src]);

  return (
    <div ref={frameRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      <img ref={imgRef} src={src} alt={alt} className={`absolute max-w-none ${motion ? 'hero-zoom' : ''}`} />
    </div>
  );
}
