import { useState, useEffect, useRef } from 'react';

export const useScrollDirection = () => {
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  // ⚡ Bolt: Track intermediate scroll position with useRef instead of useState
  // to prevent triggering full component re-renders on every scroll event tick.
  const lastScrollY = useRef(0);

  useEffect(() => {
    const updateScrollDirection = () => {
      const currentScrollY = window.scrollY;
      
      // ⚡ Bolt: Only update React state when the derived direction actually changes
      if (currentScrollY > lastScrollY.current + 10) {
        setIsScrollingDown(true);
      } else if (currentScrollY < lastScrollY.current - 10) {
        setIsScrollingDown(false);
      }
      
      // ⚡ Bolt: Update intermediate tracking value silently
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', updateScrollDirection, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollDirection);
  }, []); // ⚡ Bolt: Empty dependency array ensures listener isn't re-attached on render

  return isScrollingDown;
};