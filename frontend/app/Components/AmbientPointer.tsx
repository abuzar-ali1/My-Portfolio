"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export default function AmbientPointer() {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const opacity = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 90, damping: 24, mass: 0.65 });
  const springY = useSpring(y, { stiffness: 90, damping: 24, mass: 0.65 });

  useEffect(() => {
    if (reduceMotion) return;

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      x.set(event.clientX - 240);
      y.set(event.clientY - 240);
      opacity.set(1);
    };
    const leave = () => opacity.set(0);

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [opacity, reduceMotion, x, y]);

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY, opacity }}
      className="pointer-events-none fixed left-0 top-0 z-[3] hidden h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(99,230,255,.085),rgba(167,139,250,.025)_38%,transparent_70%)] mix-blend-screen md:block"
    />
  );
}
