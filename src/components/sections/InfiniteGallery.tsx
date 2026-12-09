import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Grid3X3, Orbit, Pause, Play } from 'lucide-react';
import { INFINITE_GALLERY_ITEMS, type GalleryImage } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface InfiniteGalleryProps {
  onOpenLightbox: (images: GalleryImage[], index: number) => void;
}

function supportsWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function AtmosphericDust({ count = 80 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 18;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.015;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#A1A1AA" transparent opacity={0.35} sizeAttenuation />
    </points>
  );
}

function GalleryPlane({
  item,
  index,
  total,
  isActive,
  onSelect,
}: {
  item: GalleryImage;
  index: number;
  total: number;
  isActive: boolean;
  onSelect: (index: number) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const texture = useTexture(item.previewSrc || item.src);

  const angle = (index / total) * Math.PI * 2;
  const radius = 6.2;
  const baseX = Math.sin(angle) * radius;
  const baseZ = Math.cos(angle) * radius;
  const baseY = Math.sin(index * 1.4) * 0.45;

  const [w, h] = useMemo(() => {
    if (item.aspect === 'landscape') return [2.5, 1.67];
    if (item.aspect === 'square') return [2.0, 2.0];
    return [1.75, 2.62];
  }, [item.aspect]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    // Gentle independent floating
    groupRef.current.position.y = baseY + Math.sin(t * 0.75 + index * 1.1) * 0.09;
    // Face inward toward the center/camera
    groupRef.current.lookAt(0, groupRef.current.position.y * 0.5, 0);
    const targetScale = hovered ? 1.07 : isActive ? 1.03 : 1.0;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
  });

  return (
    <group ref={groupRef} position={[baseX, baseY, baseZ]}>
      {/* Haute Couture Brass & Velvet Frame */}
      <mesh position={[0, 0, -0.025]}>
        <planeGeometry args={[w + 0.1, h + 0.1]} />
        <meshStandardMaterial
          color={isActive || hovered ? '#D4AF37' : '#3A151D'}
          metalness={isActive || hovered ? 0.65 : 0.15}
          roughness={isActive || hovered ? 0.3 : 0.75}
        />
      </mesh>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(index);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

function CircularExhibition({
  targetRotationRef,
  autoOrbitRef,
  scrollProgressRef,
  activeIndex,
  onActiveChange,
  onSelect,
}: {
  targetRotationRef: React.MutableRefObject<number>;
  autoOrbitRef: React.MutableRefObject<boolean>;
  scrollProgressRef: React.MutableRefObject<number>;
  activeIndex: number;
  onActiveChange: (idx: number) => void;
  onSelect: (idx: number) => void;
}) {
  const ringRef = useRef<THREE.Group>(null);
  const currentRotRef = useRef(0);
  const total = INFINITE_GALLERY_ITEMS.length;

  useFrame((state, delta) => {
    if (!ringRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (autoOrbitRef.current && !prefersReduced) {
      targetRotationRef.current += delta * 0.11;
    }

    currentRotRef.current = THREE.MathUtils.lerp(
      currentRotRef.current,
      targetRotationRef.current,
      Math.min(1, delta * 5)
    );
    ringRef.current.rotation.y = currentRotRef.current;

    // Scroll-connected camera entrance & depth
    const sp = scrollProgressRef.current;
    const targetCamZ = 2.4 - Math.sin(sp * Math.PI) * 1.3;
    const targetCamY = (0.5 - sp) * 0.45 + state.pointer.y * 0.12;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.06);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.06);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.2, 0.05);
    state.camera.lookAt(0, 0, 6.2);

    // Sync nearest front-facing index
    const norm = (((-currentRotRef.current / (Math.PI * 2)) % 1) + 1) % 1;
    const nearest = Math.round(norm * total) % total;
    if (nearest !== activeIndex) {
      onActiveChange(nearest);
    }
  });

  return (
    <>
      <AtmosphericDust count={80} />
      <group ref={ringRef}>
        {INFINITE_GALLERY_ITEMS.map((item, idx) => (
          <GalleryPlane
            key={item.id}
            item={item}
            index={idx}
            total={total}
            isActive={idx === activeIndex}
            onSelect={onSelect}
          />
        ))}
      </group>
    </>
  );
}

