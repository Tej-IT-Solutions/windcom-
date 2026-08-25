import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export const WindcomCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Main cursor follows quickly
  const cursorX = useSpring(mouseX, {
    stiffness: 900,
    damping: 45,
    mass: 0.15,
  });

  const cursorY = useSpring(mouseY, {
    stiffness: 900,
    damping: 45,
    mass: 0.15,
  });

  // Outer ring has more inertia
  const ringX = useSpring(mouseX, {
    stiffness: 180,
    damping: 24,
    mass: 0.5,
  });

  const ringY = useSpring(mouseY, {
    stiffness: 180,
    damping: 24,
    mass: 0.5,
  });

  // Slight rotation based on horizontal mouse movement
  const ringRotate = useTransform(
    mouseX,
    [-500, 0, 500],
    [-8, 0, 8]
  );

  useEffect(() => {
    // Disable custom cursor on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    // This class is what the <style> block below targets to set `cursor: none`
    // on html/body/buttons/links — without it the native cursor never hides.
    document.documentElement.classList.add('windcom-custom-cursor');

    const handleMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      setIsVisible(true);

      const target = event.target as HTMLElement | null;

      if (!target) {
        setIsInteractive(false);
        return;
      }

      const interactiveElement = target.closest(
        'button, a, [role="button"], input, textarea, select, [data-cursor="interactive"]'
      );

      setIsInteractive(Boolean(interactiveElement));
    };

    const handleMouseDown = () => {
      setIsPressed(true);
    };

    const handleMouseUp = () => {
      setIsPressed(false);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.documentElement.classList.remove('windcom-custom-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.documentElement.removeEventListener(
        'mouseleave',
        handleMouseLeave
      );
      document.documentElement.removeEventListener(
        'mouseenter',
        handleMouseEnter
      );
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Hide native cursor only when custom cursor is active */}
      <style>
        {`
          @media (pointer: fine) {
            html.windcom-custom-cursor,
            html.windcom-custom-cursor body,
            html.windcom-custom-cursor button,
            html.windcom-custom-cursor a {
              cursor: none !important;
            }
          }
        `}
      </style>

      {/* Outer precision ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[99999]"
        style={{
          x: ringX,
          y: ringY,
          rotate: ringRotate,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
        }}
      >
        <motion.div
          animate={{
            width: isInteractive ? 54 : 38,
            height: isInteractive ? 54 : 38,
            borderWidth: isInteractive ? 1.5 : 1,
            opacity: isPressed ? 0.5 : 1,
          }}
          transition={{
            type: 'spring',
            stiffness: 350,
            damping: 25,
          }}
          className="relative rounded-full border border-red-600/70"
        >
          {/* Rotating precision segment */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute inset-[-2px] rounded-full"
          >
            <span className="absolute -top-[2px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-red-600" />
          </motion.div>

          {/* Small crosshair */}
          <motion.div
            animate={{
              scale: isInteractive ? 1 : 0.7,
              opacity: isInteractive ? 1 : 0.65,
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="h-[1px] w-2.5 bg-red-600/70" />
            <div className="absolute h-2.5 w-[1px] bg-red-600/70" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Core precision dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100000]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
        }}
      >
        <motion.div
          animate={{
            scale: isPressed ? 0.65 : isInteractive ? 1.25 : 1,
          }}
          transition={{
            type: 'spring',
            stiffness: 500,
            damping: 20,
          }}
          className="relative flex h-2.5 w-2.5 items-center justify-center rounded-full bg-red-600 shadow-[0_0_12px_rgba(220,38,38,0.45)]"
        >
          <span className="h-1 w-1 rounded-full bg-white" />
        </motion.div>
      </motion.div>
    </>
  );
};