"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { MagneticLink } from "./MagneticLink";
import { TiltCard } from "./TiltCard";

const words = [
  { text: "APRENDA", tone: "paper", rotate: -2 },
  { text: "INGLÊS", tone: "dark", rotate: 1 },
  { text: "DO", tone: "red", rotate: -1 },
  { text: "SEU", tone: "paper", rotate: 1 },
  { text: "JEITO", tone: "red", rotate: 2 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [canParallax, setCanParallax] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 22 });
  const collageX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const collageY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 110]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.86], [1, 0.12]);

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 821px) and (hover: hover) and (pointer: fine)",
    );
    const sync = () => setCanParallax(media.matches);

    sync();
    media.addEventListener("change", sync);

    return () => media.removeEventListener("change", sync);
  }, []);

  const parallaxEnabled = canParallax && !reduceMotion;

  return (
    <section
      ref={ref}
      className="hero"
      id="inicio"
      onMouseMove={(event) => {
        if (!parallaxEnabled) return;
        mouseX.set(event.clientX / window.innerWidth - 0.5);
        mouseY.set(event.clientY / window.innerHeight - 0.5);
      }}
    >
      <div className="hero-noise" aria-hidden="true" />
      <motion.div className="hero-inner" style={{ opacity: parallaxEnabled ? opacity : 1 }}>
        <motion.div className="hero-copy" style={{ y: parallaxEnabled ? copyY : 0 }}>
          <motion.span
            className="hero-kicker"
            initial={reduceMotion ? false : { opacity: 0, y: 20, rotate: -4 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0, rotate: -2 }}
            transition={{ delay: 1.25, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            Inglês, mas do seu jeito.
          </motion.span>

          <h1 className="hero-title" aria-label="Aprenda inglês do seu jeito">
            {words.map((word, index) => (
              <motion.span
                key={word.text}
                className={`title-piece title-piece-${word.tone}`}
                initial={reduceMotion ? false : { opacity: 0, y: 74, rotate: word.rotate * 4, scale: 0.9 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0, rotate: word.rotate, scale: 1 }}
                transition={{
                  delay: 1.12 + index * 0.08,
                  duration: 0.72,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word.text}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="hero-text"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 1.55, duration: 0.65 }}
          >
            Aulas de inglês personalizadas, criativas e diretas para aprender no próprio ritmo e usar o idioma de verdade.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 1.68, duration: 0.6 }}
          >
            <MagneticLink href="#aulas" className="button button-primary">
              <span>Conheça as aulas</span><span aria-hidden="true">↗</span>
            </MagneticLink>
            <MagneticLink href="#sobre" className="button button-outline">
              <span>Sobre</span><span aria-hidden="true">→</span>
            </MagneticLink>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          style={{
            y: parallaxEnabled ? visualY : 0,
            x: parallaxEnabled ? portraitX : 0,
          }}
        >
          <motion.div
            className="mini-photo-cluster"
            style={{
              x: parallaxEnabled ? collageX : 0,
              y: parallaxEnabled ? collageY : 0,
            }}
          >
            <TiltCard className="mini-photo mini-photo-outdoors" strength={4}>
              <span className="photo-tape tape-light" aria-hidden="true" />
              <Image
                src="/images/moment-outdoors.webp"
                alt="Registro durante um passeio ao ar livre"
                width={640}
                height={800}
                sizes="150px"
              />
              <small>✦</small>
            </TiltCard>
            <TiltCard className="mini-photo mini-photo-celebration" strength={5}>
              <span className="photo-tape tape-red" aria-hidden="true" />
              <Image
                src="/images/moment-celebration.webp"
                alt="Registro em uma comemoração"
                width={640}
                height={800}
                sizes="150px"
              />
              <small>✦</small>
            </TiltCard>
          </motion.div>

          <div className="portrait-paper" aria-hidden="true" />
          <TiltCard className="portrait-frame" strength={5}>
            <Image
              src="/images/portrait-main.webp"
              alt="Retrato de quem conduz as aulas de inglês"
              width={720}
              height={1280}
              priority
              sizes="(max-width: 900px) 86vw, 43vw"
            />
            <span className="portrait-label label-top">✦</span>
            <span className="portrait-label label-bottom">✦</span>
          </TiltCard>
          <motion.span
            className="hero-star hero-star-one"
            style={{
              x: parallaxEnabled ? portraitX : 0,
              y: parallaxEnabled ? portraitY : 0,
            }}
            aria-hidden="true"
          >
            ☆
          </motion.span>
          <motion.span
            className="hero-star hero-star-two"
            style={{
              x: parallaxEnabled ? collageX : 0,
              y: parallaxEnabled ? collageY : 0,
            }}
            aria-hidden="true"
          >
            ✦
          </motion.span>
          <span className="hero-arrow" aria-hidden="true">↙</span>
          <span className="hero-checker" aria-hidden="true" />
        </motion.div>
      </motion.div>

      <div className="hero-marquee" aria-hidden="true">
        <div>
          {Array.from({ length: 2 }).map((_, group) => (
            <span key={group}>
              FALE <i>★</i> PRATIQUE <i>★</i> CONECTE-SE <i>★</i> SEJA VOCÊ <i>★</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
