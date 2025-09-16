import React from 'react';
import { motion } from 'framer-motion';

/**
 * FadeIn component
 * Wraps children in a fade-in animation using Framer Motion
 */
const FadeIn = ({ children, delay = 0, duration = 0.5, className = '' }) => {
  // Animation variants
  const variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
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

export default FadeIn;