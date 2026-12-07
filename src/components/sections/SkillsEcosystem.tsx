import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Boxes,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Terminal,
} from 'lucide-react';
import { SKILLS, TOOLS_ECOSYSTEM, type SkillItem, type ToolItem } from '../../data/portfolio';
import { SplitTextReveal } from '../ui/SplitTextReveal';

const SKILL_CATEGORIES: Array<'All' | SkillItem['category']> = [
  'All',
  'Programming',
  'Database',
  'Web Development',
];

const TOOL_GROUPS: Array<'All' | ToolItem['group']> = [
  'All',
  'AI & Models',
  'Backend & Data',
  'Deployment',
  'IDE & Workspace',
  'Version Control',
];

function ToolGlyph({ group }: { group: ToolItem['group'] }) {
  switch (group) {
    case 'Version Control':
      return <GitBranch className="h-4 w-4" />;
    case 'IDE & Workspace':
      return <Terminal className="h-4 w-4" />;
    case 'AI & Models':
      return <Cpu className="h-4 w-4" />;
    case 'Backend & Data':
      return <Database className="h-4 w-4" />;
    case 'Deployment':
      return <Cloud className="h-4 w-4" />;
  }
}

function SkillCategoryIcon({ category }: { category: SkillItem['category'] }) {
  switch (category) {
    case 'Programming':
      return <Code2 className="h-4 w-4 text-[#527BFF]" />;
    case 'Database':
      return <Database className="h-4 w-4 text-[#527BFF]" />;
    case 'Web Development':
      return <Globe className="h-4 w-4 text-[#527BFF]" />;
  }
}

function ToolOrbCard({
  tool,
  index,
  isSelected,
  onSelect,
}: {
  tool: ToolItem;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 16, ry: px * 16 });
  };

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      style={{
        perspective: 800,
        animationDelay: `${(index % 5) * 0.65}s`,
      }}
      className="animate-gentle-float group text-left"
    >
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className={`relative flex h-full flex-col justify-between rounded-2xl border p-5 transition-colors duration-300 ${
          isSelected
            ? 'border-[#527BFF] bg-[#191E2A] shadow-[0_16px_45px_-16px_rgba(82,123,255,0.45)]'
            : 'border-[#F5F3EE]/12 bg-[#161922] hover:border-[#527BFF]/55 hover:bg-[#191D28]'
        }`}
      >
        <div className="flex items-center justify-between">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F5F3EE]/12 bg-[#111318] text-[#F5F3EE] transition-colors group-hover:border-[#527BFF]/50 group-hover:text-[#527BFF]"
          >
            <ToolGlyph group={tool.group} />
          </span>
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: tool.accent }}
          />
        </div>

        <div className="mt-6">
          <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#A1A1AA]">
            {tool.group}
          </p>
          <h4 className="font-display mt-1 text-lg font-bold text-[#F5F3EE] transition-colors group-hover:text-[#527BFF]">
            {tool.name}
          </h4>
          <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{tool.role}</p>
        </div>
      </motion.div>
    </motion.button>
  );
}

