"use client";

import { motion } from "motion/react";
import { Reveal } from "./Reveal";
import { TiltCard } from "./TiltCard";

const classes = [
  {
    number: "01",
    icon: "•••",
    title: "Conversation",
    text: "Prática de comunicação em situações reais e do cotidiano.",
    tone: "dark",
  },
  {
    number: "02",
    icon: "Aa",
    title: "Vocabulary",
    text: "Ampliação de vocabulário em diferentes temas e contextos.",
    tone: "paper",
  },
  {
    number: "03",
    icon: "✎",
    title: "Grammar",
    text: "Estruturas da língua apresentadas de maneira clara e contextualizada.",
    tone: "red",
  },
  {
    number: "04",
    icon: "↯",
    title: "Practice",
    text: "Exercícios e atividades para aplicar o conteúdo aprendido.",
    tone: "dark",
  },
];

export function Classes() {
  return (
    <section className="section classes" id="aulas">
      <div className="section-index">
        <span>02</span>
        <span>CLASSES</span>
      </div>

      <div className="classes-heading">
        <Reveal>
          <h2>
            WHAT WE CAN
            <br />
            <em>WORK ON.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p>
            Os principais conteúdos podem ser adaptados aos objetivos e ao
            ritmo de cada estudante.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.14}>
        <div className="classes-info">
          <div className="classes-info-heading">
            <span className="classes-info-index">HOW IT WORKS</span>

            <h3>
              AULAS ONLINE,
              <br />
              MATERIAL PERSONALIZADO.
            </h3>
          </div>

          <div className="classes-info-copy">
            <p>
              As aulas são realizadas de forma on-line, com materiais
              personalizados de acordo com o nível, os objetivos e as
              necessidades de aprendizagem.
            </p>

            <div className="classes-info-tags" aria-label="Características das aulas">
              <span>100% online</span>
              <span>Material personalizado</span>
              <span>Conteúdo adaptado</span>
            </div>
          </div>

          <motion.span
            className="classes-info-mark"
            animate={{ rotate: [0, 8, -4, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatDelay: 2,
            }}
            aria-hidden="true"
          >
            ✦
          </motion.span>
        </div>
      </Reveal>

      <div className="class-grid">
        {classes.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.07}>
            <TiltCard
              className={`class-card class-card-${item.tone}`}
              strength={4}
            >
              <span className="class-number">{item.number}</span>

              <motion.span
                className="class-icon"
                whileHover={{
                  rotate: index % 2 ? 8 : -8,
                  scale: 1.08,
                }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 18,
                }}
                aria-hidden="true"
              >
                {item.icon}
              </motion.span>

              <h3>{item.title}</h3>
              <p>{item.text}</p>

              <span className="class-mark" aria-hidden="true">
                {index % 2 ? "☆" : "↗"}
              </span>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}