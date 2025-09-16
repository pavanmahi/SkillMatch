import React from 'react';

/**
 * ResponsiveWrapper component
 * Provides responsive class names based on screen size
 */
const ResponsiveWrapper = ({ 
  children, 
  className = '',
  smClassName = '', 
  mdClassName = '', 
  lgClassName = '', 
  xlClassName = '' 
}) => {
  // Combine all responsive classes
  const responsiveClasses = [
    className, // Base classes for all screen sizes
    smClassName ? `sm:${smClassName}` : '', // Small screens (640px+)
    mdClassName ? `md:${mdClassName}` : '', // Medium screens (768px+)
    lgClassName ? `lg:${lgClassName}` : '', // Large screens (1024px+)
    xlClassName ? `xl:${xlClassName}` : ''  // Extra large screens (1280px+)
  ].filter(Boolean).join(' ');

  return (
    <div className={responsiveClasses}>
      {children}
    </div>
  );
};

export default ResponsiveWrapper;