'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { ArtEngine } from '@/lib/art/engine';

/** Menyalakan animasi canvas untuk seluruh isi di dalamnya. */
export function ArtStage({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;
    const engine = new ArtEngine(root.current);
    engine.start();
    return () => engine.destroy();
  }, []);

  return (
    <div ref={root} id="atas" className="overflow-x-clip bg-ink font-sans text-[16px] text-ink">
      {children}
    </div>
  );
}
