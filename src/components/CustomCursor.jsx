import { useEffect, useRef } from 'react';

/**
 * Ember cursor.
 * - A small glowing circle follows the pointer and grows into a ring over links and buttons.
 * - Moving the mouse leaves a trail of fading ember sparks that drift upwards.
 * - Clicking sends out a shockwave ring and a burst of sparks.
 * Drawn on one <canvas>, only while something is animating. Enabled only for
 * mouse / trackpad users who have not asked for reduced motion.
 */
const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label, [data-cursor]';
const MAX_SPARKS = 260;

export default function CustomCursor() {
  const canvasRef = useRef(null);
  const coreRef = useRef(null);

  useEffect(() => {
    const canUse =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canUse) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const root = document.documentElement;
    root.classList.add('custom-cursor');

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Spark colour comes from the theme (--ember-rgb), so it follows dark/light mode.
    let rgb = '255, 59, 78';
    const readColor = () => {
      const value = getComputedStyle(root).getPropertyValue('--ember-rgb').trim();
      if (value) rgb = value;
    };
    readColor();
    const themeObserver = new MutationObserver(readColor);
    themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    const sparks = [];
    const rings = [];
    const last = { x: -100, y: -100 };
    let frame = 0;
    let shown = false;

    const spawn = (x, y, count, speed) => {
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * speed;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity - 0.3,
          life: 1,
          decay: 0.014 + Math.random() * 0.02,
          size: 1 + Math.random() * 2.6,
        });
      }
      if (sparks.length > MAX_SPARKS) sparks.splice(0, sparks.length - MAX_SPARKS);
    };

    const draw = () => {
      frame = 0;
      ctx.clearRect(0, 0, width, height);
      // Additive blending makes embers glow on black; plain blending reads better on light.
      ctx.globalCompositeOperation = root.dataset.theme === 'light' ? 'source-over' : 'lighter';

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const p = sparks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy = p.vy * 0.96 - 0.012; // gentle upward drift, like rising embers
        p.life -= p.decay;
        if (p.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const radius = p.size * p.life;
        ctx.fillStyle = `rgba(${rgb}, ${p.life * 0.14})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius * 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${rgb}, ${Math.min(p.life * 1.1, 1)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = rings.length - 1; i >= 0; i -= 1) {
        const ring = rings[i];
        ring.radius += 3.4 * ring.life + 1;
        ring.life -= 0.028;
        if (ring.life <= 0) {
          rings.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${rgb}, ${ring.life * 0.85})`;
        ctx.lineWidth = 1 + 2.5 * ring.life;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Keep drawing only while there is something to animate.
      if (sparks.length || rings.length) frame = requestAnimationFrame(draw);
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const onMove = (event) => {
      const { clientX: x, clientY: y } = event;
      if (coreRef.current) coreRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!shown) {
        shown = true;
        last.x = x;
        last.y = y;
        root.classList.add('cursor-visible');
      }
      // Faster movement leaves more sparks.
      const distance = Math.hypot(x - last.x, y - last.y);
      spawn(x, y, Math.min(3, 1 + Math.floor(distance / 18)), 0.9);
      last.x = x;
      last.y = y;
      kick();

      const hovering = event.target instanceof Element && event.target.closest(INTERACTIVE);
      root.classList.toggle('cursor-hover', Boolean(hovering));
    };
    const onDown = (event) => {
      root.classList.add('cursor-down');
      spawn(event.clientX, event.clientY, 22, 5);
      rings.push({ x: event.clientX, y: event.clientY, radius: 6, life: 1 });
      kick();
    };
    const onUp = () => root.classList.remove('cursor-down');
    const onLeave = () => {
      shown = false;
      root.classList.remove('cursor-visible');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('resize', resize);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', resize);
      document.removeEventListener('mouseleave', onLeave);
      root.classList.remove('custom-cursor', 'cursor-visible', 'cursor-hover', 'cursor-down');
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="cursor-canvas" aria-hidden="true" />
      <div ref={coreRef} className="cursor-core" aria-hidden="true" />
    </>
  );
}
