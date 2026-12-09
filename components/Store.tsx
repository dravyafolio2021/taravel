'use client';
import { useEffect } from 'react';

export default function Store() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    let alive = true;
    Promise.all([
      import('@/lib/taravel/store'), import('@/lib/taravel/tryon'), import('@/lib/taravel/fit'),
      import('@/lib/taravel/hero'), import('@/lib/taravel/cloth'), import('@/lib/taravel/motion'),
    ]).then(([store, tryon, fit, hero, cloth, motion]) => {
      if (!alive) return;
      const openPdp = store.initStore();
      cleanups.push(tryon.initTryOn(openPdp), fit.initFit(), hero.initHero(), cloth.initCloth(), motion.initMotion());
    });
    return () => { alive = false; cleanups.forEach(f => f && f()); };
  }, []);
  return null;
}
