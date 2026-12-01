import { useEffect } from 'react';

/**
 * Tracks the pointer inside `ref` and writes CSS variables on that element:
 *   --mx / --my : pointer position in px (used by the spotlight)
 *   --px / --py : pointer position from -1 to 1 (used by parallax layers)
 * Updates are batched with requestAnimationFrame for smooth performance.
 */
export default function useMouseParallax(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let frame = 0;
    let x = 0;
    let y = 0;

    const apply = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const localX = x - rect.left;
      const localY = y - rect.top;
      el.style.setProperty('--mx', `${localX}px`);
      el.style.setProperty('--my', `${localY}px`);
      el.style.setProperty('--px', (((localX / rect.width) - 0.5) * 2).toFixed(3));
      el.style.setProperty('--py', (((localY / rect.height) - 0.5) * 2).toFixed(3));
    };

    const onMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      el.style.setProperty('--px', '0');
      el.style.setProperty('--py', '0');
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}
