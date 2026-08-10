"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useState } from "react";
import type { MouseEvent, ReactNode } from "react";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

export function TiltCard({ children, className, strength = 7 }: TiltCardProps) {
  const reduceMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(false);
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const rotateX = useSpring(
    useTransform(pointerY, [0, 1], [strength, -strength]),
    {
      stiffness: 170,
      damping: 22,
    },
  );
  const rotateY = useSpring(
    useTransform(pointerX, [0, 1], [-strength, strength]),
    {
      stiffness: 170,
      damping: 22,
    },
  );

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setCanTilt(media.matches);

    sync();
    media.addEventListener("change", sync);

    return () => media.removeEventListener("change", sync);
  }, []);

  const motionEnabled = canTilt && !reduceMotion;

  function onMove(event: MouseEvent<HTMLDivElement>) {
    if (!motionEnabled) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width);
    pointerY.set((event.clientY - bounds.top) / bounds.height);
  }

  function onLeave() {
    if (!motionEnabled) return;
    pointerX.set(0.5);
    pointerY.set(0.5);
  }

  return (
    <motion.div
      className={className}
      style={
        motionEnabled
          ? { rotateX, rotateY, transformStyle: "preserve-3d" }
          : undefined
      }
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={motionEnabled ? { y: -7 } : undefined}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}
