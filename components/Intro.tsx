"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export function Intro() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const id = window.setTimeout(() => setVisible(false), reduceMotion ? 150 : 1450);
    return () => window.clearTimeout(id);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro"
          initial={{ opacity: 1 }}
          exit={{ y: "-105%", transition: { duration: reduceMotion ? 0.15 : 0.78, ease: [0.76, 0, 0.24, 1] } }}
          aria-hidden="true"
        >
          <div className="intro-word" aria-label="English your way">
            {["ENGLISH", "YOUR", "WAY"].map((word, index) => (
              <motion.span
                key={word}
                initial={reduceMotion ? false : { y: 80, opacity: 0, rotate: index === 1 ? 2 : -2 }}
                animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
                transition={{ delay: 0.12 + index * 0.12, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            ))}
          </div>
          <motion.div
            className="intro-line"
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={reduceMotion ? undefined : { scaleX: 1 }}
            transition={{ delay: 0.48, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
