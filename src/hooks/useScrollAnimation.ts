import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollAnimationOptions {
  y?: number;
  x?: number;
  opacity?: number;
  scale?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  ease?: string;
  start?: string;
  markers?: boolean;
}

export const useScrollAnimation = (
  selector: string,
  options: ScrollAnimationOptions = {}
) => {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const {
      y = 60,
      x = 0,
      opacity = 0,
      scale = 1,
      duration = 0.9,
      stagger = 0.12,
      delay = 0,
      ease = 'power3.out',
      start = 'top 85%',
      markers = false,
    } = options;

    const ctx = gsap.context(() => {
      const elements = document.querySelectorAll(selector);
      if (!elements.length) return;

      gsap.fromTo(
        elements,
        { y, x, opacity, scale },
        {
          y: 0,
          x: 0,
          opacity: 1,
          scale: 1,
          duration,
          stagger,
          delay,
          ease,
          scrollTrigger: {
            trigger: elements[0],
            start,
            toggleActions: 'play none none none',
            markers,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [selector]);

  return containerRef;
};

// Hook for a single element animation on scroll
export const useRevealOnScroll = (options: ScrollAnimationOptions = {}) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const {
      y = 50,
      opacity = 0,
      duration = 0.9,
      ease = 'power3.out',
      start = 'top 88%',
      delay = 0,
    } = options;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y, opacity },
        {
          y: 0,
          opacity: 1,
          duration,
          delay,
          ease,
          scrollTrigger: {
            trigger: ref.current,
            start,
            toggleActions: 'play none none none',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return ref;
};
