import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { BookOpen, Compass, Sparkles, Users } from 'lucide-react';
import { EDUCATION, EXPERIENCE, INTERESTS } from '../../data/portfolio';
import { SplitTextReveal } from '../ui/SplitTextReveal';

function ScoreCounter({ value, suffix = '%' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1000;

    const frame = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toFixed(2)}
      {suffix}
    </span>
  );
}

export function ExperienceEducation() {
  const [activeInterest, setActiveInterest] = useState<string>(INTERESTS[0].title);

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#111318] px-5 py-24 text-[#F5F3EE] sm:px-10 sm:py-32 lg:px-16"
    >
        <div aria-hidden="true" className="editorial-grain pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative z-10 mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-16 flex flex-wrap items-end justify-between gap-6 border-b border-[#F5F3EE]/10 pb-6">
            <div>
              <span className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#527BFF]">
                05 / Journey &amp; Involvement
              </span>
              <SplitTextReveal
                as="h2"
                text="EDUCATION & EXPERIENCE"
                className="font-display mt-2 text-[clamp(2.1rem,5vw,4.25rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#F5F3EE]"
              />
            </div>
            <span className="font-mono-tech text-xs tracking-[0.16em] uppercase text-[#A1A1AA]">
              Academic Foundation · Technical Team
            </span>
          </div>

          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Education Timeline */}
            <div className="lg:col-span-6">
              <div className="mb-8 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#527BFF]/15 text-[#527BFF]">
                  <BookOpen className="h-4 w-4" />
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight">Education</h3>
              </div>

              <div className="relative space-y-6 border-l border-[#F5F3EE]/14 pl-6 sm:pl-8">
                {EDUCATION.map((edu, index) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, delay: index * 0.08 }}
                    className="relative rounded-2xl border border-[#F5F3EE]/10 bg-[#161922] p-6 transition-colors hover:border-[#527BFF]/50"
                  >
                    {/* Timeline dot */}
                    <span className="absolute top-7 -left-[1.95rem] h-3 w-3 rounded-full border-2 border-[#111318] bg-[#527BFF] sm:-left-[2.45rem]" />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-[#527BFF]/35 bg-[#527BFF]/10 px-3 py-1 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#527BFF]">
                        {edu.period}
                      </span>

                      {typeof edu.metricValue === 'number' && (
                        <span className="font-display text-2xl font-extrabold text-[#F5F3EE]">
                          <ScoreCounter value={edu.metricValue} suffix={edu.metricSuffix} />
                        </span>
                      )}
                    </div>

                    <h4 className="font-display mt-4 text-lg font-bold text-[#F5F3EE] sm:text-xl">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[#A1A1AA]">{edu.institution}</p>
                    <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]/90">
                      {edu.highlight}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Experience Timeline */}
            <div className="lg:col-span-6">
              <div className="mb-8 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#527BFF]/15 text-[#527BFF]">
                  <Users className="h-4 w-4" />
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight">
                  Team Involvement
                </h3>
              </div>

              <div className="relative space-y-6 border-l border-[#F5F3EE]/14 pl-6 sm:pl-8">
                {EXPERIENCE.map((exp) => (
                  <motion.div
                    key={exp.organization}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55 }}
                    className="relative rounded-2xl border border-[#F5F3EE]/10 bg-[#161922] p-6 sm:p-7"
                  >
                    <span className="absolute top-7 -left-[1.95rem] h-3 w-3 rounded-full border-2 border-[#111318] bg-[#F5F3EE] sm:-left-[2.45rem]" />

                    <span className="inline-block rounded-full border border-[#F5F3EE]/15 bg-[#F5F3EE]/5 px-3 py-1 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#A1A1AA]">
                      {exp.engagementType}
                    </span>

                    <h4 className="font-display mt-4 text-2xl font-extrabold text-[#F5F3EE]">
                      {exp.role}
                    </h4>
                    <p className="font-serif-editorial text-xl italic text-[#527BFF]">
                      {exp.organization}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{exp.summary}</p>

                    <div className="mt-6 border-t border-[#F5F3EE]/10 pt-5">
                      <p className="mb-3 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#A1A1AA]">
                        Key Contributions &amp; Activities
                      </p>
                      <ul className="space-y-2.5">
                        {exp.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-[#F5F3EE]/90"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#527BFF]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Interests Constellation */}
          <div className="mt-24 border-t border-[#F5F3EE]/10 pt-16">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.22em] uppercase text-[#527BFF]">
                  <Compass className="h-3.5 w-3.5" />
                  Curiosity &amp; Focus Areas
                </span>
                <h3 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#F5F3EE] sm:text-4xl">
                  AREAS OF INTEREST
                </h3>
              </div>

              <span className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#A1A1AA]">
                <Sparkles className="h-3.5 w-3.5 text-[#527BFF]" />
                Hover or select an interest
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {INTERESTS.map((interest, idx) => {
                const isSelected = activeInterest === interest.title;
                return (
                  <motion.button
                    key={interest.title}
                    type="button"
                    onMouseEnter={() => setActiveInterest(interest.title)}
                    onClick={() => setActiveInterest(interest.title)}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.04 }}
                    whileHover={{ y: -4 }}
                    className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 ${
                      isSelected
                        ? 'border-[#527BFF] bg-[#191E2A] shadow-[0_18px_45px_-22px_rgba(82,123,255,0.55)]'
                        : 'border-[#F5F3EE]/10 bg-[#151821] hover:border-[#F5F3EE]/25'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#527BFF]">
                        {interest.code}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isSelected ? 'bg-[#527BFF]' : 'bg-[#F5F3EE]/20'
                        }`}
                      />
                    </div>
                    <div className="mt-5">
                      <h4 className="font-display text-lg font-bold text-[#F5F3EE]">
                        {interest.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                        {interest.caption}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
  );
}
