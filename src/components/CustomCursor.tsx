import { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'view' | 'link' | 'drag';

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<CursorMode>('default');
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;
      let nextMode: CursorMode = 'default';
      if (target.closest('[data-cursor="drag"]')) {
        nextMode = 'drag';
      } else if (target.closest('button img, [data-cursor="view"]')) {
        nextMode = 'view';
      } else if (target.closest('a, button, [role="button"]')) {
        nextMode = 'link';
      }
      if (modeRef.current !== nextMode) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const onMouseDown = () => setPressed(true);
    const onMouseUp = () => setPressed(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  if (!enabled) return null;

  const isExpanded = mode === 'view' || mode === 'drag';

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-[width,height,border-color,background-color] duration-200 flex items-center justify-center rounded-full border"
        style={{
          width: isExpanded ? 56 : mode === 'link' ? 32 : 24,
          height: isExpanded ? 56 : mode === 'link' ? 32 : 24,
          borderColor: mode === 'link' || isExpanded ? '#9E2A33' : 'rgba(245, 244, 240, 0.45)',
          backgroundColor: isExpanded ? 'rgba(122, 28, 36, 0.22)' : 'transparent',
          scale: pressed ? '0.85' : '1',
        }}
      >
        {isExpanded && (
          <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#F5F4F0]">
            {mode === 'drag' ? 'DRAG' : 'VIEW'}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#F5F4F0]"
      />
    </>
  );
}
