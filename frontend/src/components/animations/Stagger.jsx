import React from 'react';
import { motion } from 'framer-motion';

/**
 * Stagger component
 * Creates staggered animations for lists of items
 */
const Stagger = ({ children, staggerDelay = 0.1, initialDelay = 0, className = '' }) => {
  // Container variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: initialDelay,
        staggerChildren: staggerDelay
      }
    }
  };

  // Child variants (to be used by children)
  const childVariants = {
    hidden: { 
      opacity: 0,
      y: 20 
    },
    visible: { 
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: 'easeOut'
      }
    }
  };

  // Clone children and add motion variants
  const staggeredChildren = React.Children.map(children, child => {
    if (React.isValidElement(child)) {
      return (
        <motion.div variants={childVariants}>
          {child}
        </motion.div>
      );
    }
    return child;
  });

  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {staggeredChildren}
    </motion.div>
  );
};

export default Stagger;