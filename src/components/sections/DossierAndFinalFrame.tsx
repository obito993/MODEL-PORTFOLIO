import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import Magnet from '@/components/Magnet';
import { ModelProfile } from '@/components/ModelProfile';
import { ConnectSection } from '@/components/sections/ConnectSection';
import { SOCIAL_AND_BOOKING } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function DossierAndFinalFrame() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.dossier-row',
        { opacity: 0, x: 24 },
        {
          opacity: 1,
          x: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: { trigger: '#casting-dossier', start: 'top 78%', once: true },
        }
      );

      gsap.fromTo(
        '.final-reveal',
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: '#final-frame', start: 'top 80%', once: true },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {/* 09. THE CASTING DOSSIER */}
      <section
        id="casting-dossier"
        className="py-24 md:py-36 bg-[#070708] border-t border-[#242429]"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="mb-14">
            <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#6B6B73]">
              09 / 10 &bull; Model Profile
            </span>
            <h2 className="font-display text-4xl md:text-6xl text-[#F5F4F0] mt-2">
              The Casting Dossier
            </h2>
          </div>

          <ModelProfile />
        </div>
      </section>

      {/* 10. THE FINAL FRAME */}
      <footer
        id="final-frame"
        className="py-24 md:py-36 bg-[#111114] border-t border-[#242429]"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="final-reveal lg:col-span-5 space-y-6">
              <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#9E2A33]">
                10 / 10 &bull; The Final Frame
              </span>
              <h2 className="font-display text-4xl md:text-6xl text-[#F5F4F0]">
                {SOCIAL_AND_BOOKING.instagramHandle}
              </h2>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Represented by <span className="text-[#F5F4F0]">{SOCIAL_AND_BOOKING.agencyName}</span>.
                For bookings and creative collaborations, connect via Instagram.
              </p>

              <div className="pt-2">
                <Magnet padding={40} magnetStrength={2.5}>
                  <a
                    href={SOCIAL_AND_BOOKING.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-sm bg-[#7A1C24] hover:bg-[#9E2A33] text-xs tracking-[0.22em] uppercase text-[#F5F4F0] transition-colors focus-visible:outline-2 focus-visible:outline-[#F5F4F0] focus-visible:outline-offset-4"
                  >
                    <span>Open Instagram</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </Magnet>
              </div>
            </div>

            <div className="final-reveal lg:col-span-7">
              <a
                href={SOCIAL_AND_BOOKING.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="block overflow-hidden rounded-sm border border-[#242429] hover:border-[#7A1C24] transition-colors bg-[#070708]"
              >
                <img
                  src={SOCIAL_AND_BOOKING.instagramPreview}
                  alt="Instagram profile preview — @themarkandeyan"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain"
                />
              </a>
            </div>
          </div>

          <div className="mt-20 pt-8 border-t border-[#242429] flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between gap-4 text-xs font-mono uppercase tracking-[0.2em] text-[#A1A1AA]">
            <span>MARKANDEYAN — BEYOND THE FRAME</span>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={SOCIAL_AND_BOOKING.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#F5F4F0] hover:text-[#9E2A33] transition-colors"
              >
                {SOCIAL_AND_BOOKING.instagramHandle}
              </a>
              <span>Agency: {SOCIAL_AND_BOOKING.agencyName}</span>
              <span className="text-[#6B6B73]">Phone: Unpublished</span>
              <span className="text-[#6B6B73]">Email: Unpublished</span>
            </div>
          </div>
        </div>
      </footer>
      <ConnectSection />
    </div>
  );
}
