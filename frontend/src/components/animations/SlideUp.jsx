import React from 'react';
import { motion } from 'framer-motion';

/**
 * SlideUp component
 * Wraps children in a slide-up animation using Framer Motion
 */
const SlideUp = ({ children, delay = 0, duration = 0.5, distance = 50, className = '' }) => {
  // Animation variants
  const variants = {
    hidden: { 
      opacity: 0,
      y: distance 
    },
    visible: { 
      opacity: 1,
      y: 0,
      transition: {
        duration,
        delay,
        ease: 'easeOut'
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default SlideUp;