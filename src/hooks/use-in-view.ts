import { useEffect, useRef, useState } from "react";

/** Flips `shown` to true once the element scrolls into view (once only). */
export function useInView<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, shown };
}

/**
 * Slow fade-up for children of an element with `group/reveal` and
 * `data-shown={shown}`. Stagger with an inline transitionDelay.
 */
export const revealClass =
  "transition-[opacity,transform] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] opacity-0 translate-y-5 group-data-[shown=true]/reveal:opacity-100 group-data-[shown=true]/reveal:translate-y-0 motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0";

/**
 * Gold gradient text only paints inside its box, and Devanagari reaches well
 * past it: the hook of ी and ि rises above the headline, ु and ृ hang below,
 * and the hook of ी curls out past the last letter. Pad the box generously on
 * every side and take most of it back with negative margins, so nothing is
 * clipped while the lines keep the spacing they had with the old 0.14em pad.
 */
export const goldTextClass =
  "inline-block -mx-[0.15em] -my-[0.16em] px-[0.15em] py-[0.3em] text-gradient-gold";
