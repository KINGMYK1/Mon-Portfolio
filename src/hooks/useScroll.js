import { useState, useEffect, useRef } from 'react';

// ⚡ Bolt Performance Optimization:
// Replaced `lastScrollY` state with `useRef` to prevent unnecessary component re-renders
// on every scroll event when the scroll direction hasn't changed.
// Expected Impact: Significantly reduces React re-renders in components using this hook.
export const useScrollDirection = () => {
  const [isScrollingDown, setIsScrollingDown] = useState(false);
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