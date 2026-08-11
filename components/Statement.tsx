"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function Statement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="statement" aria-label="Mensagem">
      <motion.p style={{ x: left }}>COMECE DE ONDE VOCÊ ESTÁ.</motion.p>
      <motion.h2 style={{ x: right }}>APRENDA DO <strong>SEU JEITO.</strong></motion.h2>
      <span aria-hidden="true">★</span>
    </section>
  );
}
