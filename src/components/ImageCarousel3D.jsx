import React, { useEffect, useMemo, useRef, useState } from 'react';
import './ImageCarousel3D.css';

export default function ImageCarousel3D({
  items,
  radius = 380,
  cardWidth = 260,
  cardHeight = 360,
  perspective = 1100,
  autoplay = true,
  autoplayInterval = 3500,
  loop = true,
  hoverTilt = true,
  reflection = true,
  onIndexChange,
  ariaLabel = '3D image carousel',
}) {
  const N = items.length;
  const step = 360 / Math.max(N, 1);
  const [index, setIndex] = useState(0);
  const [rotation, setRotation] = useState(0);
  const dragStartX = useRef(0);
  const dragStartRot = useRef(0);
  const dragging = useRef(false);

  useEffect(() => {
    const rot = -index * step;
    setRotation(rot);
    onIndexChange?.(index);
  }, [index, step, onIndexChange]);

  useEffect(() => {
    if (!autoplay || N <= 1) return;
    const t = setInterval(() => {
      setIndex((i) => (loop ? (i + 1) % N : Math.min(i + 1, N - 1)));
    }, autoplayInterval);
    return () => clearInterval(t);
  }, [autoplay, autoplayInterval, loop, N]);

  const cards = useMemo(
    () =>
      items.map((item, i) => ({
        ...item,
        i,
        transform: `rotateY(${i * step}deg) translateZ(${radius}px)`,
      })),
    [items, radius, step]
  );

  const snapToIndex = (rot) => {
    const rawIndex = -rot / step;
    let newIndex = Math.round(rawIndex);
    if (!loop) {
      newIndex = Math.max(0, Math.min(N - 1, newIndex));
    } else {
      newIndex = ((newIndex % N) + N) % N;
    }
    setIndex(newIndex);
  };

  const prev = () => setIndex((i) => (loop ? (i - 1 + N) % N : Math.max(0, i - 1)));
  const next = () => setIndex((i) => (loop ? (i + 1) % N : Math.min(N - 1, i + 1)));

  function onPointerDown(e) {
    if (N <= 1) return;
    dragging.current = true;
    dragStartX.current = e.clientX;
    dragStartRot.current = rotation;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e) {
    if (!dragging.current || N <= 1) return;
    const dx = e.clientX - dragStartX.current;
    const rot = dragStartRot.current + dx * 0.35;
    setRotation(rot);
  }

  function onPointerUp() {
    if (!dragging.current) return;
    dragging.current = false;
    snapToIndex(rotation);
  }

  return (
    <div
      className="ic3d-host"
      style={{
        '--perspective': `${perspective}px`,
        '--card-w': `${cardWidth}px`,
        '--card-h': `${cardHeight}px`,
        '--radius': `${radius}px`,
      }}
      tabIndex={0}
      aria-label={ariaLabel}
      onWheel={(e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.deltaY > 0 ? next() : prev();
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          prev();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          next();
        }
      }}
    >
      <div className="ic3d-ctrl">
        <button className="ic3d-btn" onClick={prev} aria-label="Slide précédent">
          ←
        </button>
        <div className="ic3d-dots" aria-hidden>
          {items.map((_, i) => (
            <button
              key={i}
              className={`ic3d-dot ${i === index ? 'is-active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Aller au visuel ${i + 1}`}
            />
          ))}
        </div>
        <button className="ic3d-btn" onClick={next} aria-label="Slide suivant">
          →
        </button>
      </div>

      <div
        className="ic3d-ring"
        style={{ transform: `translateZ(calc(-1 * var(--radius))) rotateY(${rotation}deg)` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        {cards.map(({ src, alt, href, i, transform }) => {
          const card = (
            <div
              key={i}
              className={`ic3d-card ${i === index ? 'is-active' : ''} ${reflection ? 'has-reflection' : ''}`}
              style={{ transform }}
              onMouseMove={(e) => {
                if (!hoverTilt) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                const dx = (e.clientX - cx) / (rect.width / 2);
                const dy = (e.clientY - cy) / (rect.height / 2);
                e.currentTarget.style.setProperty('--tiltX', `${-(dy * 7).toFixed(3)}deg`);
                e.currentTarget.style.setProperty('--tiltY', `${(dx * 10).toFixed(3)}deg`);
              }}
              onMouseLeave={(e) => {
                if (!hoverTilt) return;
                e.currentTarget.style.setProperty('--tiltX', '0deg');
                e.currentTarget.style.setProperty('--tiltY', '0deg');
              }}
            >
              <img src={src} alt={alt || ''} draggable={false} />
              {reflection && <span className="ic3d-reflection" aria-hidden />} 
            </div>
          );

          return href ? (
            <a key={`${i}-link`} className="ic3d-card-link" href={href} target="_blank" rel="noreferrer">
              {card}
            </a>
          ) : (
            <React.Fragment key={i}>{card}</React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
