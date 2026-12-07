import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Eye,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  type CertificationCategory,
  type CertificationRecord,
} from '../../data/certifications';
import { MagneticButton } from '../ui/MagneticButton';
import { SplitTextReveal } from '../ui/SplitTextReveal';

const CATEGORIES: Array<'All' | CertificationCategory> = [
  'All',
  'AI & Machine Learning',
  'Programming & CS',
  'Data & Analytics',
];

export function CertificationsSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | CertificationCategory>('All');
  const [selectedIssuer, setSelectedIssuer] = useState<string>('All');
  const [activeCert, setActiveCert] = useState<CertificationRecord | null>(null);

  const issuers = useMemo(() => {
    const unique = Array.from(new Set(CERTIFICATIONS.map((c) => c.issuer)));
    return ['All', ...unique];
  }, []);

  const filteredCertificates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CERTIFICATIONS.filter((cert) => {
      const matchesCategory = selectedCategory === 'All' || cert.category === selectedCategory;
      const matchesIssuer = selectedIssuer === 'All' || cert.issuer === selectedIssuer;
      const matchesQuery =
        !q ||
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        cert.description.toLowerCase().includes(q) ||
        cert.skills.some((skill) => skill.toLowerCase().includes(q)) ||
        (cert.credentialId?.toLowerCase().includes(q) ?? false);

      return matchesCategory && matchesIssuer && matchesQuery;
    });
  }, [searchQuery, selectedCategory, selectedIssuer]);

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  if (CERTIFICATIONS.length === 0) {
    return null;
  }

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedIssuer('All');
  };

  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-[#F5F3EE] px-5 py-24 text-[#111318] sm:px-10 sm:py-32 lg:px-16"
    >
      <div aria-hidden="true" className="editorial-grain-dark pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-[#111318]/12 pb-6">
          <div>
            <span className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.22em] uppercase text-[#527BFF]">
              <Award className="h-3.5 w-3.5" />
              06 / Credentials
            </span>
            <SplitTextReveal
              as="h2"
              text="Certifications & Achievements"
              className="font-display mt-2 text-[clamp(2rem,4.8vw,4rem)] font-extrabold leading-[0.96] tracking-[-0.03em] text-[#111318]"
            />
            <p className="font-serif-editorial mt-3 text-xl italic text-[#424651] sm:text-2xl">
              Continuous learning. Practical skills. Verified achievements.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[#111318]/12 bg-[#ECE8DF] px-4 py-2 font-mono-tech text-xs tracking-[0.14em] uppercase text-[#111318]">
            <ShieldCheck className="h-4 w-4 text-[#527BFF]" />
            <span>{CERTIFICATIONS.length} Verified Credentials</span>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="mb-10 space-y-4 rounded-3xl border border-[#111318]/10 bg-[#ECE8DF]/75 p-4 backdrop-blur-sm sm:p-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            {/* Search Input */}
            <div className="relative lg:col-span-5">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#5C606A]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, organization, or skill..."
                aria-label="Search certifications"
                className="w-full rounded-full border border-[#111318]/14 bg-[#F5F3EE] py-2.5 pr-10 pl-11 text-sm text-[#111318] placeholder:text-[#5C606A]/70 focus:border-[#527BFF] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#5C606A] hover:bg-[#111318]/10 hover:text-[#111318]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div
              className="flex flex-wrap gap-2 lg:col-span-7 lg:justify-end"
              role="tablist"
              aria-label="Filter certifications by category"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-3.5 py-2 font-mono-tech text-[11px] tracking-[0.12em] uppercase transition-all ${
                      active
                        ? 'bg-[#111318] text-[#F5F3EE]'
                        : 'border border-[#111318]/14 bg-[#F5F3EE]/80 text-[#424651] hover:border-[#111318]/35 hover:text-[#111318]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Issuing Organization Filter Row */}
          <div className="flex flex-wrap items-center gap-2 border-t border-[#111318]/10 pt-3">
            <span className="mr-1 inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#5C606A]">
              <Building2 className="h-3.5 w-3.5 text-[#527BFF]" />
              Issuer:
            </span>
            {issuers.map((issuer) => {
              const active = selectedIssuer === issuer;
              return (
                <button
                  key={issuer}
                  type="button"
                  onClick={() => setSelectedIssuer(issuer)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#527BFF] text-[#F5F3EE]'
                      : 'bg-[#F5F3EE] text-[#424651] hover:bg-[#111318]/10 hover:text-[#111318]'
                  }`}
                >
                  {issuer === 'All' ? 'All Organizations' : issuer}
                </button>
              );
            })}
          </div>
        </div>

        {/* Certification Cards Grid */}
        {filteredCertificates.length === 0 ? (
          <div className="rounded-3xl border border-[#111318]/12 bg-[#ECE8DF]/60 px-6 py-16 text-center">
            <p className="font-display text-xl font-bold text-[#111318]">
              No matching certifications found
            </p>
            <p className="mt-2 text-sm text-[#5C606A]">
              Try adjusting your search query or clearing the active filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-full bg-[#111318] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F5F3EE] uppercase transition-colors hover:bg-[#527BFF]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 gap-7 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredCertificates.map((cert, index) => (
                <motion.article
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col overflow-hidden rounded-[24px] border border-[#111318]/12 bg-[#FFFFFF]/80 shadow-[0_18px_50px_-28px_rgba(17,19,24,0.22)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#527BFF]/60 hover:shadow-[0_28px_65px_-26px_rgba(82,123,255,0.25)]"
                >
                  {/* Certificate Image Preview */}
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    aria-label={`Preview ${cert.title} certificate`}
                    className="relative aspect-[16/11] w-full overflow-hidden border-b border-[#111318]/10 bg-[#111318] text-left focus-visible:outline-2 focus-visible:outline-[#527BFF]"
                  >
                    <img
                      src={cert.imageUrl}
                      alt={`${cert.title} — ${cert.issuer} certificate`}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111318]/70 via-transparent to-[#111318]/15 opacity-75 transition-opacity group-hover:opacity-90" />

                    {/* Top badges */}
                    <div className="pointer-events-none absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#F5F3EE]/20 bg-[#111318]/75 px-3 py-1 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#F5F3EE] backdrop-blur-sm">
                        {cert.category}
                      </span>
                      {cert.credentialId && (
                        <span className="rounded-full border border-[#F5F3EE]/20 bg-[#111318]/75 px-3 py-1 font-mono-tech text-[10px] text-[#A1A1AA] backdrop-blur-sm">
                          ID: {cert.credentialId}
                        </span>
                      )}
                    </div>

                    {/* Hover preview cue */}
                    <div className="pointer-events-none absolute right-4 bottom-4 flex items-center gap-1.5 rounded-full bg-[#F5F3EE] px-3 py-1.5 text-[11px] font-semibold text-[#111318] opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100">
                      <Eye className="h-3.5 w-3.5 text-[#527BFF]" />
                      <span>Preview</span>
                    </div>
                  </button>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium tracking-[0.12em] uppercase text-[#527BFF]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {cert.issuer}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#5C606A]">
                          <Calendar className="h-3.5 w-3.5" />
                          {cert.date}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-xl font-extrabold tracking-tight text-[#111318] sm:text-2xl">
                        {cert.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#424651]">
                        {cert.description}
                      </p>

                      {/* Skills Covered */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {cert.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-[#111318]/12 bg-[#F5F3EE] px-3 py-1 text-xs font-medium text-[#111318]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#111318]/10 pt-5">
                      <MagneticButton
                        onClick={() => setActiveCert(cert)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#F5F3EE] transition-colors hover:bg-[#527BFF]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View Certificate</span>
                      </MagneticButton>

                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#111318]/20 px-4 py-2 text-xs font-semibold text-[#111318] transition-colors hover:border-[#527BFF] hover:text-[#527BFF]"
                        >
                          <span>Verify</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Full-Screen Certificate Preview Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111318]/88 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#F5F3EE]/15 bg-[#111318] text-[#F5F3EE] shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-[#F5F3EE]/10 px-5 py-4 sm:px-7">
                <div className="min-w-0 pr-4">
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#527BFF]">
                    {activeCert.issuer} · {activeCert.date}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="font-display truncate text-lg font-bold text-[#F5F3EE] sm:text-xl"
                  >
                    {activeCert.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F5F3EE]/15 text-[#A1A1AA] transition-colors hover:border-[#527BFF] hover:text-[#F5F3EE]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Certificate Image Stage */}
              <div className="flex-1 overflow-y-auto bg-[#0C0E12] p-4 sm:p-6">
                <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#F5F3EE]/10 bg-[#161922] shadow-xl">
                  <img
                    src={activeCert.imageUrl}
                    alt={`${activeCert.title} full certificate`}
                    className="h-auto w-full object-contain"
                  />
                </div>

                <div className="mx-auto mt-5 max-w-3xl space-y-3">
                  <p className="text-sm leading-relaxed text-[#A1A1AA]">{activeCert.description}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    {activeCert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#F5F3EE]/12 bg-[#161922] px-3 py-1 font-mono-tech text-[11px] text-[#F5F3EE]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Bottom Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F5F3EE]/10 bg-[#111318] px-5 py-4 sm:px-7">
                <span className="font-mono-tech text-[11px] text-[#A1A1AA]">
                  {activeCert.credentialId
                    ? `Credential ID: ${activeCert.credentialId}`
                    : activeCert.category}
                </span>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={activeCert.imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F5F3EE]/20 px-4 py-2 text-xs font-semibold tracking-wider text-[#F5F3EE] uppercase transition-colors hover:border-[#527BFF] hover:bg-[#527BFF]/10"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open in New Tab</span>
                  </a>

                  {activeCert.verificationUrl && (
                    <a
                      href={activeCert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#527BFF] px-5 py-2 text-xs font-semibold tracking-wider text-[#F5F3EE] uppercase transition-colors hover:bg-[#3f68eb]"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>Verify Credential</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
