import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VirtualShowroom3D } from '@/components/VirtualShowroom3D';
import {
  LIFESTYLE_IMAGES,
  OUTDOOR_IMAGES,
  RED_DIMENSION_IMAGES,
  STUDIO_IMAGES,
  type GalleryImage,
} from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface EditorialChaptersProps {
  onOpenLightbox: (images: GalleryImage[], index: number) => void;
}

export function EditorialChapters({ onOpenLightbox }: EditorialChaptersProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // 03. Red Dimension: Horizontal curtain wipe
      gsap.utils.toArray<HTMLElement>('#red-dimension .reveal-frame').forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, clipPath: 'inset(0% 100% 0% 0%)' },
          {
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.05,
            delay: i * 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          }
        );
      });

      // 04. Studio: Crisp vertical shutter reveal
      gsap.utils.toArray<HTMLElement>('#studio .group').forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, clipPath: 'inset(100% 0% 0% 0%)', scale: 1.04 },
          {
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 0.95,
            delay: (i % 3) * 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        );
      });

      // 05. Outdoor: 3D perspective tilt-up
      gsap.utils.toArray<HTMLElement>('#landscape .group').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 48, rotateX: 8, transformPerspective: 1200 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        );
      });

      // 06. Street Identity: Lateral fashion-film entrance
      gsap.utils.toArray<HTMLElement>('#street-identity .group').forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: i === 0 ? -40 : 32 },
          {
            opacity: 1,
            x: 0,
            duration: 0.95,
            delay: i * 0.06,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.parallax-img').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {/* 03. THE RED DIMENSION */}
      <section
        id="red-dimension"
        className="py-24 md:py-36 bg-[#070708] border-t border-[#242429]"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div>
              <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#9E2A33]">
                03 / 10 &bull; Editorial
              </span>
              <h2 className="font-display text-4xl md:text-6xl text-[#F5F4F0] mt-2">
                The Red Dimension
              </h2>
            </div>
            <p className="text-sm text-[#A1A1AA] max-w-md">
              Crimson studio lighting, narrative tension, and a final shift into cool white light.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <button
              type="button"
              onClick={() => onOpenLightbox(RED_DIMENSION_IMAGES, 0)}
              className="reveal-frame lg:col-span-8 group relative aspect-[3/2] overflow-hidden bg-[#111114] border border-[#242429] hover:border-[#7A1C24] rounded-sm cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
            >
              <img
                src={RED_DIMENSION_IMAGES[0].src}
                alt={RED_DIMENSION_IMAGES[0].title}
                loading="lazy"
                decoding="async"
                className="parallax-img w-full h-[112%] object-cover group-hover:scale-[1.02] transition-transform duration-700"
              />
            </button>

            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {RED_DIMENSION_IMAGES.slice(1, 3).map((img, i) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => onOpenLightbox(RED_DIMENSION_IMAGES, i + 1)}
                  className="group relative aspect-[3/2] overflow-hidden bg-[#111114] border border-[#242429] hover:border-[#7A1C24] rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onOpenLightbox(RED_DIMENSION_IMAGES, 3)}
              className="lg:col-span-12 group relative aspect-[21/9] overflow-hidden bg-[#111114] border border-[#242429] hover:border-[#7A1C24] rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
            >
              <img
                src={RED_DIMENSION_IMAGES[3].src}
                alt={RED_DIMENSION_IMAGES[3].title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
              />
              <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-[#070708]/80 border border-[#242429] text-[11px] font-mono uppercase tracking-[0.2em] text-[#F5F4F0]">
                White Light Contrast
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 04. THE STUDIO (White-Cyclorama Contrast Band) */}
      <section id="studio" className="py-24 md:py-36 bg-[#F4F4F2] text-[#0B0B0D]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14 border-b border-[#0B0B0D]/15 pb-8">
            <div>
              <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#7A1C24]">
                04 / 10 &bull; Studio Sequence
              </span>
              <h2 className="font-display text-4xl md:text-6xl text-[#0B0B0D] mt-2">
                The Studio
              </h2>
            </div>
            <p className="text-sm text-[#0B0B0D]/70 max-w-md">
              Clean white-cyclorama lookbook studies—silhouette, posture, and tailored contrast.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {STUDIO_IMAGES.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={() => onOpenLightbox(STUDIO_IMAGES, idx)}
                className={`group relative overflow-hidden bg-[#EAEAE6] border border-[#0B0B0D]/10 hover:border-[#7A1C24] rounded-sm cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#7A1C24] ${
                  idx === 0 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="aspect-[2/3] w-full overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                  />
                </div>
                <div className="px-4 py-3 flex items-center justify-between text-xs font-mono uppercase tracking-[0.16em] text-[#0B0B0D]/70">
                  <span>{img.title}</span>
                  <span>0{idx + 1}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 05. BEYOND THE LANDSCAPE (Outdoor & Stone) */}
      <section
        id="landscape"
        className="py-24 md:py-36 bg-[#070708] border-t border-[#242429]"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div>
              <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#6B6B73]">
                05 / 10 &bull; Outdoor
              </span>
              <h2 className="font-display text-4xl md:text-6xl text-[#F5F4F0] mt-2">
                Beyond the Landscape
              </h2>
            </div>
            <p className="text-sm text-[#A1A1AA] max-w-md">
              Raw stone crevices, concrete pillars, and open-air portraiture.
            </p>
          </div>

          <div>
            <VirtualShowroom3D
              items={OUTDOOR_IMAGES}
              theme="outdoor"
              onOpenLightbox={onOpenLightbox}
            />
          </div>
        </div>
      </section>

      {/* 06. STREET IDENTITY (Lifestyle) */}
      <section
        id="street-identity"
        className="py-24 md:py-36 bg-[#111114] border-t border-[#242429]"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div>
              <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#9E2A33]">
                06 / 10 &bull; Lifestyle
              </span>
              <h2 className="font-display text-4xl md:text-6xl text-[#F5F4F0] mt-2">
                Street Identity
              </h2>
            </div>
            <p className="text-sm text-[#A1A1AA] max-w-md">
              Natural daylight street fashion, movement, and everyday styling.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <button
              type="button"
              onClick={() => onOpenLightbox(LIFESTYLE_IMAGES, 0)}
              className="lg:col-span-6 group relative aspect-[3/4] overflow-hidden bg-[#070708] border border-[#242429] hover:border-[#7A1C24] rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
            >
              <img
                src={LIFESTYLE_IMAGES[0].src}
                alt={LIFESTYLE_IMAGES[0].title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
              />
            </button>

            <div className="lg:col-span-6 grid grid-cols-2 gap-6">
              {LIFESTYLE_IMAGES.slice(1).map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => onOpenLightbox(LIFESTYLE_IMAGES, idx + 1)}
                  className="group relative aspect-[3/4] overflow-hidden bg-[#070708] border border-[#242429] hover:border-[#7A1C24] rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
