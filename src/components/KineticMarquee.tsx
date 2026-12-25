import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useMotionValue,
  useAnimationFrame,
} from 'framer-motion';

const ITEMS = [
  'FULL STACK WEB DEVELOPER',
  'MERN STACK ENGINEER',
  'REACT & NODE.JS',
  'POSTGRESQL & MONGODB',
  'FAST, CLEAN & RELIABLE',
  'SOFTWARE DEVELOPER',
];

export function KineticMarquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });
  const skew = useTransform(smoothVelocity, [-1200, 0, 1200], [-6, 0, 6]);

  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionRef.current * -0.025 * (delta / 16.67);
    const vf = velocityFactor.get();

    if (vf < 0) {
      directionRef.current = -1;
    } else if (vf > 0) {
      directionRef.current = 1;
    }

    moveBy += directionRef.current * Math.abs(vf) * -0.04;
    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  const renderTrack = (keyPrefix: string) =>
    ITEMS.map((item, idx) => (
      <div key={`${keyPrefix}-${idx}`} className="flex shrink-0 items-center gap-8 pr-8">
        <span className="font-serif text-2xl tracking-tight italic md:text-4xl">
          {item}
        </span>
        <span
          className="inline-flex h-3 w-3 items-center justify-center rounded-full"
          style={{
            backgroundColor:
              idx % 3 === 0
                ? 'var(--accent-primary)'
                : idx % 3 === 1
                  ? 'var(--accent-secondary)'
                  : 'var(--accent-tertiary)',
          }}
        />
      </div>
    ));

  return (
    <div
      className="relative overflow-hidden border-y py-5 select-none"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-elevated)',
      }}
    >
      <motion.div
        style={{ x, skewX: skew }}
        className="flex w-max items-center will-change-transform"
      >
        {renderTrack('a')}
        {renderTrack('b')}
        {renderTrack('c')}
        {renderTrack('d')}
      </motion.div>
    </div>
  );
}
