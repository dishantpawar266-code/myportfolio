import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { type GpuCapability } from '../../hooks/useGpuCapability';
import { NeuralLattice } from '../three/NeuralLattice';
import { MagneticButton } from '../ui/MagneticButton';
import { SplitTextReveal } from '../ui/SplitTextReveal';

interface HeroEditorialProps {
  gpu: GpuCapability;
}

const HERO_HIGHLIGHTS = [
  {
    number: '01',
    title: 'ARTIFICIAL INTELLIGENCE & MACHINE LEARNING',
    caption: 'Designing data-driven models, intelligent workflows, and practical AI systems.',
  },
  {
    number: '02',
    title: 'SOFTWARE DEVELOPMENT',
    caption: 'Building clean, structured web applications and reliable database-backed tools.',
  },
  {
    number: '03',
    title: 'PROBLEM SOLVING & INNOVATION',
    caption: 'Translating everyday academic and real-world challenges into working code.',
  },
] as const;

export function HeroEditorial({ gpu }: HeroEditorialProps) {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[#111318] px-5 pt-28 pb-12 text-[#F5F3EE] sm:px-10 sm:pt-32 lg:px-16"
    >
      {/* Subtle dark editorial gradient atmosphere & hairlines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 right-[8%] h-[34rem] w-[34rem] rounded-full bg-[#527BFF]/[0.09] blur-[150px]" />
        <div className="absolute bottom-[-12rem] left-[10%] h-[28rem] w-[28rem] rounded-full bg-[#F5F3EE]/[0.035] blur-[140px]" />
      </div>
      <div aria-hidden="true" className="editorial-grain pointer-events-none absolute inset-0 opacity-55" />

      {/* Main Split Composition */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 py-6 lg:grid-cols-12 lg:gap-14">
        {/* Left: Editorial Copy & CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#F5F3EE]/12 bg-[#F5F3EE]/[0.03] px-4 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#527BFF]" />
            <span className="font-inter text-[11px] font-medium tracking-[0.16em] uppercase text-[#E2E0DB]/85">
              AI &amp; MACHINE LEARNING STUDENT | DEVELOPER
            </span>
          </motion.div>

          <h1 className="font-hero-heading text-[36px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#F5F3EE] sm:text-[46px] sm:leading-[1.1] md:text-[52px] lg:text-[56px] lg:leading-[1.08] xl:text-[60px]">
            <SplitTextReveal
              as="span"
              mode="mount"
              delay={0.08}
              text="BUILDING WITH INTELLIGENCE."
              className="block"
            />
            <SplitTextReveal
              as="span"
              mode="mount"
              delay={0.22}
              text="INNOVATING WITH TECHNOLOGY."
              className="mt-1.5 block text-[#F5F3EE]/90"
            />
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="font-inter mt-7 max-w-[56ch] space-y-4 text-[15.5px] font-normal leading-[1.7] text-[#B8BBC4] sm:text-[16.5px] lg:text-[17.5px]"
          >
            <p className="text-[#D4D6DC]">
              I&apos;m <span className="font-medium text-[#F5F3EE]">Dishant H. Pawar</span>, an AI
              &amp; Machine Learning student and developer passionate about Artificial Intelligence,
              intelligent systems, and modern software development.
            </p>
            <p>
              I enjoy exploring emerging technologies, solving problems, and developing practical
              solutions through code.
            </p>
          </motion.div>

          {/* Primary & Secondary CTAs + Compact GitHub Link */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-inter mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <MagneticButton
              onClick={() => scrollToSection('projects')}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#527BFF] px-6 py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase text-[#F5F3EE] shadow-[0_12px_30px_-10px_rgba(82,123,255,0.5)] transition-colors hover:bg-[#3f68eb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527BFF]"
            >
              <span>EXPLORE PROJECTS</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={`${import.meta.env.BASE_URL}Dishant_H_Pawar_Resume.pdf`}
              download="Dishant_H_Pawar_Resume.pdf"
              ariaLabel="Download Dishant H. Pawar Resume PDF"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F5F3EE]/18 bg-[#F5F3EE]/[0.03] px-6 py-3.5 text-[13px] font-medium tracking-[0.06em] uppercase text-[#F5F3EE] transition-colors hover:border-[#527BFF] hover:bg-[#527BFF]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527BFF]"
            >
              <span>DOWNLOAD RESUME</span>
              <Download className="h-3.5 w-3.5 text-[#527BFF]" />
            </MagneticButton>

            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-2.5 py-2 text-[13px] font-medium tracking-[0.04em] text-[#B8BBC4] transition-colors hover:text-[#F5F3EE]"
            >
              <Github className="h-4 w-4 text-[#527BFF] transition-transform duration-300 group-hover:scale-110" />
              <span className="border-b border-transparent group-hover:border-[#527BFF]">
                GitHub
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        {/* Right: Abstract AI Neural-Network Visualization */}
        <div className="lg:col-span-5">
          <NeuralLattice prefersReducedMotion={gpu.prefersReducedMotion} />
        </div>
      </div>

      {/* Bottom 3-Column Professional Highlights + Subtle Scroll Prompt */}
      <div className="relative z-10 mx-auto mt-10 w-full max-w-7xl">
        <div className="grid grid-cols-1 gap-4 border-t border-[#F5F3EE]/12 pt-8 md:grid-cols-3 md:gap-6">
          {HERO_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-2xl border border-[#F5F3EE]/10 bg-[#151821]/65 p-5 transition-colors duration-300 hover:border-[#527BFF]/55"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs font-medium tracking-[0.18em] text-[#527BFF]">
                  {item.number}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#F5F3EE]/20 transition-colors group-hover:bg-[#527BFF]" />
              </div>
              <h2 className="font-hero-heading mt-3 text-[14px] font-semibold tracking-[0.04em] text-[#F5F3EE] sm:text-[15px]">
                {item.title}
              </h2>
              <p className="font-inter mt-2 text-[13px] font-normal leading-[1.6] text-[#A1A1AA]">
                {item.caption}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-[#F5F3EE]/8 pt-5">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="group inline-flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#A1A1AA] transition-colors hover:text-[#F5F3EE]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F3EE]/15 transition-transform duration-300 group-hover:translate-y-1 group-hover:border-[#527BFF]">
              <ArrowDown className="h-3.5 w-3.5 text-[#527BFF]" />
            </span>
            <span>Continue to About</span>
          </button>

          <span className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#A1A1AA]">
            01 / 07
          </span>
        </div>
      </div>
    </section>
  );
}
