import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { type GpuCapability } from '../../hooks/useGpuCapability';
import { MagneticButton } from '../ui/MagneticButton';
import { PortraitFrame } from '../ui/PortraitFrame';
import { SplitTextReveal } from '../ui/SplitTextReveal';

const AmbientScene = lazy(() =>
  import('../three/AmbientScene').then((m) => ({ default: m.AmbientScene }))
);

interface WelcomeStageProps {
  gpu: GpuCapability;
  onExploreComplete: () => void;
}

export function WelcomeStage({ gpu, onExploreComplete }: WelcomeStageProps) {
  const [isTransitioning, setIsTransitioning] = useState(false);

  const stageRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const bgTopRef = useRef<HTMLDivElement>(null);
  const bgBottomRef = useRef<HTMLDivElement>(null);
  const copyWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gpu.prefersReducedMotion || gpu.isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (isTransitioning) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      if (bgTopRef.current) {
        gsap.to(bgTopRef.current, {
          x: nx * -28,
          y: ny * -12,
          duration: 1.1,
          ease: 'power2.out',
        });
      }
      if (bgBottomRef.current) {
        gsap.to(bgBottomRef.current, {
          x: nx * 32,
          y: ny * 14,
          duration: 1.1,
          ease: 'power2.out',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [gpu.isMobile, gpu.prefersReducedMotion, isTransitioning]);

  const handleExplore = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    if (gpu.prefersReducedMotion) {
      onExploreComplete();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onExploreComplete();
      },
    });

    if (copyWrapRef.current) {
      tl.to(
        copyWrapRef.current,
        {
          y: -34,
          opacity: 0,
          filter: 'blur(6px)',
          duration: 0.65,
          ease: 'power3.inOut',
        },
        0
      );
    }

    if (bgTopRef.current) {
      tl.to(
        bgTopRef.current,
        {
          xPercent: -22,
          scale: 1.06,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.inOut',
        },
        0
      );
    }

    if (bgBottomRef.current) {
      tl.to(
        bgBottomRef.current,
        {
          xPercent: 22,
          scale: 1.06,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.inOut',
        },
        0
      );
    }

    if (portraitWrapRef.current) {
      tl.to(
        portraitWrapRef.current,
        {
          scale: 1.48,
          rotate: -3.5,
          filter: 'blur(12px)',
          opacity: 0,
          duration: 0.92,
          ease: 'power3.in',
        },
        0.05
      );
    }

    if (stageRef.current) {
      tl.to(
        stageRef.current,
        {
          opacity: 0,
          duration: 0.45,
          ease: 'power2.out',
        },
        0.72
      );
    }
  };

  return (
    <section
      ref={stageRef}
      aria-label="Welcome Experience"
      className="fixed inset-0 z-50 flex min-h-[100dvh] w-full flex-col justify-between overflow-y-auto overflow-x-hidden bg-gradient-to-br from-[#111318] via-[#121622] to-[#0D111C] px-5 py-6 text-[#F5F3EE] sm:px-10 sm:py-8 lg:overflow-hidden lg:px-16"
    >
      {/* Subtle midnight-navy & electric-blue ambient depth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: ['-4%', '4%', '-4%'], y: ['-3%', '4%', '-3%'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-44 left-[20%] h-[36rem] w-[36rem] rounded-full bg-[#1C2A4D]/40 blur-[150px]"
        />
        <motion.div
          animate={{ x: ['4%', '-4%', '4%'], y: ['3%', '-4%', '3%'] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-44 right-[16%] h-[32rem] w-[32rem] rounded-full bg-[#527BFF]/12 blur-[145px]"
        />
      </div>

      {/* 3D Interactive Wireframe Sphere & Connecting Nodes */}
      <Suspense fallback={null}>
        <AmbientScene tier={gpu.tier} isTransitioning={isTransitioning} mode="welcome" />
      </Suspense>

      {/* Subtle architectural texture */}
      <div aria-hidden="true" className="editorial-grain pointer-events-none absolute inset-0 opacity-50" />

      {/* Subtle Background Watermark Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col justify-center overflow-hidden select-none"
      >
        <div
          ref={bgTopRef}
          className="font-hero-heading whitespace-nowrap text-[14vw] font-bold leading-[0.88] tracking-[-0.03em] text-[#F5F3EE]/[0.024] sm:text-[11vw]"
        >
          DISHANT PAWAR · DISHANT PAWAR
        </div>
        <div
          ref={bgBottomRef}
          className="font-hero-heading -ml-20 whitespace-nowrap text-[14vw] font-bold leading-[0.88] tracking-[-0.03em] text-[#527BFF]/[0.03] sm:text-[11vw]"
        >
          ARTIFICIAL INTELLIGENCE · ML
        </div>
      </div>

      {/* Minimal Top Header */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-b border-[#F5F3EE]/10 pb-4"
      >
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#527BFF]" />
          <span className="font-inter text-[11px] font-medium tracking-[0.22em] uppercase text-[#F5F3EE]/85">
            {PROFILE.welcomeEyebrow}
          </span>
        </div>
        <span className="font-inter text-[11px] font-medium tracking-[0.2em] uppercase text-[#A1A1AA]">
          RCPIT · B.TECH AIML
        </span>
      </motion.header>

      {/* Main Split Composition */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 py-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Section — Personal Identity */}
        <div
          ref={copyWrapRef}
          className="order-2 flex flex-col items-start justify-center lg:order-1 lg:col-span-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#F5F3EE]/12 bg-[#F5F3EE]/[0.03] px-3.5 py-1.5 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#527BFF]" />
            <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#D6D8E0]">
              PORTFOLIO EDITION · 2025–2029
            </span>
          </motion.div>

          <h1 className="font-hero-heading text-[clamp(3rem,7.2vw,5.65rem)] font-bold leading-[0.96] tracking-[-0.03em] text-[#F5F3EE]">
            <SplitTextReveal as="span" mode="mount" delay={0.18} text="DISHANT" className="block" />
            <SplitTextReveal
              as="span"
              mode="mount"
              delay={0.3}
              text="PAWAR"
              className="mt-0.5 block text-[#F5F3EE]/90"
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="font-inter mt-5 max-w-lg text-[15.5px] font-normal leading-[1.65] tracking-[0.01em] text-[#B6B9C3] sm:text-[17px]"
          >
            {PROFILE.subtitle}
          </motion.p>

          {/* Explore CTA & Sub-label */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col items-start gap-3"
          >
            <MagneticButton
              onClick={handleExplore}
              disabled={isTransitioning}
              ariaLabel="Explore Dishant Pawar's portfolio"
              className="group relative inline-flex items-center gap-4 rounded-full border border-[#F5F3EE]/25 bg-[#F5F3EE] px-7 py-3.5 text-[13px] font-semibold tracking-[0.14em] text-[#111318] uppercase shadow-[0_18px_45px_-18px_rgba(245,243,238,0.45)] transition-all duration-300 hover:scale-[1.03] hover:border-[#527BFF] hover:shadow-[0_22px_50px_-14px_rgba(82,123,255,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527BFF]"
            >
              <span>Explore</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111318] text-[#F5F3EE] transition-transform duration-300 group-hover:rotate-45 group-hover:bg-[#527BFF]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </MagneticButton>

            <span className="font-mono-tech pl-1 text-[10px] tracking-[0.22em] uppercase text-[#A1A1AA]">
              CLICK TO ENTER EXPERIENCE
            </span>
          </motion.div>
        </div>

        {/* Right Section — Glass Identity Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:justify-end"
        >
          <div
            ref={portraitWrapRef}
            className="relative w-[min(76vw,275px)] sm:w-[310px] md:w-[330px] lg:w-[355px]"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[34px] bg-gradient-to-tr from-[#527BFF]/18 via-transparent to-[#F5F3EE]/10 blur-2xl"
            />
            <PortraitFrame variant="welcome" />
          </div>
        </motion.div>
      </div>

      {/* Minimal 3-Column Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.75, delay: 0.65 }}
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 gap-2 border-t border-[#F5F3EE]/10 pt-4 font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA] sm:grid-cols-3 sm:items-center"
      >
        <span>DISHANT H PAWAR</span>
        <span className="sm:border-x sm:border-[#F5F3EE]/10 sm:text-center">
          INTERACTIVE 3D PORTFOLIO
        </span>
        <span className="text-[#F5F3EE]/75 sm:text-right">SHIRPUR, INDIA</span>
      </motion.footer>
    </section>
  );
}
