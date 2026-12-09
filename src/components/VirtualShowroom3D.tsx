import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { ChevronLeft, ChevronRight, Grid3X3, Maximize2, Orbit, Pause, Play, RotateCcw } from 'lucide-react';
import type { GalleryImage } from '@/data/portfolio';

interface VirtualShowroom3DProps {
  items: GalleryImage[];
  theme: 'outdoor' | 'creator';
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

class ShowroomErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

const CREATOR_PALETTES = [
  { frame: '#7A1C24', accent: '#D4AF37' }, // Burgundy & Champagne
  { frame: '#4A2545', accent: '#C8B6D6' }, // Plum & Soft Lavender
  { frame: '#1B4332', accent: '#F5F4F0' }, // Deep Emerald & Ivory
  { frame: '#9E4733', accent: '#F3EDE4' }, // Terracotta & Cream
  { frame: '#1E3A5F', accent: '#C0C5CE' }, // Cobalt & Silver
  { frame: '#3D231A', accent: '#D4AF37' }, // Espresso & Gold
  { frame: '#8E5B65', accent: '#E5D3C5' }, // Dusty Rose & Warm Beige
];

function LookPanel({
  item,
  index,
  total,
  focusedIndex,
  accentColor,
  theme,
  onFocus,
}: {
  item: GalleryImage;
  index: number;
  total: number;
  focusedIndex: number | null;
  accentColor: string;
  theme: 'outdoor' | 'creator';
  onFocus: (idx: number) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const texture = useTexture(item.previewSrc || item.src);

  const isFocused = focusedIndex === index;
  const spread = Math.PI * 0.85;
  const angle = total > 1 ? ((index / (total - 1)) - 0.5) * spread : 0;
  const radius = 4.8;
  const baseX = Math.sin(angle) * radius;
  const baseZ = -Math.cos(angle) * radius + 1.2;
  const baseY = Math.sin(index * 1.5) * 0.25;

  const [w, h] = useMemo(() => {
    if (item.aspect === 'landscape') return [2.3, 1.53];
    if (item.aspect === 'square') return [1.9, 1.9];
    return [1.65, 2.2];
  }, [item.aspect]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const speed = Math.min(1, delta * 5.5);

    const targetX = isFocused ? 0 : baseX;
    const targetY = isFocused ? 0.05 : baseY + Math.sin(t * 0.8 + index) * 0.07;
    const otherFocused = focusedIndex !== null && !isFocused;
    const targetZ = isFocused ? 1.95 : otherFocused ? baseZ - 1.2 : baseZ + (hovered ? 0.3 : 0);

    groupRef.current.position.x = THREE.MathUtils.lerp(meshPosition(groupRef.current.position.x), targetX, speed);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, speed);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, speed);
    groupRef.current.lookAt(0, 0.1, 5.2);

    const s = isFocused ? 1.22 : hovered ? 1.06 : otherFocused ? 0.92 : 1.0;
    groupRef.current.scale.lerp(new THREE.Vector3(s, s, s), speed);
  });

  const palette = theme === 'creator' ? CREATOR_PALETTES[index % CREATOR_PALETTES.length] : null;
  const frameColor = isFocused || hovered
    ? (palette ? palette.accent : accentColor)
    : (palette ? palette.frame : '#222228');

  return (
    <group ref={groupRef} position={[baseX, baseY, baseZ]}>
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[w + 0.09, h + 0.09]} />
        <meshBasicMaterial color={frameColor} />
      </mesh>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onFocus(index);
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

function meshPosition(v: number) {
  return v;
}

