import React, { useEffect } from 'react';
import { useInView } from 'framer-motion';

/**
 * ScrollAnimation component
 * Triggers animations when elements come into view during scrolling
 */
const ScrollAnimation = ({ children, className = '', threshold = 0.2 }) => {
  const { ref, inView } = useInView({
    threshold,
    triggerOnce: true
  });

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${className} ${
        inView 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-10'
      }`}
    >
      {children}
    </div>
  );
};

export default ScrollAnimation;