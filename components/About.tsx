"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "./Reveal";
import { TiltCard } from "./TiltCard";

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const noteX = useTransform(scrollYProgress, [0, 1], [-40, 70]);
  const photoY = useTransform(scrollYProgress, [0, 1], [55, -35]);

  return (
    <section ref={ref} className="section about" id="sobre">
      <div className="section-index"><span>01</span><span>ABOUT</span></div>
      <div className="about-grid">
        <Reveal className="about-heading">
          <motion.p className="hand-note" style={{ x: noteX }}>language has no boxes ↓</motion.p>
          <h2>ABOUT THE<br /><em>CLASSES.</em></h2>
        </Reveal>

        <Reveal className="about-copy" delay={0.08}>
          <p className="about-name"><strong>Siqueirão.</strong></p>
          <p>Primerio não binário da cidade nova que namora uma cearense e já foi no show de twenty one pilots a se formar em inglês.</p>
          <p>Demias informações que ainda não foram passadas para guilherem sandim</p>
        </Reveal>

        <motion.div className="about-media" style={{ y: photoY }}>
          <Reveal delay={0.16}>
            <TiltCard className="about-photo about-photo-main" strength={4}>
              <Image
                src="/images/moment-outdoors.webp"
                alt="Registro em um passeio ao ar livre"
                width={640}
                height={800}
                sizes="(max-width: 820px) 70vw, 300px"
              />
              <span>EXPLORE / CONNECT / LEARN</span>
            </TiltCard>
          </Reveal>
          <Reveal className="about-photo-secondary" delay={0.24}>
            <TiltCard className="about-photo about-photo-small" strength={5}>
              <Image
                src="/images/moment-celebration.webp"
                alt="Registro descontraído em uma comemoração"
                width={640}
                height={800}
                sizes="150px"
              />
              <span>BE YOURSELF.</span>
            </TiltCard>
          </Reveal>
        </motion.div>
      </div>
    </section>
  );
}
