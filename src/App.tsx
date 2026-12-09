import { lazy, Suspense, useState } from 'react';
import { CustomCursor } from '@/components/CustomCursor';
import { Navbar } from '@/components/Navbar';
import { Lightbox } from '@/components/Lightbox';
import { AwakeningHero } from '@/components/sections/AwakeningHero';
import { CastingDossierSection } from '@/components/sections/CastingDossierSection';
import { EditorialChapters } from '@/components/sections/EditorialChapters';
import { CreatorAndCommercial } from '@/components/sections/CreatorAndCommercial';
import { DossierAndFinalFrame } from '@/components/sections/DossierAndFinalFrame';
import type { GalleryImage } from '@/data/portfolio';

const InfiniteGallery = lazy(() =>
  import('@/components/sections/InfiniteGallery').then((m) => ({ default: m.InfiniteGallery }))
);

export function App() {
  const [lightboxState, setLightboxState] = useState<{
    images: GalleryImage[];
    index: number | null;
  }>({ images: [], index: null });

  return (
    <div className="min-h-screen bg-[#070708] text-[#F5F4F0]">
      <CustomCursor />
      <Navbar />
      <main>
        <AwakeningHero />
        <CastingDossierSection />
        <Suspense fallback={<div className="h-[62vh] bg-[#070708]" />}>
          <InfiniteGallery
            onOpenLightbox={(images, index) => setLightboxState({ images, index })}
          />
        </Suspense>
        <EditorialChapters
          onOpenLightbox={(images, index) => setLightboxState({ images, index })}
        />
        <CreatorAndCommercial
          onOpenLightbox={(images, index) => setLightboxState({ images, index })}
        />
        <DossierAndFinalFrame />
      </main>
      <Lightbox
        images={lightboxState.images}
        currentIndex={lightboxState.index}
        onClose={() => setLightboxState((s) => ({ ...s, index: null }))}
        onNavigate={(index) => setLightboxState((s) => ({ ...s, index }))}
      />
    </div>
  );
}

export default App;
