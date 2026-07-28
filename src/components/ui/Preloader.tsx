import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const intervals = [
      { target: 30, delay: 100 },
      { target: 60, delay: 400 },
      { target: 85, delay: 800 },
      { target: 100, delay: 1200 },
    ];

    const timers: ReturnType<typeof setTimeout>[] = [];

    intervals.forEach(({ target, delay }) => {
      timers.push(
        setTimeout(() => {
          const step = () => {
            setProgress(prev => {
              if (prev >= target) return prev;
              return prev + 1;
            });
          };
          const interval = setInterval(step, 16);
          timers.push(interval as unknown as ReturnType<typeof setTimeout>);
          setTimeout(() => clearInterval(interval), 400);
        }, delay)
      );
    });

    const finalTimer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(onComplete, 700);
    }, 2200);

    timers.push(finalTimer);
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div
      className="preloader"
      style={{
        opacity: fadeOut ? 0 : 1,
        transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
        pointerEvents: fadeOut ? 'none' : 'all',
      }}
    >
      {/* Logo */}
      <div
        style={{
          opacity: fadeOut ? 0 : 1,
          transform: `translateY(${fadeOut ? -20 : 0}px)`,
          transition: 'all 0.5s ease',
        }}
      >
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 rounded-full border-2 border-gold flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-gold" />
          </div>
          <span className="font-display text-3xl tracking-[0.3em] text-white">APEX MOTORS</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="preloader-bar">
        <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* Counter */}
      <div className="flex items-center justify-between w-[300px] mt-3">
        <span className="text-xs tracking-widest text-white/30 uppercase">Chargement</span>
        <span className="text-xs font-mono text-gold">{progress}%</span>
      </div>

      {/* Tagline */}
      <p
        className="text-xs tracking-[0.4em] text-white/20 uppercase mt-6"
        style={{
          opacity: progress > 50 ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }}
      >
        L'excellence à votre portée
      </p>
    </div>
  );
};
