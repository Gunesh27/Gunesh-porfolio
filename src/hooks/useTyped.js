import { useEffect, useState } from 'react';

/**
 * Typewriter effect that cycles through `words`.
 * `words` must be a stable reference (declared outside the component).
 */
export default function useTyped(words, { typeSpeed = 70, deleteSpeed = 35, pause = 1500 } = {}) {
  const [text, setText] = useState('');

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setText(words[0]);
      return undefined;
    }

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const word = words[wordIndex];
      charIndex += deleting ? -1 : 1;
      setText(word.slice(0, charIndex));

      let delay = deleting ? deleteSpeed : typeSpeed;
      if (!deleting && charIndex === word.length) {
        deleting = true;
        delay = pause;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 350;
      }
      timer = window.setTimeout(tick, delay);
    };

    timer = window.setTimeout(tick, 600);
    return () => window.clearTimeout(timer);
  }, [words, typeSpeed, deleteSpeed, pause]);

  return text;
}
