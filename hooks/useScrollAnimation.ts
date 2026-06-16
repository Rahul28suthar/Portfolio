
"use client";

import { useEffect, useRef, useState } from 'react';

export const useScrollAnimation = (threshold = 0.1, rootMargin = '-50px') => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Element is entering viewport
        if (entry.isIntersecting) {
          setIsVisible(true);
          setHasAnimated(true);
        } 
        // Element is leaving viewport and has been animated before
        else if (hasAnimated) {
          setIsVisible(false);
        }
      },
      { 
        threshold,
        rootMargin // This creates a buffer zone around the viewport
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, rootMargin, hasAnimated]);

  return { ref, isVisible, hasAnimated };
};