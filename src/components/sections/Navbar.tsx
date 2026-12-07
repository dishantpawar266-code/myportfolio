import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, RotateCcw, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onReplayIntro: () => void;
}

export function Navbar({ activeSection, onReplayIntro }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary Navigation"
        className="font-inter fixed top-4 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 items-center justify-between rounded-full border border-[#F5F3EE]/14 bg-[#111318]/82 px-3 py-2 shadow-[0_18px_50px_-15px_rgba(0,0,0,0.65)] backdrop-blur-md sm:px-4"
      >
        {/* Monogram */}
        <button
          type="button"
          onClick={() => scrollTo('home')}
          className="flex items-center gap-2 rounded-full px-2.5 py-1 text-left transition-colors hover:text-[#527BFF]"
        >
          <span className="h-2 w-2 rounded-full bg-[#527BFF]" />
          <span className="font-display text-xs font-bold tracking-[0.12em] uppercase text-[#F5F3EE]">
            DP
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 ${
                    isActive ? 'text-[#F5F3EE]' : 'text-[#A1A1AA] hover:text-[#F5F3EE]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#527BFF]"
                    />
                  )}
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay Welcome Screen"
            className="hidden items-center gap-1.5 rounded-full border border-[#F5F3EE]/12 px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#A1A1AA] transition-colors hover:border-[#527BFF] hover:text-[#F5F3EE] sm:inline-flex"
          >
            <RotateCcw className="h-3 w-3" />
            Intro
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F3EE]/15 text-[#F5F3EE] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-40 rounded-3xl border border-[#F5F3EE]/15 bg-[#111318]/95 p-5 shadow-2xl backdrop-blur-lg md:hidden"
          >
            <ul className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollTo(item.id)}
                      className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#527BFF] text-[#F5F3EE]'
                          : 'text-[#A1A1AA] hover:bg-[#F5F3EE]/5 hover:text-[#F5F3EE]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-tech text-[10px] uppercase opacity-70">
                        {isActive ? 'Active' : 'Go'}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReplayIntro();
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-[#F5F3EE]/15 py-2.5 font-mono-tech text-xs tracking-[0.14em] uppercase text-[#F5F3EE]/80"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Welcome Intro
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
