import React, { useEffect, useRef, useState } from 'react';
import './DiagonalHeroGallery.css';

const imageModules = import.meta.glob(
  '../assets/images/hero-gallery/*.webp',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
);

const allImages = Object.keys(imageModules)
  .sort()
  .map(key => imageModules[key]);

export default function DiagonalHeroGallery() {
  const viewportRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [layout, setLayout] = useState({
    size: 900,
    width: 120,
    height: 180,
    gap: 6,
    columns: 8,
    rows: 6
  });

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;

    const updateLayout = () => {
      const w = element.clientWidth;
      const h = element.clientHeight;

      if (!w || !h) return;

      const gap = 6;

      const cardWidth = Math.round(
        Math.max(80, Math.min(130, w * 0.22))
      );

      const cardHeight = Math.round(cardWidth * 1.5);

      const size = Math.ceil(
        w < 1024
          ? Math.sqrt(w * w + h * h) * 1.2
          : (w + h) / Math.sqrt(2) + 24
      );

      let columns = Math.ceil(
        (size + gap) / (cardWidth + gap)
      );

      let rows = Math.ceil(
        size / (cardHeight + gap)
      ) + 1;

      if (w < 1024) {
        columns = Math.min(columns, 6);
        rows = Math.min(rows, 4);
      }

      setLayout({
        size,
        width: cardWidth,
        height: cardHeight,
        gap,
        columns,
        rows
      });
    };

    updateLayout();

    const observer = new ResizeObserver(updateLayout);
    observer.observe(element);

    return () => observer.disconnect();
  }, [isMobile]);

  const imagesToUse = isMobile ? allImages.slice(0, 12) : allImages;

  return (
    <div
      ref={viewportRef}
      className="lanchi-diagonal-viewport"
      data-paused={paused}
      style={{
        '--canvas-size': `${layout.size}px`,
        '--card-width': `${layout.width}px`,
        '--card-height': `${layout.height}px`,
        '--card-gap': `${layout.gap}px`
      }}
    >
      {imagesToUse.length > 0 && (
        <div className="lanchi-diagonal-center">
          <div className="lanchi-diagonal-canvas">

            {Array.from(
              { length: layout.columns },
              (_, column) => {

                const sequence = Array.from(
                  { length: layout.rows },
                  (_, row) =>
                    imagesToUse[
                      (column * 5 + row) % imagesToUse.length
                    ]
                );

                return (
                  <div
                    className="lanchi-diagonal-lane"
                    key={column}
                  >
                    <div
                      className={`lanchi-diagonal-strip ${
                        column % 2 ? 'is-reverse' : ''
                      }`}
                    >
                      {[0, 1].map(group => (
                        <div
                          className="lanchi-diagonal-group"
                          key={group}
                          aria-hidden={
                            group === 1 ? true : undefined
                          }
                        >
                          {sequence.map((src, index) => (
                            <div
                              className="lanchi-diagonal-card"
                              key={index}
                            >
                              <img
                                src={src}
                                alt={
                                  group === 0
                                    ? 'LANCHI fashion collection'
                                    : ''
                                }
                                loading={index === 0 ? 'eager' : 'lazy'}
                                decoding="async"
                              />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }
            )}

          </div>
        </div>
      )}

      <button
        type="button"
        className="lanchi-diagonal-pause"
        onClick={() => setPaused(value => !value)}
        aria-label={paused ? 'Play gallery' : 'Pause gallery'}
      >
        {paused ? '▶' : 'Ⅱ'}
      </button>
    </div>
  );
}