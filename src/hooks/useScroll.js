import { useState, useEffect, useRef } from 'react';

export const useScrollDirection = () => {
  const [isScrollingDown, setIsScrollingDown] = useState(false);

  // ⚡ Bolt Performance Optimization:
  // We use `useRef` instead of `useState` for tracking intermediate, high-frequency
  // values like `lastScrollY`.
  //
  // Impact:
  // - Prevents unnecessary full component re-renders on every scroll tick.
  // - Prevents the scroll event listener from unmounting and remounting constantly
  //   (as `lastScrollY` is no longer a dependency of the `useEffect`).
  // - Significantly reduces CPU load during scroll.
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