import { forwardRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface PortraitFrameProps {
  variant?: 'welcome' | 'about';
  className?: string;
  interactive?: boolean;
}

const PORTRAIT_MODULES = import.meta.glob('../../assets/dishant-portrait.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const RESOLVED_PORTRAIT_SRC = Object.values(PORTRAIT_MODULES)[0] ?? null;

export const PortraitFrame = forwardRef<HTMLDivElement, PortraitFrameProps>(function PortraitFrame(
  { variant = 'welcome', className = '', interactive = true },
  ref
) {
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [7, -7]);
  const rotateY = useTransform(smoothX, [0, 1], [-8, 8]);
  const sheenX = useTransform(smoothX, [0, 1], ['15%', '85%']);
  const sheenY = useTransform(smoothY, [0, 1], ['15%', '85%']);
  const sheenBackground = useMotionTemplate`radial-gradient(circle 220px at ${sheenX} ${sheenY}, rgba(82,123,255,0.22), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const isWelcome = variant === 'welcome';

  return (
    <div
      ref={ref}
      className={`relative select-none ${className}`}
      style={{ perspective: 1200 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={interactive ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        className={`relative overflow-hidden transition-colors duration-500 ${
          isWelcome
            ? 'rounded-[26px] border border-[#F5F3EE]/16 bg-[#131826]/70 p-3 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.88)] backdrop-blur-md sm:p-3.5'
            : 'rounded-[22px] border border-[#111318]/12 bg-[#161922] shadow-[0_28px_70px_-24px_rgba(17,19,24,0.38)]'
        }`}
      >
        {/* Welcome Identity Card Top Header */}
        {isWelcome && (
          <div className="mb-2.5 flex items-center justify-between px-1.5">
            <span className="font-mono-tech text-[10px] font-medium tracking-[0.2em] uppercase text-[#F5F3EE]/85">
              D.H. PAWAR
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#527BFF]/35 bg-[#527BFF]/12 px-2.5 py-0.5 font-mono-tech text-[9px] tracking-[0.16em] uppercase text-[#F5F3EE]/90">
              <span className="h-1.5 w-1.5 rounded-full bg-[#527BFF]" />
              RCPIT · AIML
            </span>
          </div>
        )}

        {/* Aspect wrapper */}
        <div
          className={`relative aspect-[3/4] w-full overflow-hidden ${
            isWelcome ? 'rounded-[18px] border border-[#F5F3EE]/12 bg-[#0F1219]' : ''
          }`}
        >
          {RESOLVED_PORTRAIT_SRC ? (
            <motion.img
              src={RESOLVED_PORTRAIT_SRC}
              alt="Dishant H Pawar — Portrait"
              loading={isWelcome ? 'eager' : 'lazy'}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out"
              animate={{
                scale: isHovered ? 1.045 : 1,
                filter: isHovered ? 'contrast(1.04) saturate(1.02)' : 'contrast(1) saturate(0.96)',
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          ) : (
            /* Editorial Studio Silhouette Artwork Fallback when no photo is placed in public/images/ */
            <div className="relative h-full w-full bg-[#12151C]">
              <svg
                viewBox="0 0 600 800"
                className="h-full w-full"
                role="img"
                aria-label="Dishant H Pawar Editorial Portrait"
              >
                <defs>
                  <radialGradient id={`studioKey-${variant}`} cx="36%" cy="28%" r="65%">
                    <stop offset="0%" stopColor="#F5F3EE" stopOpacity="0.24" />
                    <stop offset="50%" stopColor="#527BFF" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#111318" stopOpacity="0.98" />
                  </radialGradient>
                  <linearGradient id={`rimLight-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F5F3EE" stopOpacity="0.9" />
                    <stop offset="55%" stopColor="#527BFF" stopOpacity="0.72" />
                    <stop offset="100%" stopColor="#527BFF" stopOpacity="0.05" />
                  </linearGradient>
                  <linearGradient id={`bustShade-${variant}`} x1="15%" y1="10%" x2="85%" y2="95%">
                    <stop offset="0%" stopColor="#262B38" />
                    <stop offset="55%" stopColor="#171A22" />
                    <stop offset="100%" stopColor="#0E1015" />
                  </linearGradient>
                  <clipPath id={`frameClip-${variant}`}>
                    <rect width="600" height="800" />
                  </clipPath>
                </defs>

                <g clipPath={`url(#frameClip-${variant})`}>
                  <rect width="600" height="800" fill={`url(#studioKey-${variant})`} />

                  {/* Subtle architectural studio grid */}
                  <g stroke="#F5F3EE" strokeOpacity="0.05" strokeWidth="1">
                    <line x1="150" y1="0" x2="150" y2="800" />
                    <line x1="300" y1="0" x2="300" y2="800" />
                    <line x1="450" y1="0" x2="450" y2="800" />
                    <line x1="0" y1="220" x2="600" y2="220" />
                    <line x1="0" y1="480" x2="600" y2="480" />
                  </g>

                  {/* Soft editorial aperture rings behind subject */}
                  <circle
                    cx="300"
                    cy="320"
                    r="210"
                    fill="none"
                    stroke="#527BFF"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                  <circle
                    cx="300"
                    cy="320"
                    r="268"
                    fill="none"
                    stroke="#F5F3EE"
                    strokeOpacity="0.08"
                    strokeDasharray="4 10"
                    strokeWidth="1"
                  />

                  {/* Sculpted studio bust silhouette */}
                  <path
                    d="M85 805 C95 620, 172 548, 250 526 L262 472 C242 456, 228 424, 224 388 C210 382, 204 358, 208 338 C211 325, 218 320, 222 320 C219 266, 244 205, 304 202 C366 199, 392 258, 386 320 C392 322, 398 329, 399 342 C401 362, 392 383, 378 389 C372 426, 356 458, 336 474 L348 526 C428 548, 505 620, 515 805 Z"
                    fill={`url(#bustShade-${variant})`}
                    stroke={`url(#rimLight-${variant})`}
                    strokeWidth="2.2"
                  />

                  {/* Tailored mock-neck collar detail */}
                  <path
                    d="M242 528 Q300 562 358 528 L345 572 Q300 598 255 572 Z"
                    fill="#1D2230"
                    stroke="#F5F3EE"
                    strokeOpacity="0.22"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M210 564 Q300 620 390 564"
                    fill="none"
                    stroke="#527BFF"
                    strokeOpacity="0.4"
                    strokeWidth="1.4"
                  />

                  {/* Hair & brow sculptural contour */}
                  <path
                    d="M221 312 C214 252, 246 196, 306 194 C368 192, 394 244, 386 308 C374 268, 344 246, 300 248 C258 250, 234 274, 221 312 Z"
                    fill="#111318"
                    stroke="#F5F3EE"
                    strokeOpacity="0.28"
                    strokeWidth="1.2"
                  />

                  {/* Minimalist editorial monogram badge */}
                  <text
                    x="300"
                    y="690"
                    textAnchor="middle"
                    fill="#F5F3EE"
                    fillOpacity="0.72"
                    fontSize="14"
                    letterSpacing="6"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    DHP // AIML
                  </text>
                  <text
                    x="300"
                    y="716"
                    textAnchor="middle"
                    fill="#A1A1AA"
                    fillOpacity="0.58"
                    fontSize="10"
                    letterSpacing="3"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    STUDIO PORTRAIT
                  </text>
                </g>
              </svg>
            </div>
          )}

          {/* Dynamic cursor-tracked studio sheen overlay */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
            style={{
              opacity: isHovered ? 1 : 0,
              background: sheenBackground,
            }}
          />

          {/* Top & bottom editorial vignette */}
          <div
            className={`pointer-events-none absolute inset-0 ${
              isWelcome
                ? 'bg-gradient-to-t from-[#0D1018]/55 via-transparent to-[#0D1018]/15'
                : 'bg-gradient-to-t from-[#111318]/85 via-transparent to-[#111318]/20'
            }`}
          />

          {/* About variant keeps its internal corner registration marks */}
          {!isWelcome && (
            <>
              <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#F5F3EE]/70">
                  D.H.PAWAR
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5F3EE]/15 bg-[#111318]/65 px-2.5 py-0.5 font-mono-tech text-[9px] tracking-[0.16em] uppercase text-[#F5F3EE]/80 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#527BFF]" />
                  RCPIT · AIML
                </span>
              </div>

              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#A1A1AA]">
                    Shirpur · IN
                  </p>
                  <p className="text-xs font-medium tracking-wide text-[#F5F3EE]">
                    Batch 2025–2029
                  </p>
                </div>
                <span className="font-mono-tech text-[10px] text-[#527BFF]">01 / PORTRAIT</span>
              </div>
            </>
          )}
        </div>

        {/* Welcome Identity Card Bottom Footer */}
        {isWelcome && (
          <div className="mt-2.5 flex items-center justify-between border-t border-[#F5F3EE]/10 px-1.5 pt-2.5">
            <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#A1A1AA]">
              SHIRPUR · INDIA
            </span>
            <span className="font-mono-tech text-[10px] font-medium tracking-[0.16em] uppercase text-[#527BFF]">
              BATCH 2025–2029
            </span>
          </div>
        )}
      </motion.div>
    </div>
  );
});
