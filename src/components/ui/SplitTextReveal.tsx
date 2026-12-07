import { motion } from 'framer-motion';

interface SplitTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  once?: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  mode?: 'mount' | 'inView';
}

export function SplitTextReveal({
  text,
  className = '',
  delay = 0,
  once = true,
  as = 'h2',
  mode = 'inView',
}: SplitTextRevealProps) {
  const words = text.split(' ');
  const MotionTag = motion[as];

  return (
    <MotionTag className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-top mr-[0.26em] last:mr-0">
          <motion.span
            className="inline-block"
            initial={{ y: '110%', opacity: 0 }}
            {...(mode === 'mount'
              ? { animate: { y: '0%', opacity: 1 } }
              : {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: { once, amount: 0.4 },
                })}
            transition={{
              duration: 0.72,
              delay: delay + index * 0.055,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