export function SkillsEcosystem() {
  const [skillFilter, setSkillFilter] = useState<'All' | SkillItem['category']>('All');
  const [toolFilter, setToolFilter] = useState<'All' | ToolItem['group']>('All');
  const [activeSkill, setActiveSkill] = useState<string>(SKILLS[0].name);
  const [selectedTool, setSelectedTool] = useState<ToolItem>(TOOLS_ECOSYSTEM[0]);

  const filteredSkills =
    skillFilter === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === skillFilter);

  const filteredTools =
    toolFilter === 'All'
      ? TOOLS_ECOSYSTEM
      : TOOLS_ECOSYSTEM.filter((tool) => tool.group === toolFilter);

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#111318] px-5 py-24 text-[#F5F3EE] sm:px-10 sm:py-32 lg:px-16"
    >
      <div aria-hidden="true" className="editorial-grain pointer-events-none absolute inset-0 opacity-60" />

      {/* Subtle volumetric light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-32 h-[30rem] w-[30rem] rounded-full bg-[#527BFF]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Act 1: Core Skills */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-[#F5F3EE]/10 pb-6">
          <div>
            <span className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#527BFF]">
              03 / Capabilities
            </span>
            <SplitTextReveal
              as="h2"
              text="TECHNICAL SKILLS"
              className="font-display mt-2 text-[clamp(2.1rem,5vw,4.25rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#F5F3EE]"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter skills by category">
            {SKILL_CATEGORIES.map((category) => {
              const active = skillFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSkillFilter(category)}
                  className={`rounded-full px-4 py-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase transition-all ${
                    active
                      ? 'bg-[#527BFF] text-[#F5F3EE]'
                      : 'border border-[#F5F3EE]/14 text-[#A1A1AA] hover:border-[#F5F3EE]/35 hover:text-[#F5F3EE]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Skills Grid (Animated Kinetic Spectrum — NO invented percentages) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredSkills.map((skill, idx) => {
            const isHovered = activeSkill === skill.name;
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.04 }}
                onMouseEnter={() => setActiveSkill(skill.name)}
                onFocus={() => setActiveSkill(skill.name)}
                tabIndex={0}
                className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 ${
                  isHovered
                    ? 'border-[#527BFF]/70 bg-[#181C26]'
                    : 'border-[#F5F3EE]/10 bg-[#151821] hover:border-[#F5F3EE]/25'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#A1A1AA]">
                    <SkillCategoryIcon category={skill.category} />
                    {skill.category}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#527BFF]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-2xl font-bold text-[#F5F3EE]">
                  {skill.name}
                </h3>
                <p className="mt-2 min-h-[2.5rem] text-xs leading-relaxed text-[#A1A1AA]">
                  {skill.focus}
                </p>

                {/* Animated Progress / Activity Pulse Bars (Visual Indicator without fake %) */}
                <div className="mt-6 flex items-end gap-1.5" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((bar) => {
                    const activeBar = bar <= skill.signalStrength;
                    return (
                      <motion.span
                        key={bar}
                        initial={{ scaleY: 0.25 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.55,
                          delay: 0.1 + bar * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`h-2.5 flex-1 origin-bottom rounded-full transition-all duration-300 ${
                          activeBar
                            ? isHovered
                              ? 'bg-[#527BFF]'
                              : 'bg-[#F5F3EE]/75'
                            : 'bg-[#F5F3EE]/12'
                        }`}
                      />
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Act 2: Tools & Technologies Ecosystem */}
        <div className="mt-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[#F5F3EE]/10 pb-6">
            <div>
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.22em] uppercase text-[#527BFF]">
                <Boxes className="h-3.5 w-3.5" />
                Ecosystem & Workflow
              </span>
              <h3 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#F5F3EE] sm:text-4xl">
                TOOLS &amp; TECHNOLOGIES
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {TOOL_GROUPS.map((group) => {
                const active = toolFilter === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setToolFilter(group)}
                    className={`rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase transition-colors ${
                      active
                        ? 'bg-[#F5F3EE] text-[#111318]'
                        : 'border border-[#F5F3EE]/14 text-[#A1A1AA] hover:border-[#F5F3EE]/35 hover:text-[#F5F3EE]'
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Selected Tool Spotlight Bar */}
          <motion.div
            key={selectedTool.name}
            initial={{ opacity: 0.7, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#F5F3EE]/12 bg-[#161A23] px-6 py-4"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#527BFF]/15 text-[#527BFF]">
                <Layers className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#527BFF]">
                  Selected Node · {selectedTool.group}
                </p>
                <p className="text-sm font-medium text-[#F5F3EE]">
                  <span className="font-display font-bold">{selectedTool.name}</span> — {selectedTool.role}
                </p>
              </div>
            </div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.15em] text-[#A1A1AA]">
              {TOOLS_ECOSYSTEM.length} Ecosystem Tools
            </span>
          </motion.div>

          {/* 3D Floating Constellation Grid */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {filteredTools.map((tool, index) => (
              <ToolOrbCard
                key={tool.name}
                tool={tool}
                index={index}
                isSelected={selectedTool.name === tool.name}
                onSelect={() => setSelectedTool(tool)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
