'use client';

import { useEffect } from 'react';

// Custom hook — reusable logic, like a utility class in C#
// Call this in any Client Component that has .reveal elements
export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll('.reveal:not(.visible)')
            .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
