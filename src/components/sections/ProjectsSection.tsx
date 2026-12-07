import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Github,
  Layers,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../../data/portfolio';
import { MagneticButton } from '../ui/MagneticButton';
import { SplitTextReveal } from '../ui/SplitTextReveal';

function CampusThumbnail({ isHovered }: { isHovered: boolean }) {
  const [role, setRole] = useState<'Student' | 'Faculty' | 'Clubs'>('Student');

  const roleSummary = {
    Student: ['Notes Sharing', 'Doubt Management', 'Study Planning'],
    Faculty: ['Assignments', 'Quizzes', 'Notices'],
    Clubs: ['Announcements', 'Events', 'Community'],
  }[role];

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#141720] p-5 text-[#F5F3EE] sm:p-7">
      <div className="flex items-center justify-between">
        <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#527BFF]">
          Multi-Role Architecture
        </span>
        <div className="flex gap-1 rounded-full border border-[#F5F3EE]/12 bg-[#111318] p-1">
          {(['Student', 'Faculty', 'Clubs'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setRole(tab);
              }}
              className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-wider transition-colors ${
                role === tab ? 'bg-[#527BFF] text-[#F5F3EE]' : 'text-[#A1A1AA] hover:text-[#F5F3EE]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Stylized editorial dashboard schematic */}
      <motion.div
        animate={{ y: isHovered ? -4 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="my-4 rounded-xl border border-[#F5F3EE]/12 bg-[#1A1F2B] p-4 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#F5F3EE]/10 pb-2.5">
          <span className="font-display text-xs font-bold tracking-wide text-[#F5F3EE]">
            {role} Workspace
          </span>
          <span className="h-2 w-2 rounded-full bg-[#527BFF]" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {roleSummary.map((item) => (
            <div
              key={item}
              className="rounded-lg border border-[#F5F3EE]/10 bg-[#111318]/80 px-2.5 py-2.5"
            >
              <span className="block h-1 w-6 rounded-full bg-[#527BFF]/80" />
              <p className="mt-2 text-[11px] font-medium leading-tight text-[#F5F3EE]/90">
                {item}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.15em] text-[#A1A1AA]">
        <span>7 Integrated Modules</span>
        <span>CampusConnect v1</span>
      </div>
    </div>
  );
}

function PatientThumbnail({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#151821] p-5 text-[#F5F3EE] sm:p-7">
      <div className="flex items-center justify-between">
        <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#527BFF]">
          Structured Intake Flow
        </span>
        <ShieldCheck className="h-4 w-4 text-[#527BFF]" />
      </div>

      <motion.div
        animate={{ scale: isHovered ? 1.02 : 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="my-4 space-y-2.5 rounded-xl border border-[#F5F3EE]/12 bg-[#1A1F2B] p-4"
      >
        {[
          { step: '01', label: 'Patient Identity & Demographics', status: 'Validated' },
          { step: '02', label: 'Clinical Intake & Contact Capture', status: 'Indexed' },
          { step: '03', label: 'Unified Digital Record Lookup', status: 'Stored' },
        ].map((row) => (
          <div
            key={row.step}
            className="flex items-center justify-between rounded-lg border border-[#F5F3EE]/8 bg-[#111318]/80 px-3 py-2"
          >
            <div className="flex items-center gap-2.5">
              <span className="font-mono-tech text-[10px] text-[#527BFF]">{row.step}</span>
              <span className="text-xs font-medium text-[#F5F3EE]/90">{row.label}</span>
            </div>
            <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[#A1A1AA]">
              {row.status}
            </span>
          </div>
        ))}
      </motion.div>

      <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.15em] text-[#A1A1AA]">
        <span>Digital Record Management</span>
        <span>Zero Paper Bottleneck</span>
      </div>
    </div>
  );
}

function PlanMitraThumbnail({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#141720] p-5 text-[#F5F3EE] sm:p-7">
      <div className="flex items-center justify-between">
        <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#527BFF]">
          Daily Cadence &amp; Goals
        </span>
        <CalendarCheck className="h-4 w-4 text-[#527BFF]" />
      </div>

      <motion.div
        animate={{ y: isHovered ? -4 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="my-4 grid grid-cols-5 gap-3 rounded-xl border border-[#F5F3EE]/12 bg-[#1A1F2B] p-4"
      >
        <div className="col-span-3 space-y-2">
          <div className="flex items-center gap-2 rounded-lg bg-[#111318]/85 px-2.5 py-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#527BFF]" />
            <span className="text-[11px] text-[#F5F3EE]">Morning Deep Work Block</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-[#111318]/85 px-2.5 py-2">
            <ClipboardList className="h-3.5 w-3.5 text-[#A1A1AA]" />
            <span className="text-[11px] text-[#F5F3EE]/85">ML Lab &amp; Code Review</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-[#111318]/85 px-2.5 py-2">
            <Layers className="h-3.5 w-3.5 text-[#527BFF]" />
            <span className="text-[11px] text-[#F5F3EE]/85">Weekly Goal Alignment</span>
          </div>
        </div>
        <div className="col-span-2 flex flex-col items-center justify-center rounded-lg border border-[#F5F3EE]/10 bg-[#111318]/70 p-2 text-center">
          <span className="font-display text-xl font-bold text-[#F5F3EE]">Plan</span>
          <span className="font-serif-editorial text-lg italic text-[#527BFF]">Mitra</span>
          <span className="mt-1 font-mono-tech text-[9px] uppercase tracking-wider text-[#A1A1AA]">
            Focus OS
          </span>
        </div>
      </motion.div>

      <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.15em] text-[#A1A1AA]">
        <span>Tasks · Schedules · Goals</span>
        <span>Productivity Suite</span>
      </div>
    </div>
  );
}

function ProjectVisual({ project, isHovered }: { project: ProjectItem; isHovered: boolean }) {
  switch (project.previewTheme) {
    case 'campus':
      return <CampusThumbnail isHovered={isHovered} />;
    case 'patient':
      return <PatientThumbnail isHovered={isHovered} />;
    case 'planmitra':
      return <PlanMitraThumbnail isHovered={isHovered} />;
  }
}

export function ProjectsSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#F5F3EE] px-5 py-24 text-[#111318] sm:px-10 sm:py-32 lg:px-16"
    >
      <div aria-hidden="true" className="editorial-grain-dark pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-[#111318]/12 pb-6">
          <div>
            <span className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#527BFF]">
              04 / Selected Work
            </span>
            <SplitTextReveal
              as="h2"
              text="FEATURED PROJECTS"
              className="font-display mt-2 text-[clamp(2.1rem,5vw,4.25rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#111318]"
            />
          </div>

          <MagneticButton
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#111318]/20 px-5 py-2.5 font-mono-tech text-[11px] font-medium tracking-[0.14em] uppercase text-[#111318] transition-colors hover:border-[#527BFF] hover:bg-[#527BFF] hover:text-[#F5F3EE]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        {/* Editorial Project Cards */}
        <div className="space-y-10">
          {PROJECTS.map((project, idx) => {
            const isHovered = hoveredId === project.id;
            const isReversed = idx % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                data-cursor="view"
                className="group grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#111318]/12 bg-[#ECE8DF]/75 transition-all duration-500 hover:border-[#527BFF]/55 hover:bg-[#FFFFFF] hover:shadow-[0_32px_80px_-28px_rgba(17,19,24,0.22)] lg:grid-cols-12"
              >
                {/* Interactive Preview Thumbnail */}
                <div
                  className={`min-h-[280px] overflow-hidden sm:min-h-[330px] lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ProjectVisual project={project} isHovered={isHovered} />
                </div>

                {/* Project Copy & Controls */}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-9 lg:col-span-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs tracking-[0.18em] uppercase text-[#527BFF]">
                        Project {project.number} · {project.category}
                      </span>
                      <span className="font-mono-tech text-xs text-[#5C606A]">
                        0{idx + 1} / 0{PROJECTS.length}
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-2xl font-extrabold tracking-tight text-[#111318] sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="font-serif-editorial text-lg italic text-[#424651]">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#424651] sm:text-base">
                      {project.description}
                    </p>

                    {/* Features highlight */}
                    <div className="mt-5">
                      <p className="mb-2 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#5C606A]">
                        Key Capabilities
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.features.map((feat) => (
                          <span
                            key={feat}
                            className="rounded-full border border-[#111318]/12 bg-[#F5F3EE] px-3 py-1 text-xs font-medium text-[#111318]"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer Tags & Action */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#111318]/10 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-tech text-[10px] tracking-[0.1em] uppercase text-[#5C606A]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#111318]/20 px-4 py-2 text-xs font-semibold text-[#111318] transition-colors hover:border-[#111318] hover:bg-[#111318] hover:text-[#F5F3EE]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#527BFF] px-4 py-2 text-xs font-semibold text-[#F5F3EE] transition-colors hover:bg-[#3f68eb]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-4 py-2 text-xs font-semibold tracking-wider text-[#F5F3EE] uppercase transition-colors hover:bg-[#527BFF]"
                      >
                        <span>Inspect Overview</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Inspection Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111318]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="relative max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#F5F3EE]/15 bg-[#111318] p-6 text-[#F5F3EE] shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F3EE]/15 text-[#A1A1AA] transition-colors hover:border-[#527BFF] hover:text-[#F5F3EE]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono-tech text-xs tracking-[0.18em] uppercase text-[#527BFF]">
                Project {selectedProject.number} · {selectedProject.category}
              </span>
              <h3
                id="modal-project-title"
                className="font-display mt-2 text-2xl font-extrabold sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="font-serif-editorial text-lg italic text-[#A1A1AA]">
                {selectedProject.subtitle}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#F5F3EE]/85 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6 rounded-2xl border border-[#F5F3EE]/10 bg-[#171B24] p-5">
                <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#527BFF]">
                  Included Features &amp; Scope
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedProject.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-sm text-[#F5F3EE]/90">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#527BFF]" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EE]/10 pt-5">
                <p className="font-mono-tech text-[11px] text-[#A1A1AA]">
                  {selectedProject.githubUrl || selectedProject.liveUrl
                    ? 'Verified links available'
                    : 'Project source & walkthrough available via GitHub or direct contact'}
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#527BFF] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F5F3EE] uppercase transition-colors hover:bg-[#3f68eb]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  <a
                    href={selectedProject.githubUrl ?? PROFILE.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
                      selectedProject.liveUrl
                        ? 'border border-[#F5F3EE]/20 text-[#F5F3EE] hover:border-[#527BFF] hover:bg-[#527BFF]/10'
                        : 'bg-[#527BFF] text-[#F5F3EE] hover:bg-[#3f68eb]'
                    }`}
                  >
                    <Github className="h-4 w-4" />
                    <span>{selectedProject.githubUrl ? 'View Repository' : 'Visit GitHub'}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
