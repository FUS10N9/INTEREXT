'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface StaggeredFadeInProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export default function StaggeredFadeIn({ 
  children, 
  className = '', 
  staggerDelay = 0.1 
}: StaggeredFadeInProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3 } }
  };

  // Convert children to array if it's not already
  const childrenArray = Array.isArray(children) ? children : [children];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className={className}
    >
      {childrenArray.map((child, index) => (
        <motion.div key={index} variants={item}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}