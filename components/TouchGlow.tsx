'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const noop = () => {};

/**
 * Touch screens have no hover, so each `.glow` element shows its `hover:` colours
 * while it crosses the middle of the screen. The variants are in tailwind.config.js.
 */
export default function TouchGlow() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    // iOS Safari only applies :active when the body listens for touches.
    document.body.addEventListener('touchstart', noop, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute('data-lit', e.isIntersecting)),
      { rootMargin: '-50% 0px' }
    );
    document.querySelectorAll('.glow').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
