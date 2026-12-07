import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'magnetic' | 'view'>('default');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('[data-cursor="magnetic"], a, button');
      const projectCard = target?.closest('[data-cursor="view"]');

      if (projectCard) {
        setCursorMode('view');
      } else if (interactive) {
        setCursorMode('magnetic');
      } else {
        setCursorMode('default');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  const size = cursorMode === 'view' ? 68 : cursorMode === 'magnetic' ? 42 : 18;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden md:flex items-center justify-center rounded-full border border-[#527BFF]/70 mix-blend-difference"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        backgroundColor:
          cursorMode === 'view'
            ? 'rgba(82, 123, 255, 0.22)'
            : cursorMode === 'magnetic'
              ? 'rgba(245, 243, 238, 0.14)'
              : 'rgba(245, 243, 238, 0.04)',
      }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {cursorMode === 'view' && (
        <span className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#F5F3EE]">
          Inspect
        </span>
      )}
    </motion.div>
  );
}
