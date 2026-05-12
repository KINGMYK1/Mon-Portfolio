import { useState, useEffect, useRef } from 'react';

export const useScrollDirection = () => {
  const [isScrollingDown, setIsScrollingDown] = useState(false);

  // ⚡ Bolt Performance Optimization:
  // Use useRef instead of useState for lastScrollY.
  // This prevents unnecessary re-renders on every scroll tick and allows
  // the useEffect to only run once on mount, as we don't need to add/remove
  // the event listener when lastScrollY changes.
  const lastScrollY = useRef(0);

  useEffect(() => {
    const updateScrollDirection = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY.current + 10) {
        setIsScrollingDown(true);
      } else if (currentScrollY < lastScrollY.current - 10) {
        setIsScrollingDown(false);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', updateScrollDirection, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollDirection);
  }, []);

  return isScrollingDown;
};