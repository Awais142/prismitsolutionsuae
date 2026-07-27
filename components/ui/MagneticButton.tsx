"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
}

export default function MagneticButton({
  children,
  href,
  className = "",
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 300, damping: 20 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const scale = useSpring(1, springConfig);
  const glowOpacity = useTransform(scale, [1, 1.05], [0, 1]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Magnetic pull — button follows cursor within bounds
    const distX = (e.clientX - centerX) * 0.3;
    const distY = (e.clientY - centerY) * 0.3;

    x.set(distX);
    y.set(distY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    scale.set(1.05);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
    scale.set(1);
  };

  const Component = href ? "a" : "button";

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative inline-block"
    >
      <motion.div
        style={{ x: springX, y: springY, scale }}
        className="relative"
      >
        {/* Glow layer */}
        <motion.div
          className="absolute -inset-1 rounded-full bg-gradient-to-r from-teal to-emerald blur-lg"
          style={{ opacity: glowOpacity }}
          aria-hidden="true"
        />

        <Component
          {...(href ? { href } : {})}
          onClick={onClick}
          className={`relative inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-300 ${className}`}
        >
          {children}
        </Component>
      </motion.div>
    </div>
  );
}
