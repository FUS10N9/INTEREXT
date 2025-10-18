'use client';

import { motion } from 'framer-motion';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  type?: 'svg' | 'png';
  src?: string;
  animate?: boolean;
}

export default function Logo({ size = 'md', className = '', type = 'svg', src = '/logo.png', animate = false }: LogoProps) {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-10 w-10',
    xl: 'h-12 w-12',
  };

  // If type is PNG, render the PNG version
  if (type === 'png') {
    return (
      <div className={`${sizeClasses[size]} ${className}`}>
        <img 
          src={src} 
          alt="Interext Logo" 
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  // Default SVG version with optional animation
  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <svg 
        viewBox="0 0 100 100" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Outer circle - draws when animate is true */}
        <motion.circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="#4F46E5"
          strokeWidth="8"
          initial={{ pathLength: 0 }}
          animate={animate ? { pathLength: 1 } : {}}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
        
        {/* Inner circles - scale in when animate is true */}
        <motion.circle
          cx="30"
          cy="35"
          r="8"
          fill="#06B6D4"
          initial={{ scale: 0 }}
          animate={animate ? { scale: 1 } : {}}
          transition={{ duration: 0.3, delay: 0.8 }}
        />
        <motion.circle
          cx="70"
          cy="35"
          r="8"
          fill="#06B6D4"
          initial={{ scale: 0 }}
          animate={animate ? { scale: 1 } : {}}
          transition={{ duration: 0.3, delay: 0.9 }}
        />
        <motion.circle
          cx="50"
          cy="65"
          r="8"
          fill="#06B6D4"
          initial={{ scale: 0 }}
          animate={animate ? { scale: 1 } : {}}
          transition={{ duration: 0.3, delay: 1.0 }}
        />
        
        {/* Connecting lines - draw with staggered delays when animate is true */}
        <motion.line
          x1="30"
          y1="35"
          x2="50"
          y2="65"
          stroke="#4F46E5"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          animate={animate ? { pathLength: 1 } : {}}
          transition={{ duration: 0.5, delay: 1.2 }}
        />
        <motion.line
          x1="70"
          y1="35"
          x2="50"
          y2="65"
          stroke="#4F46E5"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          animate={animate ? { pathLength: 1 } : {}}
          transition={{ duration: 0.5, delay: 1.3 }}
        />
        <motion.line
          x1="30"
          y1="35"
          x2="70"
          y2="35"
          stroke="#4F46E5"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          animate={animate ? { pathLength: 1 } : {}}
          transition={{ duration: 0.5, delay: 1.4 }}
        />
      </svg>
    </div>
  );
}