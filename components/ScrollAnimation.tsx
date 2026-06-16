"use client";

import { motion, Variants } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

interface MotionWrapperProps {
  children: React.ReactNode;
  className?: string;
  animationType?: 'fade-up' | 'fade-down' | 'scale' | 'slide-left' | 'slide-right' | 'bounce' | 'spring' | 'rotate';
  delay?: number;
  enableHover?: boolean;
  staggerChildren?: number;
}

export const ScrollAnimation = ({
  children,
  className,
  animationType = 'fade-up',
  delay = 0,
  enableHover = false,
  staggerChildren
}: MotionWrapperProps) => {
  const { ref, isVisible } = useScrollAnimation();

  const getAnimationVariants = (): Variants => {
    const baseTransition = {
      type: "spring" as const,
      damping: 25,
      stiffness: 120,
      delay: delay / 1000,
      ...(staggerChildren && { staggerChildren })
    };

    const animationSets = {
      'fade-up': {
        hidden: { opacity: 0, y: 60 },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: baseTransition
        },
        exit: { opacity: 0, y: -30 }
      },
      'fade-down': {
        hidden: { opacity: 0, y: -60 },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: baseTransition
        },
        exit: { opacity: 0, y: 30 }
      },
      'scale': {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { 
          opacity: 1, 
          scale: 1,
          transition: {
            type: "spring" as const,
            damping: 20,
            stiffness: 150,
            delay: delay / 1000
          }
        },
        exit: { opacity: 0, scale: 0.9 }
      },
      'slide-left': {
        hidden: { opacity: 0, x: -60 },
        visible: { 
          opacity: 1, 
          x: 0,
          transition: baseTransition
        },
        exit: { opacity: 0, x: -30 }
      },
      'slide-right': {
        hidden: { opacity: 0, x: 60 },
        visible: { 
          opacity: 1, 
          x: 0,
          transition: baseTransition
        },
        exit: { opacity: 0, x: 30 }
      },
      'bounce': {
        hidden: { opacity: 0, y: 100, scale: 0.8 },
        visible: { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          transition: {
            type: "spring" as const,
            damping: 15,
            stiffness: 200,
            delay: delay / 1000
          }
        },
        exit: { opacity: 0, y: -50, scale: 0.9 }
      },
      'spring': {
        hidden: { opacity: 0, scale: 0, rotate: -180 },
        visible: { 
          opacity: 1, 
          scale: 1, 
          rotate: 0,
          transition: {
            type: "spring" as const,
            damping: 20,
            stiffness: 100,
            delay: delay / 1000
          }
        },
        exit: { opacity: 0, scale: 0.8, rotate: 90 }
      },
      'rotate': {
        hidden: { opacity: 0, rotate: -45, scale: 0.8 },
        visible: { 
          opacity: 1, 
          rotate: 0, 
          scale: 1,
          transition: {
            type: "spring" as const,
            damping: 20,
            stiffness: 120,
            delay: delay / 1000
          }
        },
        exit: { opacity: 0, rotate: 45, scale: 0.9 }
      }
    };
    
    return animationSets[animationType];
  };

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      variants={getAnimationVariants()}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      exit="exit"
      whileHover={enableHover ? { 
        scale: 1.05, 
        y: -5,
        transition: { type: "spring" as const, damping: 20, stiffness: 300 }
      } : undefined}
      whileTap={enableHover ? { scale: 0.95 } : undefined}
    >
      {children}
    </motion.div>
  );
};