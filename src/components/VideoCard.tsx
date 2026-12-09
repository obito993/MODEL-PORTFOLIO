import { useEffect, useRef } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { VideoAsset } from '@/data/portfolio';

interface VideoCardProps {
  video: VideoAsset;
  isPlaying: boolean;
  isMuted: boolean;
  onTogglePlay: (id: string) => void;
  onToggleMute: (id: string) => void;
  badge?: string;
}

export function VideoCard({
  video,
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
  badge,
}: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (isPlaying) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !el.paused) {
          el.pause();
          el.muted = true;
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  return (
    <div className="bg-[#111114] border border-[#242429] rounded-sm overflow-hidden flex flex-col">
      <div
        className={`relative w-full bg-[#070708] ${
          video.aspect === '1/1' ? 'aspect-square' : 'aspect-[9/16]'
        }`}
      >
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          preload="none"
          playsInline
          loop
          muted={isMuted}
          className="w-full h-full object-cover"
          onClick={() => onTogglePlay(video.id)}
        />

        {/* Top Badges */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
          {badge ? (
            <span className="px-2.5 py-1 bg-[#070708]/85 border border-[#242429] text-[10px] font-mono uppercase tracking-[0.18em] text-[#F5F4F0]">
              {badge}
            </span>
          ) : (
            <span />
          )}
          <span className="px-2 py-1 bg-[#070708]/85 border border-[#242429] text-[10px] font-mono text-[#A1A1AA]">
            {video.duration}
          </span>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-3 inset-x-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onTogglePlay(video.id)}
            aria-label={isPlaying ? `Pause ${video.title}` : `Play ${video.title}`}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-sm bg-[#070708]/85 border border-[#242429] hover:border-[#7A1C24] text-xs font-mono uppercase tracking-[0.15em] text-[#F5F4F0] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          {video.aspect !== '1/1' && (
            <button
              type="button"
              onClick={() => onToggleMute(video.id)}
              aria-label={isMuted ? `Unmute ${video.title}` : `Mute ${video.title}`}
              className="p-2 rounded-sm bg-[#070708]/85 border border-[#242429] hover:border-[#7A1C24] text-[#F5F4F0] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>

      <div className="p-4 border-t border-[#242429]">
        <div className="font-display text-lg text-[#F5F4F0]">{video.title}</div>
        <div className="text-xs font-mono text-[#A1A1AA] mt-0.5">{video.subtitle}</div>
      </div>
    </div>
  );
}
