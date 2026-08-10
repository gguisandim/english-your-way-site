"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export function Intro() {
  const [visible, setVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const media = window.matchMedia("(max-width: 820px)");
    const sync = () => setIsMobile(media.matches);

    sync();
    media.addEventListener("change", sync);

    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const delay = reduceMotion ? 120 : isMobile ? 720 : 1450;
    const id = window.setTimeout(() => setVisible(false), delay);
    return () => window.clearTimeout(id);
  }, [isMobile, reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro"
          initial={{ opacity: 1 }}
          exit={
            isMobile
              ? {
                  opacity: 0,
                  scale: 1.012,
                  transition: {
                    duration: reduceMotion ? 0.1 : 0.26,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }
              : {
                  y: "-105%",
                  transition: {
                    duration: reduceMotion ? 0.15 : 0.78,
                    ease: [0.76, 0, 0.24, 1],
                  },
                }
          }
          aria-hidden="true"
        >
          <div className="intro-word" aria-label="English your way">
            {["ENGLISH", "YOUR", "WAY"].map((word, index) => (
              <motion.span
                key={word}
                initial={
                  reduceMotion
                    ? false
                    : {
                        y: isMobile ? 34 : 80,
                        opacity: 0,
                        rotate: index === 1 ? 2 : -2,
                      }
                }
                animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
                transition={{
                  delay: isMobile ? 0.06 + index * 0.08 : 0.12 + index * 0.12,
                  duration: isMobile ? 0.4 : 0.62,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
          </div>

          <motion.div
            className="intro-line"
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={reduceMotion ? undefined : { scaleX: 1 }}
            transition={{
              delay: isMobile ? 0.22 : 0.48,
              duration: isMobile ? 0.38 : 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