function ShowroomScene({
  items,
  focusedIndex,
  yawRef,
  autoOrbitRef,
  accentColor,
  bgColor,
  theme,
  onFocus,
}: {
  items: GalleryImage[];
  focusedIndex: number | null;
  yawRef: React.MutableRefObject<number>;
  autoOrbitRef: React.MutableRefObject<boolean>;
  accentColor: string;
  bgColor: string;
  theme: 'outdoor' | 'creator';
  onFocus: (idx: number) => void;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const currentYaw = useRef(0);

  useFrame((state, delta) => {
    if (!rigRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (autoOrbitRef.current && focusedIndex === null && !prefersReduced) {
      yawRef.current = Math.sin(state.clock.elapsedTime * 0.28) * 0.28;
    }
    const targetYaw = focusedIndex !== null ? 0 : yawRef.current;
    currentYaw.current = THREE.MathUtils.lerp(currentYaw.current, targetYaw, Math.min(1, delta * 4.5));
    rigRef.current.rotation.y = currentYaw.current;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.22, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 0.1 + state.pointer.y * 0.12, 0.05);
    state.camera.lookAt(0, 0, -1.5);
  });

  return (
    <>
      <color attach="background" args={[bgColor]} />
      <fog attach="fog" args={[bgColor, 5.5, 13]} />
      <group ref={rigRef}>
        {items.map((item, idx) => (
          <LookPanel
            key={item.id}
            item={item}
            index={idx}
            total={items.length}
            focusedIndex={focusedIndex}
            accentColor={accentColor}
            theme={theme}
            onFocus={onFocus}
          />
        ))}
      </group>
    </>
  );
}

export function VirtualShowroom3D({ items, theme, onOpenLightbox }: VirtualShowroom3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>(() => (supportsWebGL() ? '3d' : 'grid'));
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [isAutoOrbiting, setIsAutoOrbiting] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '250px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const yawRef = useRef(0);
  const autoOrbitRef = useRef(true);
  const idleTimerRef = useRef<number | null>(null);
  const dragStartX = useRef<number | null>(null);

  const bgColor = theme === 'outdoor' ? '#EAE3D5' : '#2D1924';
  const accentColor = theme === 'outdoor' ? '#8C6D46' : '#D8A7B1';

  useEffect(() => {
    autoOrbitRef.current = isAutoOrbiting;
  }, [isAutoOrbiting]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    };
  }, []);

  const pauseAndResume = () => {
    autoOrbitRef.current = false;
    setIsAutoOrbiting(false);
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => {
      autoOrbitRef.current = true;
      setIsAutoOrbiting(true);
    }, 3500);
  };

  const stepFocus = (dir: -1 | 1) => {
    pauseAndResume();
    setFocusedIndex((prev) => {
      if (prev === null) return dir === 1 ? 0 : items.length - 1;
      return (prev + dir + items.length) % items.length;
    });
  };

  const activeItem = focusedIndex !== null ? items[focusedIndex] : null;

  const gridFallback = (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {items.map((item, idx) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onOpenLightbox(items, idx)}
          className="group relative aspect-[3/4] overflow-hidden bg-[#111114] border border-[#242429] hover:border-[#7A1C24] rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E2A33]"
        >
          <img
            src={item.previewSrc || item.src}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
        </button>
      ))}
    </div>
  );

  return (
    <div ref={containerRef} className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#A1A1AA]">
          {theme === 'outdoor' ? '3D Fashion Look Lobby' : '3D Creator Studio Lobby'} &bull;{' '}
          {activeItem ? activeItem.title : 'Click any portrait to inspect'}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {viewMode === '3d' && (
            <button
              type="button"
              onClick={() => setIsAutoOrbiting((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.16em] rounded-sm border bg-[#111114] text-[#A1A1AA] border-[#242429] hover:text-[#F5F4F0] cursor-pointer"
            >
              {isAutoOrbiting ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isAutoOrbiting ? 'Auto' : 'Paused'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setViewMode('3d')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.16em] rounded-sm border cursor-pointer ${
              viewMode === '3d'
                ? 'bg-[#F5F4F0] text-[#070708] border-[#F5F4F0]'
                : 'bg-[#111114] text-[#A1A1AA] border-[#242429]'
            }`}
          >
            <Orbit className="w-3 h-3" />
            <span>3D Lobby</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.16em] rounded-sm border cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-[#F5F4F0] text-[#070708] border-[#F5F4F0]'
                : 'bg-[#111114] text-[#A1A1AA] border-[#242429]'
            }`}
          >
            <Grid3X3 className="w-3 h-3" />
            <span>Grid</span>
          </button>
        </div>
      </div>

      {viewMode === '3d' ? (
        <ShowroomErrorBoundary fallback={gridFallback}>
          <div
            data-cursor="drag"
            className="relative h-[56vh] md:h-[64vh] w-full border border-[#242429] rounded-sm overflow-hidden select-none touch-pan-y"
            onPointerDown={(e) => {
              dragStartX.current = e.clientX;
              pauseAndResume();
            }}
            onPointerMove={(e) => {
              if (dragStartX.current === null || focusedIndex !== null) return;
              const dx = e.clientX - dragStartX.current;
              dragStartX.current = e.clientX;
              yawRef.current = THREE.MathUtils.clamp(yawRef.current + dx * 0.004, -0.65, 0.65);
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
              camera={{ position: [0, 0.1, 5.2], fov: 48 }}
              gl={{ antialias: true, powerPreference: 'high-performance' }}
              onPointerMissed={() => setFocusedIndex(null)}
            >
              <Suspense fallback={null}>
                <ShowroomScene
                  items={items}
                  focusedIndex={focusedIndex}
                  yawRef={yawRef}
                  autoOrbitRef={autoOrbitRef}
                  accentColor={accentColor}
                  bgColor={bgColor}
                  theme={theme}
                  onFocus={(idx) => {
                    pauseAndResume();
                    setFocusedIndex(idx);
                  }}
                />
              </Suspense>
            </Canvas>

            <div className="absolute inset-x-0 bottom-0 p-4 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-t from-[#070708] via-[#070708]/75 to-transparent pointer-events-none">
              <div className="flex items-center gap-2 pointer-events-auto">
                <button
                  type="button"
                  onClick={() => stepFocus(-1)}
                  aria-label="Previous look"
                  className="p-2 rounded-sm bg-[#111114]/90 border border-[#242429] hover:border-[#7A1C24] text-[#F5F4F0] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepFocus(1)}
                  aria-label="Next look"
                  className="p-2 rounded-sm bg-[#111114]/90 border border-[#242429] hover:border-[#7A1C24] text-[#F5F4F0] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                {focusedIndex !== null && (
                  <button
                    type="button"
                    onClick={() => setFocusedIndex(null)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm bg-[#111114]/90 border border-[#242429] hover:border-[#7A1C24] text-xs font-mono uppercase tracking-[0.15em] text-[#F5F4F0] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Return to Lobby</span>
                  </button>
                )}
              </div>

              {focusedIndex !== null && (
                <button
                  type="button"
                  onClick={() => onOpenLightbox(items, focusedIndex)}
                  className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#7A1C24] hover:bg-[#9E2A33] text-xs font-mono uppercase tracking-[0.16em] text-[#F5F4F0] cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Inspect Fullscreen</span>
                </button>
              )}
            </div>
          </div>
        </ShowroomErrorBoundary>
      ) : (
        gridFallback
      )}
    </div>
  );
}
