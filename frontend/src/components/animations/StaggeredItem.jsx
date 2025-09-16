import React from 'react';
import { motion } from 'framer-motion';

/**
 * StaggeredItem component
 * Creates staggered animations for list or grid items
 */
const StaggeredItem = ({ children, index = 0, className = '' }) => {
  // Animation variants for staggered items
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
        delay: index * 0.1 // Stagger based on item index
      }
    },
    hover: { 
      scale: 1.03,
      transition: { duration: 0.2 }
    },
    tap: { 
      scale: 0.97,
      transition: { duration: 0.1 }
    }
  };

  return (
    <motion.div
      variants={variants}
      whileHover="hover"
      whileTap="tap"
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default StaggeredItem;