import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import fallbackLogoJpg from '../assets/images/lanchilogo.jpeg';


function getPrefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}


export default function SplashScreen() {
  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const overlayBgRef = useRef(null);
  const videoRef = useRef(null);
  const timelineRef = useRef(null);
  const [phase, setPhase] = useState(() => (getPrefersReducedMotion() ? 'done' : 'playing'));
  const [pngError, setPngError] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => {
      if (e.matches) {
        if (timelineRef.current) {
          timelineRef.current.kill();
          timelineRef.current = null;
        }
        setPhase('done');
      }
    };
    if (mq.matches) {
      setPhase('done');
      return undefined;
    }
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return undefined;

    let cancelled = false;
    const video = videoRef.current;

    const triggerFallback = () => {
      if (cancelled) return;
      setPhase((prev) => (prev === 'playing' ? 'fallback' : prev));
    };

    const handleEnded = () => {
      if (cancelled) return;
      setPhase((prev) => (prev === 'playing' ? 'animating' : prev));
    };

    if (!video || video.error) {
      triggerFallback();
      return undefined;
    }

    video.addEventListener('ended', handleEnded);
    video.addEventListener('error', triggerFallback);

    const safetyTimer = window.setTimeout(() => {
      triggerFallback();
    }, 15000);

    try {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => {
          if (cancelled) return;
          if (err && err.name === 'AbortError' && !video.error) return;
          triggerFallback();
        });
      }
    } catch {
      triggerFallback();
    }

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('error', triggerFallback);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'fallback') return undefined;

    const timer = window.setTimeout(() => {
      setPhase('animating');
    }, 1600);

    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'animating') return undefined;

    if (getPrefersReducedMotion() || !containerRef.current || !logoRef.current || !overlayBgRef.current) {
      setPhase('done');
      return undefined;
    }

    let cancelled = false;
    const complete = () => {
      if (!cancelled) setPhase('done');
    };

    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      onComplete: complete
    });

    timelineRef.current = tl;

    tl.to(overlayBgRef.current, {
      opacity: 0,
      duration: 0.5
    });

    tl.fromTo(
      logoRef.current,
      { scale: 1, opacity: 1 },
      {
        opacity: 1,
        scale: 0.55,
        duration: 0.55
      },
      0
    );

    const navbarLogo = document.querySelector('header img[alt="LANCHI FOR HER Logo"]');
    if (navbarLogo) {
      const from = logoRef.current.getBoundingClientRect();
      const to = navbarLogo.getBoundingClientRect();
      const dx = to.left - from.left;
      const dy = to.top - from.top;

      tl.to(
        logoRef.current,
        {
          x: dx,
          y: dy,
          duration: 0.75,
          ease: 'power3.inOut'
        },
        0.02
      );
    }

    tl.set(containerRef.current, { pointerEvents: 'none' }, '<');

    tl.to(
      containerRef.current,
      {
        opacity: 0,
        duration: 0.25
      },
      0.55
    );

    const safetyTimer = window.setTimeout(complete, 1500);

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      if (timelineRef.current) {
        timelineRef.current.kill();
        timelineRef.current = null;
      }
    };
  }, [phase]);

  const handleSkip = () => {
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
    setPhase('done');
  };

  if (phase === 'done') return null;

  const videoSrc = `${import.meta.env.BASE_URL}splash/Lanchi%20logo%20video.mp4`;
  const staticLogoSrc = pngError
    ? fallbackLogoJpg
    : `${import.meta.env.BASE_URL}lanchi%20logo.png`;

  return (
    <div
      ref={containerRef}
      className="splash-overlay fixed inset-0 z-[999999] flex items-center justify-center overflow-hidden bg-transparent"
      aria-label="Splash"
      role="dialog"
      aria-modal="true"
    >
      <div
        ref={overlayBgRef}
        className="absolute inset-0 bg-[#180E09]"
      />

      <div className="relative z-10 flex items-center justify-center px-4">
        <div className="w-full max-w-[520px]">
          <div ref={logoRef} className="relative flex items-center justify-center">
            {phase === 'playing' ? (
              <video
                ref={videoRef}
                src={videoSrc}
                preload="auto"
                muted
                playsInline
                autoPlay
                className="block max-h-[70vh] w-auto max-w-full bg-transparent object-contain"
                style={{ backgroundColor: 'transparent' }}
              />
            ) : (
              <img
                src={staticLogoSrc}
                alt="LANCHI FOR HER"
                onError={() => setPngError(true)}
                className="block max-h-[70vh] w-auto max-w-full rounded-2xl object-contain"
              />
            )}
          </div>
        </div>
      </div>

      <div className="absolute right-6 top-6 z-20">
        <button
          type="button"
          onClick={handleSkip}
          className="intro-skip-btn flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-md transition hover:border-[#EBBB83] hover:text-[#EBBB83] active:scale-95"
        >
          Skip Intro
          <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}