export function InfiniteGallery({ onOpenLightbox }: InfiniteGalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>(() => (supportsWebGL() ? '3d' : 'grid'));
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoOrbiting, setIsAutoOrbiting] = useState(true);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '250px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const targetRotationRef = useRef(0);
  const autoOrbitRef = useRef(true);
  const scrollProgressRef = useRef(0.5);
  const idleTimerRef = useRef<number | null>(null);
  const dragStartX = useRef<number | null>(null);

  useEffect(() => {
    autoOrbitRef.current = isAutoOrbiting;
  }, [isAutoOrbiting]);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    }, sectionRef);
    return () => {
      ctx.revert();
      document.body.style.cursor = 'auto';
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    };
  }, []);

  const pauseAndScheduleResume = () => {
    autoOrbitRef.current = false;
    setIsAutoOrbiting(false);
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => {
      autoOrbitRef.current = true;
      setIsAutoOrbiting(true);
    }, 3500);
  };

  const stepTo = (deltaIndex: number) => {
    pauseAndScheduleResume();
    const stepAngle = (Math.PI * 2) / INFINITE_GALLERY_ITEMS.length;
    targetRotationRef.current -= deltaIndex * stepAngle;
  };

  const activeItem = INFINITE_GALLERY_ITEMS[activeIndex] ?? INFINITE_GALLERY_ITEMS[0];

  const gridFallback = (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {INFINITE_GALLERY_ITEMS.map((item, idx) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onOpenLightbox(INFINITE_GALLERY_ITEMS, idx)}
          className="group relative aspect-[3/4] overflow-hidden bg-[#111114] border border-[#242429] hover:border-[#7A1C24] rounded-sm text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
        >
          <img
            src={item.previewSrc || item.src}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#070708]/90 via-[#070708]/50 to-transparent">
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A1A1AA]">
              {item.category}
            </div>
            <div className="text-xs text-[#F5F4F0] truncate">{item.title}</div>
          </div>
        </button>
      ))}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="infinite-gallery"
      className="relative py-24 md:py-32 bg-[#070708] border-t border-[#242429]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#6B6B73]">
              02 / 10
            </span>
            <h2 className="font-display text-4xl md:text-6xl text-[#F5F4F0] mt-2">
              The Infinite Gallery
            </h2>
            <p className="text-sm text-[#A1A1AA] mt-2 max-w-xl">
              Self-orbiting 3D exhibition. Drag to explore, pause/resume orbit, or switch to Grid
              View at any time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {viewMode === '3d' && (
              <button
                type="button"
                onClick={() => setIsAutoOrbiting((v) => !v)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs tracking-[0.18em] uppercase rounded-sm border bg-[#111114] text-[#A1A1AA] border-[#242429] hover:text-[#F5F4F0] cursor-pointer transition-colors"
              >
                {isAutoOrbiting ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isAutoOrbiting ? 'Auto Orbit' : 'Paused'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs tracking-[0.18em] uppercase rounded-sm border cursor-pointer transition-colors ${
                viewMode === '3d'
                  ? 'bg-[#F5F4F0] text-[#070708] border-[#F5F4F0]'
                  : 'bg-[#111114] text-[#A1A1AA] border-[#242429] hover:text-[#F5F4F0]'
              }`}
            >
              <Orbit className="w-3.5 h-3.5" />
              <span>3D Exhibition</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs tracking-[0.18em] uppercase rounded-sm border cursor-pointer transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#F5F4F0] text-[#070708] border-[#F5F4F0]'
                  : 'bg-[#111114] text-[#A1A1AA] border-[#242429] hover:text-[#F5F4F0]'
              }`}
            >
              <Grid3X3 className="w-3.5 h-3.5" />
              <span>Grid View</span>
            </button>
          </div>
        </div>

        {viewMode === '3d' ? (
          <WebGLErrorBoundary fallback={gridFallback}>
            <div
              className="relative h-[62vh] md:h-[72vh] w-full bg-[#09090B] border border-[#242429] rounded-sm overflow-hidden select-none touch-pan-y"
              onPointerDown={(e) => {
                dragStartX.current = e.clientX;
                pauseAndScheduleResume();
              }}
              onPointerMove={(e) => {
                if (dragStartX.current === null) return;
                const dx = e.clientX - dragStartX.current;
                dragStartX.current = e.clientX;
                targetRotationRef.current += dx * 0.005;
              }}
              onPointerUp={() => {
                dragStartX.current = null;
              }}
              onPointerLeave={() => {
                dragStartX.current = null;
              }}
            >
              <Canvas
                frameloop={inView ? 'always' : 'demand'}
                dpr={[1, 1.5]}
                camera={{ position: [0, 0.15, 2.0], fov: 55 }}
                gl={{ antialias: true, powerPreference: 'high-performance' }}
              >
                <color attach="background" args={['#22090F']} />
                <fog attach="fog" args={['#22090F', 4.5, 13.5]} />
                <ambientLight intensity={0.65} color="#FFF3E0" />
                <spotLight position={[0, 5, 4]} angle={0.6} penumbra={0.8} intensity={2.2} color="#FFE8CC" />
                <Suspense fallback={null}>
                  <CircularExhibition
                    targetRotationRef={targetRotationRef}
                    autoOrbitRef={autoOrbitRef}
                    scrollProgressRef={scrollProgressRef}
                    activeIndex={activeIndex}
                    onActiveChange={setActiveIndex}
                    onSelect={(idx) => onOpenLightbox(INFINITE_GALLERY_ITEMS, idx)}
                  />
                </Suspense>
              </Canvas>

              <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 flex items-center justify-between bg-gradient-to-t from-[#070708] via-[#070708]/75 to-transparent pointer-events-none">
                <div className="pointer-events-auto">
                  <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#A1A1AA]">
                    {activeItem.category} &bull; {activeIndex + 1} / {INFINITE_GALLERY_ITEMS.length}
                  </div>
                  <div className="font-display text-xl text-[#F5F4F0]">{activeItem.title}</div>
                </div>

                <div className="flex items-center gap-2 pointer-events-auto">
                  <button
                    type="button"
                    onClick={() => stepTo(-1)}
                    aria-label="Previous 3D frame"
                    className="p-2.5 rounded-sm bg-[#111114]/90 border border-[#242429] hover:border-[#7A1C24] text-[#F5F4F0] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(INFINITE_GALLERY_ITEMS, activeIndex)}
                    className="px-4 py-2.5 rounded-sm bg-[#7A1C24] hover:bg-[#9E2A33] text-xs tracking-[0.18em] uppercase text-[#F5F4F0] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5F4F0]"
                  >
                    Inspect
                  </button>
                  <button
                    type="button"
                    onClick={() => stepTo(1)}
                    aria-label="Next 3D frame"
                    className="p-2.5 rounded-sm bg-[#111114]/90 border border-[#242429] hover:border-[#7A1C24] text-[#F5F4F0] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </WebGLErrorBoundary>
        ) : (
          gridFallback
        )}
      </div>
    </section>
  );
}
