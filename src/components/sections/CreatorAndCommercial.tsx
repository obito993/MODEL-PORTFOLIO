import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRightLeft, Play } from 'lucide-react';
import { VirtualShowroom3D } from '@/components/VirtualShowroom3D';
import {
  CREATOR_IMAGES,
  VIDA_CAMPAIGN,
  VISUAL_EDIT_VIDEOS,
  VOICE_VIDEOS,
  type GalleryImage,
} from '@/data/portfolio';
import { VideoCard } from '@/components/VideoCard';

gsap.registerPlugin(ScrollTrigger);

interface CreatorAndCommercialProps {
  onOpenLightbox: (images: GalleryImage[], index: number) => void;
}

export function CreatorAndCommercial({ onOpenLightbox }: CreatorAndCommercialProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({});
  const [featuredVoiceIdx, setFeaturedVoiceIdx] = useState(0);
  const [featuredEditIdx, setFeaturedEditIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Creator hero portrait: 3D focus-blur emergence
      gsap.fromTo(
        '.creator-lead',
        { opacity: 0, scale: 1.08, rotateY: -8, filter: 'blur(10px)', transformPerspective: 1200 },
        {
          opacity: 1,
          scale: 1,
          rotateY: 0,
          filter: 'blur(0px)',
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.creator-lead', start: 'top 85%', once: true },
        }
      );

      // Staggered creator gallery tiles
      gsap.fromTo(
        '.creator-tile',
        { opacity: 0, y: 28, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.creator-grid', start: 'top 85%', once: true },
        }
      );

      // Voice & Visual & VIDA reveals
      gsap.utils.toArray<HTMLElement>('.cc-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const togglePlay = (id: string) => {
    setPlayingId((prev) => (prev === id ? null : id));
  };

  const toggleMute = (id: string) => {
    setMutedMap((prev) => ({ ...prev, [id]: !(prev[id] ?? false) }));
  };

  const featuredEdit = VISUAL_EDIT_VIDEOS[featuredEditIdx];

  return (
    <div ref={containerRef}>
      {/* 07. THE CREATOR UNIVERSE */}
      <section
        id="creator-universe"
        className="py-24 md:py-36 bg-[#070708] border-t border-[#242429]"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 space-y-24">
          {/* Opening Header */}
          <div className="cc-reveal flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#9E2A33]">
                07 / 10 &bull; Creator Studio
              </span>
              <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-[#F5F4F0] mt-2 leading-[0.95]">
                The Creator Universe
              </h2>
            </div>
            <p className="text-sm md:text-base text-[#A1A1AA] max-w-md leading-relaxed">
              Curly-hair styling, grooming aesthetics, spoken voice, and visual editing
              experiments—where on-camera personality meets editorial craft.
            </p>
          </div>

          {/* 07.1 Interactive 3D Creator Studio Lobby */}
          <div className="cc-reveal">
            <VirtualShowroom3D
              items={CREATOR_IMAGES}
              theme="creator"
              onOpenLightbox={onOpenLightbox}
            />
          </div>

          {/* 07A. VOICE & PERSONALITY — Featured + Complementary Switchable Reel */}
          <div className="cc-reveal pt-12 border-t border-[#242429]">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <span className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#9E2A33]">
                  07A &bull; Voice &amp; Personality
                </span>
                <h3 className="font-display text-3xl md:text-5xl text-[#F5F4F0] mt-1">
                  Spoken Reels
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setFeaturedVoiceIdx((i) => (i === 0 ? 1 : 0))}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-[#111114] border border-[#242429] hover:border-[#7A1C24] text-xs font-mono uppercase tracking-[0.16em] text-[#F5F4F0] cursor-pointer"
              >
                <ArrowRightLeft className="w-3.5 h-3.5 text-[#9E2A33]" />
                <span>Swap Featured Reel</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Large Featured Speaking Video */}
              <div className="lg:col-span-7 bg-[#111114] border border-[#242429] hover:border-[#7A1C24]/70 transition-colors rounded-sm p-6 md:p-8 flex flex-col sm:flex-row gap-6 items-center">
                <div className="w-full sm:w-[290px] shrink-0">
                  <VideoCard
                    key={VOICE_VIDEOS[featuredVoiceIdx].id}
                    video={VOICE_VIDEOS[featuredVoiceIdx]}
                    isPlaying={playingId === VOICE_VIDEOS[featuredVoiceIdx].id}
                    isMuted={mutedMap[VOICE_VIDEOS[featuredVoiceIdx].id] ?? true}
                    onTogglePlay={togglePlay}
                    onToggleMute={toggleMute}
                    badge={`Featured Voice 0${featuredVoiceIdx + 1}`}
                  />
                </div>
                <div className="space-y-4 text-left">
                  <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#9E2A33]">
                    Featured Speaking Reel
                  </span>
                  <h4 className="font-display text-2xl md:text-3xl text-[#F5F4F0]">
                    {VOICE_VIDEOS[featuredVoiceIdx].title}
                  </h4>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    Direct-to-camera presence, natural curl education, and vocal delivery.
                  </p>
                </div>
              </div>

              {/* Smaller Complementary Speaking Video */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                {(() => {
                  const secondaryIdx = featuredVoiceIdx === 0 ? 1 : 0;
                  const secondary = VOICE_VIDEOS[secondaryIdx];
                  return (
                    <div className="space-y-3">
                      <VideoCard
                        key={secondary.id}
                        video={secondary}
                        isPlaying={playingId === secondary.id}
                        isMuted={mutedMap[secondary.id] ?? false}
                        onTogglePlay={togglePlay}
                        onToggleMute={toggleMute}
                        badge={`Voice 0${secondaryIdx + 1}`}
                      />
                      <button
                        type="button"
                        onClick={() => setFeaturedVoiceIdx(secondaryIdx)}
                        className="w-full py-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#A1A1AA] hover:text-[#F5F4F0] border border-[#242429] hover:border-[#7A1C24] rounded-sm bg-[#111114] cursor-pointer transition-colors"
                      >
                        Make Featured Reel
                      </button>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>

          {/* 07B. VISUAL EXPERIMENTS — Featured Stage + Interactive Reel Selector */}
          <div className="cc-reveal pt-12 border-t border-[#242429]">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <span className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#6B6B73]">
                  07B &bull; Visual Experiments
                </span>
                <h3 className="font-display text-3xl md:text-5xl text-[#F5F4F0] mt-1">
                  Edited Reels
                </h3>
              </div>
              <p className="text-xs font-mono text-[#A1A1AA]">
                Select a reel to load into the stage
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Featured Visual Edit Player */}
              <div className="lg:col-span-5">
                <VideoCard
                  key={featuredEdit.id}
                  video={featuredEdit}
                  isPlaying={playingId === featuredEdit.id}
                  isMuted={mutedMap[featuredEdit.id] ?? false}
                  onTogglePlay={togglePlay}
                  onToggleMute={toggleMute}
                  badge={`Reel 0${featuredEditIdx + 1}`}
                />
              </div>

              {/* Interactive Reel Selector */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {VISUAL_EDIT_VIDEOS.map((v, idx) => {
                  const selected = idx === featuredEditIdx;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setFeaturedEditIdx(idx);
                        setPlayingId(v.id);
                      }}
                      className={`group text-left p-4 rounded-sm border transition-all cursor-pointer flex gap-4 items-center focus-visible:outline-2 focus-visible:outline-[#9E2A33] ${
                        selected
                          ? 'bg-[#18181C] border-[#7A1C24]'
                          : 'bg-[#111114] border-[#242429] hover:border-[#7A1C24]/60'
                      }`}
                    >
                      <div className="relative w-20 aspect-[9/16] shrink-0 overflow-hidden rounded-sm bg-[#070708]">
                        <img
                          src={v.poster}
                          alt={v.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-[#070708]/35 flex items-center justify-center">
                          <Play className="w-4 h-4 text-[#F5F4F0]" />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9E2A33]">
                          0{idx + 1} &bull; {v.duration}
                        </div>
                        <div className="font-display text-lg text-[#F5F4F0] mt-1 truncate">
                          {v.title}
                        </div>
                        <div className="text-xs font-mono text-[#A1A1AA] mt-0.5">{v.subtitle}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08. COMMERCIAL APPEARANCES — VIDA */}
      <section
        id="commercial-vida"
        className="py-24 md:py-36 bg-[#111114] border-t border-[#242429]"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="cc-reveal flex flex-wrap items-end justify-between gap-6 mb-14">
            <div>
              <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#9E2A33]">
                08 / 10 &bull; Commercial Appearances
              </span>
              <h2 className="font-display text-4xl md:text-6xl text-[#F5F4F0] mt-2">
                VIDA Campaign
              </h2>
            </div>
            <p className="text-sm text-[#A1A1AA] max-w-lg">{VIDA_CAMPAIGN.creditNote}</p>
          </div>

          <div className="cc-reveal grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox([VIDA_CAMPAIGN.cover, VIDA_CAMPAIGN.supporting], 0)
              }
              className="group relative aspect-square overflow-hidden bg-[#070708] border border-[#242429] hover:border-[#7A1C24] rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
            >
              <img
                src={VIDA_CAMPAIGN.cover.src}
                alt={VIDA_CAMPAIGN.cover.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenLightbox([VIDA_CAMPAIGN.cover, VIDA_CAMPAIGN.supporting], 1)
              }
              className="group relative aspect-square overflow-hidden bg-[#070708] border border-[#242429] hover:border-[#7A1C24] rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
            >
              <img
                src={VIDA_CAMPAIGN.supporting.src}
                alt={VIDA_CAMPAIGN.supporting.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
            </button>

            <VideoCard
              video={VIDA_CAMPAIGN.excerptVideo}
              isPlaying={playingId === VIDA_CAMPAIGN.excerptVideo.id}
              isMuted={true}
              onTogglePlay={togglePlay}
              onToggleMute={toggleMute}
              badge={VIDA_CAMPAIGN.excerptLabel}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
