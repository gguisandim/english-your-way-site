"use client";

import { motion } from "motion/react";
import { Reveal } from "./Reveal";
import { TiltCard } from "./TiltCard";

const classes = [
  { number: "01", icon: "•••", title: "Conversation", text: "Prática de comunicação e situações do cotidiano.", tone: "dark" },
  { number: "02", icon: "Aa", title: "Vocabulary", text: "Ampliação de vocabulário em diferentes contextos.", tone: "paper" },
  { number: "03", icon: "✎", title: "Grammar", text: "Estruturas da língua apresentadas de forma clara.", tone: "red" },
  { number: "04", icon: "↯", title: "Practice", text: "Exercícios e atividades para aplicar o conteúdo.", tone: "dark" },
];

export function Classes() {
  return (
    <section className="section classes" id="aulas">
      <div className="section-index"><span>02</span><span>CLASSES</span></div>
      <div className="classes-heading">
        <Reveal><h2>WHAT WE CAN<br /><em>WORK ON.</em></h2></Reveal>
        <Reveal delay={0.1}><p>Uma visão direta dos principais pontos que podem fazer parte das aulas.</p></Reveal>
      </div>

      <div className="class-grid">
        {classes.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.07}>
            <TiltCard className={`class-card class-card-${item.tone}`} strength={4}>
              <span className="class-number">{item.number}</span>
              <motion.span
                className="class-icon"
                whileHover={{ rotate: index % 2 ? 8 : -8, scale: 1.08 }}
                transition={{ type: "spring", stiffness: 250, damping: 18 }}
                aria-hidden="true"
              >
                {item.icon}
              </motion.span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="class-mark" aria-hidden="true">{index % 2 ? "☆" : "↗"}</span>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
