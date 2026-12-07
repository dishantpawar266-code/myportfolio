import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu, GraduationCap, Users } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { PortraitFrame } from '../ui/PortraitFrame';
import { SplitTextReveal } from '../ui/SplitTextReveal';

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  suffix?: string;
}

function AnimatedCounter({ target, decimals = 0, suffix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1100;

    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setValue(target * eased);
      if (elapsed < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const PILLARS = [
  {
    id: 'degree',
    icon: GraduationCap,
    title: 'B.Tech AIML | 2025–2029',
    subtitle: 'RCPIT, Shirpur',
    detail:
      'Pursuing undergraduate engineering focused on Artificial Intelligence, Machine Learning, algorithms, and software systems.',
  },
  {
    id: 'team',
    icon: Users,
    title: 'Technical Team Member – Data Polaris',
    subtitle: 'Collaborative Student Team',
    detail:
      'Contributing to technical activities, knowledge-sharing sessions, and peer problem-solving within the Data Polaris community.',
  },
  {
    id: 'craft',
    icon: Cpu,
    title: 'Practical AI & Software Craft',
    subtitle: 'Ideas to Working Systems',
    detail:
      'Bridging foundational programming in Python, Java, C, and SQL with usable web platforms that address everyday challenges.',
  },
] as const;

export function AboutSection() {
  const [activePillar, setActivePillar] = useState<string>(PILLARS[0].id);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F5F3EE] px-5 py-24 text-[#111318] sm:px-10 sm:py-32 lg:px-16"
    >
      <div aria-hidden="true" className="editorial-grain-dark pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4 border-b border-[#111318]/12 pb-6">
          <div>
            <span className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#527BFF]">
              02 / Profile
            </span>
            <SplitTextReveal
              as="h2"
              text={PROFILE.aboutHeading}
              className="font-display mt-2 text-[clamp(2.1rem,5vw,4.25rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#111318]"
            />
          </div>
          <span className="font-mono-tech text-xs tracking-[0.16em] uppercase text-[#5C606A]">
            B.Tech AIML · RCPIT, Shirpur
          </span>
        </div>

        {/* Main Editorial Grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-[380px] lg:mx-0">
              <PortraitFrame variant="about" />
              <div className="mt-5 flex items-center justify-between border-t border-[#111318]/12 pt-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#5C606A]">
                <span>{PROFILE.fullName}</span>
                <span className="text-[#527BFF]">2025–2029</span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Bio + Stats + Interactive Timeline Pillars */}
          <div className="lg:col-span-7">
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65 }}
                className="font-serif-editorial text-2xl leading-[1.35] text-[#111318] sm:text-[1.85rem]"
              >
                {PROFILE.aboutParagraphs[0]}
              </motion.p>

              {PROFILE.aboutParagraphs.slice(1).map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: 0.08 * (idx + 1) }}
                  className="text-base leading-relaxed text-[#424651] sm:text-lg"
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Animated Statistics Strip */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-y border-[#111318]/12 py-7 sm:grid-cols-3">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#5C606A]">
                  SSC Score
                </p>
                <p className="font-display mt-1 text-3xl font-extrabold text-[#111318] sm:text-4xl">
                  <AnimatedCounter target={95.6} decimals={2} suffix="%" />
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#5C606A]">
                  HSC Score
                </p>
                <p className="font-display mt-1 text-3xl font-extrabold text-[#111318] sm:text-4xl">
                  <AnimatedCounter target={84.83} decimals={2} suffix="%" />
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#5C606A]">
                  B.Tech Track
                </p>
                <p className="font-display mt-1 text-3xl font-extrabold text-[#527BFF] sm:text-4xl">
                  <AnimatedCounter target={2025} />–<AnimatedCounter target={2029} />
                </p>
              </div>
            </div>

            {/* Interactive Focus Pillars */}
            <div className="mt-10">
              <p className="mb-4 font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#5C606A]">
                Interactive Milestones — Select to inspect
              </p>

              <div className="space-y-3">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  const isSelected = activePillar === pillar.id;
                  return (
                    <motion.button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillar(pillar.id)}
                      onMouseEnter={() => setActivePillar(pillar.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                        isSelected
                          ? 'border-[#527BFF] bg-[#111318] text-[#F5F3EE] shadow-[0_18px_40px_-20px_rgba(17,19,24,0.65)]'
                          : 'border-[#111318]/12 bg-[#ECE8DF]/70 text-[#111318] hover:border-[#111318]/30'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                              isSelected
                                ? 'bg-[#527BFF] text-[#F5F3EE]'
                                : 'bg-[#111318]/8 text-[#111318]'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <h3 className="font-display text-base font-bold sm:text-lg">
                              {pillar.title}
                            </h3>
                            <p
                              className={`font-mono-tech text-[11px] tracking-[0.14em] uppercase ${
                                isSelected ? 'text-[#A1A1AA]' : 'text-[#5C606A]'
                              }`}
                            >
                              {pillar.subtitle}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`mt-1 h-2 w-2 rounded-full transition-colors ${
                            isSelected ? 'bg-[#527BFF]' : 'bg-[#111318]/20'
                          }`}
                        />
                      </div>

                      {isSelected && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          transition={{ duration: 0.28 }}
                          className="mt-3 pl-12 text-sm leading-relaxed text-[#A1A1AA]"
                        >
                          {pillar.detail}
                        </motion.p>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
