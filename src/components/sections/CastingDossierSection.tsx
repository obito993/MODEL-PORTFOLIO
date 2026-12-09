import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const VERIFIED_PROFILE = [
  { label: 'Agency', value: 'AURAXFASHION' },
  { label: 'Age', value: '19' },
  { label: 'Categories', value: 'Runway · Editorial · Commercial' },
  { label: 'Height', value: '5\'4"' },
  { label: 'Waist', value: '26 in' },
  { label: 'Hips', value: '28 in' },
  { label: 'Shoe', value: 'UK 7' },
];

export function CastingDossierSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.dossier-photo-reveal',
        { opacity: 0, y: 28, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.dossier-text-reveal',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="casting-dossier"
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-[#0B0B0D] text-[#F5EFE6] border-t border-[#242024]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* LEFT SIDE — Full-height editorial portrait */}
          <div className="lg:col-span-5 dossier-photo-reveal">
            <div className="relative h-full min-h-[520px] lg:min-h-[720px] rounded-sm overflow-hidden border border-[#D6C29F]/25 bg-[#141114] p-2.5">
              <div className="relative w-full h-full overflow-hidden rounded-[2px]">
                <img
                  src="/images/studio/DSC00120.JPG.jpeg"
                  alt="MARKANDEYAN — Editorial Casting Portrait"
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/45 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.26em] text-[#D6C29F]/90">
                <span>AURAXFASHION</span>
                <span>Casting Dossier</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE — Editorial Magazine Story */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div className="space-y-8">
              <div className="dossier-text-reveal space-y-3">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-[#7A1C24]" />
                  <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#D6C29F]">
                    02 / 10 &bull; About Me
                  </span>
                </div>
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-[0.04em] text-[#F5EFE6]">
                  MARKANDEYAN
                </h2>
                <p className="font-display italic text-lg md:text-xl text-[#D6C29F]/90 tracking-wide">
                  &ldquo;A dream beyond the frame.&rdquo;
                </p>
              </div>

              <div className="dossier-text-reveal space-y-5 text-[15px] md:text-base leading-[1.85] text-[#D8D2C9] max-w-2xl">
                <p>
                  I never imagined that modelling would become part of my journey.
                </p>
                <p>
                  Before I even understood what modelling was, my father encouraged me to explore it.
                  Later, my senior introduced me to the possibility of becoming a model and
                  recommended AURAXFASHION. With Sree Sir&apos;s guidance, I began to understand the
                  world of modelling and what it could mean for me.
                </p>
                <p>
                  At first, I had one simple dream: to see myself on a billboard someday and make my
                  parents proud.
                </p>
                <p>
                  What began as a dream gradually became an ambition. Today, I am especially drawn to{' '}
                  <span className="text-[#F5EFE6] border-b border-[#7A1C24]/70 pb-0.5">
                    editorial modelling
                  </span>{' '}
                  &mdash; expressing identity, emotion and character through photographs, fashion and
                  storytelling.
                </p>
                <p>
                  For me, modelling is more than standing in front of a camera. It is an opportunity
                  to discover who I can become, one frame at a time.
                </p>
              </div>
            </div>

            {/* Verified Profile Information */}
            <div className="dossier-text-reveal mt-12 pt-8 border-t border-[#242024]">
              <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-[#9E2A33] mb-5">
                Verified Casting Profile
              </p>
              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5">
                {VERIFIED_PROFILE.map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#8E8880]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm md:text-[15px] text-[#F5EFE6] font-medium">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
