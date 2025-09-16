import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CircularProgressBar = ({ percentage, size = 200, strokeWidth = 15 }) => {
  const [progress, setProgress] = useState(0);
  
  // Calculate circle properties
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  
  // Center position
  const center = size / 2;
  
  useEffect(() => {
    // Animate the progress from 0 to the target percentage
    const timer = setTimeout(() => {
      setProgress(percentage);
    }, 200);
    
    return () => clearTimeout(timer);
  }, [percentage]);
  
  // Determine color based on percentage
  const getColor = () => {
    if (progress < 40) return '#EF4444'; // Red for low match
    if (progress < 70) return '#F59E0B'; // Amber for medium match
    return '#10B981'; // Green for high match
  };
  
  return (
    <div className="progress-container" style={{ width: size, height: size }}>
      {/* Background circle */}
      <svg width={size} height={size} className="progress-circle">
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="transparent"
          stroke="var(--color-dark)" // Dark background
          strokeWidth={strokeWidth}
        />
        
        {/* Progress circle */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="transparent"
          stroke={getColor()}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export default CircularProgressBar;