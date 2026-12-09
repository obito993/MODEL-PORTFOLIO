import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import SplitText from '@/components/SplitText';
import BlurText from '@/components/BlurText';
import Magnet from '@/components/Magnet';
import { HERO_PORTRAIT } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function AwakeningHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !imgRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Opening emergence (GPU-composited opacity + scale only)
      gsap.fromTo(
        imgRef.current,
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 0.95, duration: 1.1, ease: 'power3.out' }
      );

      // 2. Scroll-linked camera push-in
      gsap.to(imgRef.current, {
        scale: 1.12,
        y: 50,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        y: -40,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="awakening"
      className="relative min-h-[100svh] w-full bg-[#070708] overflow-hidden flex flex-col justify-end pb-14 md:pb-20 pt-24"
    >
      {/* Hero Spotlight Portrait */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          ref={imgRef}
          src={HERO_PORTRAIT.src}
          alt="MARKANDEYAN — Spotlight Portrait"
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-contain object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, transparent 20%, rgba(7,7,8,0.68) 66%, #070708 94%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#070708] via-[#070708]/80 to-transparent" />
      </div>

      {/* Editorial Title Overlay */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-10 flex flex-col items-center text-center gap-4"
      >
        <span className="font-mono text-[11px] tracking-[0.32em] uppercase text-[#A1A1AA]">
          01 / 10 &bull; AURAXFASHION
        </span>

        <SplitText
          text="MARKANDEYAN"
          tag="h1"
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] font-normal tracking-[-0.02em] leading-[0.92] text-[#F5F4F0]"
          delay={35}
          duration={1.0}
          effect="rise"
          trigger="load"
        />

        <BlurText
          text="BEYOND THE FRAME"
          delay={60}
          animateBy="letters"
          direction="bottom"
          trigger="load"
          className="text-xs sm:text-sm tracking-[0.35em] uppercase text-[#A1A1AA] justify-center"
        />

        <div className="pt-6">
          <Magnet padding={50} magnetStrength={2.5}>
            <a
              href="#infinite-gallery"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-sm border border-[#242429] hover:border-[#7A1C24] bg-[#111114]/80 text-xs tracking-[0.24em] uppercase text-[#F5F4F0] transition-colors focus-visible:outline-2 focus-visible:outline-[#9E2A33] focus-visible:outline-offset-4"
            >
              <span>Enter Gallery</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#9E2A33]" />
            </a>
          </Magnet>
        </div>
      </div>
    </section>
  );
}
