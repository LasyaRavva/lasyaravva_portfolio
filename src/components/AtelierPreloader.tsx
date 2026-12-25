import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

interface AtelierPreloaderProps {
  onComplete: () => void;
}

export function AtelierPreloader({ onComplete }: AtelierPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const duration = 1150;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(onComplete, 600);
        }, 160);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between px-6 py-8 md:px-14 md:py-12"
          style={{
            backgroundColor: '#0D0C0B',
            color: '#F2ECE1',
          }}
        >
          <div className="flex items-center justify-between font-mono text-xs tracking-[0.2em] uppercase opacity-70">
            <span>{PROFILE.name}</span>
            <span>Full Stack Portfolio</span>
          </div>

          <div className="my-auto flex flex-col items-start gap-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl italic tracking-tight sm:text-6xl md:text-7xl"
            >
              Fast, Clean &amp;{' '}
              <span style={{ color: '#E06A43' }}>Actually Works</span>.
            </motion.div>

            <div className="relative h-[2px] w-full max-w-md overflow-hidden bg-[#F2ECE1]/10">
              <motion.div
                className="absolute inset-y-0 left-0"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #E06A43 0%, #DFB976 55%, #7BB09A 100%)',
                }}
              />
            </div>
          </div>

          <div className="flex items-end justify-between">
            <span className="font-mono text-xs tracking-widest uppercase text-[#A89E91]">
              {PROFILE.location}
            </span>
            <span className="font-serif text-5xl tabular-nums leading-none md:text-7xl">
              {String(progress).padStart(2, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
