"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.2,
  });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: "0 0" }}
      className="fixed left-0 right-0 top-0 z-50 h-[2px] bg-gradient-to-r from-accent/60 via-accent to-accent/60"
    />
  );
}
