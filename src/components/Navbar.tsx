import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CHAPTERS } from '@/data/portfolio';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState<(typeof CHAPTERS)[number]>(CHAPTERS[0]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const found = CHAPTERS.find((c) => c.id === entry.target.id);
            if (found) setActiveChapter(found);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    CHAPTERS.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const jumpTo = (id: string) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-500 ${
          scrolled
            ? 'bg-[#070708]/85 backdrop-blur-md border-b border-[#242429]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <a
            href="#awakening"
            className="font-display text-lg md:text-xl tracking-[0.18em] text-[#F5F4F0] uppercase focus-visible:outline-2 focus-visible:outline-[#9E2A33] focus-visible:outline-offset-4"
          >
            MARKANDEYAN
          </a>

          <div className="hidden md:flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] uppercase text-[#A1A1AA]">
            <span className="text-[#9E2A33]">{activeChapter.num}</span>
            <span>/</span>
            <span className="text-[#F5F4F0]">{activeChapter.title}</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="#casting-dossier"
              className="hidden sm:inline-block text-xs tracking-[0.22em] uppercase text-[#A1A1AA] hover:text-[#F5F4F0] transition-colors focus-visible:outline-2 focus-visible:outline-[#9E2A33] focus-visible:outline-offset-4"
            >
              Casting
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open chapter index"
              className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase text-[#F5F4F0] border border-[#242429] hover:border-[#7A1C24] px-3.5 py-2 rounded-sm bg-[#111114]/80 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33] focus-visible:outline-offset-2"
            >
              <Menu className="w-3.5 h-3.5" />
              <span>Index</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#070708]/95 backdrop-blur-lg flex flex-col justify-between p-6 md:p-12 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio Chapter Index"
          >
            <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between border-b border-[#242429] pb-6">
              <span className="text-xs tracking-[0.28em] uppercase text-[#A1A1AA]">
                Beyond the Frame — Chapters
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close chapter index"
                className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#F5F4F0] hover:text-[#9E2A33] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33] focus-visible:outline-offset-4"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="max-w-[1440px] w-full mx-auto my-8 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4">
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpTo(ch.id)}
                  className="group flex items-baseline gap-5 text-left py-3 border-b border-[#242429]/60 hover:border-[#7A1C24] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
                >
                  <span className="font-mono text-xs text-[#6B6B73] group-hover:text-[#9E2A33] transition-colors">
                    {ch.num}
                  </span>
                  <span className="font-display text-2xl md:text-4xl text-[#F5F4F0] group-hover:translate-x-2 transition-transform duration-300">
                    {ch.title}
                  </span>
                </button>
              ))}
            </nav>

            <div className="max-w-[1440px] w-full mx-auto pt-4 flex flex-wrap justify-between gap-4 text-xs tracking-[0.2em] uppercase text-[#6B6B73]">
              <span>MARKANDEYAN</span>
              <span>Represented by AURAXFASHION</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
