import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Tag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { GalleryImage, OutfitHotspot } from '@/data/portfolio';

interface LightboxProps {
  images: GalleryImage[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const DEFAULT_LOOK_HOTSPOTS: OutfitHotspot[] = [
  { id: 'upper', item: 'Upper Garment', brand: 'Brand not confirmed', details: 'Styling details editable in portfolio.ts', x: 50, y: 42 },
  { id: 'lower', item: 'Trousers / Lower', brand: 'Brand not confirmed', details: 'Waist: 26 inches • Hips: 28 inches', x: 50, y: 68 },
  { id: 'shoes', item: 'Shoes', brand: 'Brand not confirmed', details: 'Size: UK 7', x: 50, y: 88 },
];

export function Lightbox({ images, currentIndex, onClose, onNavigate }: LightboxProps) {
  const isOpen = currentIndex !== null && images[currentIndex] !== undefined;
  const current = isOpen ? images[currentIndex] : null;
  const [showLookDetails, setShowLookDetails] = useState(false);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedHotspotId(null);
  }, [currentIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && currentIndex !== null) {
        onNavigate((currentIndex + 1) % images.length);
      }
      if (e.key === 'ArrowLeft' && currentIndex !== null) {
        onNavigate((currentIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  const hotspots = current?.outfit && current.outfit.length > 0 ? current.outfit : DEFAULT_LOOK_HOTSPOTS;
  const activeHotspot = hotspots.find((h) => h.id === selectedHotspotId) ?? null;

  return (
    <AnimatePresence>
      {isOpen && current && currentIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#070708]/95 backdrop-blur-md flex flex-col justify-between p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={onClose}
        >
          <div
            className="flex items-center justify-between text-xs tracking-[0.2em] uppercase text-[#A1A1AA]"
            onClick={(e) => e.stopPropagation()}
          >
            <span>
              {current.category} &bull; {currentIndex + 1} / {images.length}
            </span>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowLookDetails((v) => !v);
                  setSelectedHotspotId(null);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border text-[11px] font-mono uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                  showLookDetails
                    ? 'bg-[#7A1C24] text-[#F5F4F0] border-[#7A1C24]'
                    : 'bg-[#111114] text-[#F5F4F0] border-[#242429] hover:border-[#7A1C24]'
                }`}
              >
                <Tag className="w-3 h-3" />
                <span>Look Details</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close fullscreen view"
                className="inline-flex items-center gap-2 text-[#F5F4F0] hover:text-[#9E2A33] p-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center min-h-0 my-4"
            onClick={(e) => e.stopPropagation()}
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((currentIndex - 1 + images.length) % images.length)}
                aria-label="Previous photograph"
                className="absolute left-0 md:left-4 z-10 p-3 rounded-full bg-[#111114]/80 border border-[#242429] text-[#F5F4F0] hover:border-[#7A1C24] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <div className="relative max-h-full max-w-full flex items-center justify-center">
              <img
                src={current.src}
                alt={current.title}
                className="max-h-[78vh] max-w-full object-contain select-none rounded-sm"
              />

              {showLookDetails &&
                hotspots.map((h) => {
                  const selected = selectedHotspotId === h.id;
                  return (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => setSelectedHotspotId(selected ? null : h.id)}
                      style={{ top: `${h.y}%`, left: `${h.x}%` }}
                      aria-label={`Inspect ${h.item}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 px-2.5 py-1 rounded-full border text-[10px] font-mono uppercase tracking-[0.14em] cursor-pointer transition-all ${
                        selected
                          ? 'bg-[#7A1C24] text-[#F5F4F0] border-[#F5F4F0] scale-110'
                          : 'bg-[#070708]/85 text-[#F5F4F0] border-[#F5F4F0]/40 hover:border-[#7A1C24]'
                      }`}
                    >
                      {h.item}
                    </button>
                  );
                })}
            </div>

            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % images.length)}
                aria-label="Next photograph"
                className="absolute right-0 md:right-4 z-10 p-3 rounded-full bg-[#111114]/80 border border-[#242429] text-[#F5F4F0] hover:border-[#7A1C24] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="flex flex-col items-center gap-2">
            {showLookDetails && activeHotspot && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="bg-[#111114] border border-[#7A1C24] px-5 py-3 rounded-sm text-left max-w-md w-full"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9E2A33]">
                  {activeHotspot.item}
                </div>
                <div className="text-xs font-mono text-[#F5F4F0] mt-1">
                  Brand: {activeHotspot.brand || 'Brand not confirmed'}
                </div>
                <div className="text-xs text-[#A1A1AA] mt-0.5">{activeHotspot.details}</div>
              </div>
            )}

            <div className="text-center text-sm text-[#F5F4F0] font-display tracking-wide">
              {current.title}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
