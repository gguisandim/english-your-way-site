"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { About } from "@/components/About";
import { Classes } from "@/components/Classes";
import { Contact } from "@/components/Contact";
import { CustomCursor } from "@/components/CustomCursor";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Statement } from "@/components/Statement";

export default function HomePage() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 150, damping: 28, mass: 0.24 });

  return (
    <>
      <Intro />
      <CustomCursor />
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <About />
        <Classes />
        <Statement />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
