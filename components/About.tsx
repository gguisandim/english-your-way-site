"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { TiltCard } from "./TiltCard";

const floatingStickers = [
  {
    src: "/images/sticker-twenty-one-pilots.webp",
    label: "Twenty One Pilots",
    className: "about-sticker-top",
    duration: 5.2,
    rotate: [-4, 2, -4],
    secretTrigger: true,
  },
  {
    src: "/images/sticker-olivia-rodrigo.webp",
    label: "Olivia Rodrigo",
    className: "about-sticker-olivia",
    duration: 5.5,
    rotate: [-2, 3, -2],
  },
  {
    src: "/images/sticker-pink-pony-club.webp",
    label: "Chappell Roan",
    className: "about-sticker-chappell",
    duration: 5.8,
    rotate: [4, -2, 4],
  },
  {
    src: "/images/sticker-spiderman.webp",
    label: "Spider-Man",
    className: "about-sticker-spider",
    duration: 4.9,
    rotate: [-5, 3, -5],
  },
  {
    src: "/images/sticker-lorde.webp",
    label: "Lorde",
    className: "about-sticker-lorde",
    duration: 6.1,
    rotate: [3, -3, 3],
  },
];

export function About() {
  const ref = useRef<HTMLElement>(null);
  const twentyOneClickCount = useRef(0);
  const clickResetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [showTwentyOneMemory, setShowTwentyOneMemory] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const headingX = useTransform(scrollYProgress, [0, 1], [-28, 32]);
  const collageY = useTransform(scrollYProgress, [0, 1], [44, -30]);

  useEffect(() => {
    return () => {
      if (clickResetTimer.current) {
        clearTimeout(clickResetTimer.current);
      }
    };
  }, []);

  function handleTwentyOnePilotsClick() {
    if (showTwentyOneMemory) return;

    twentyOneClickCount.current += 1;

    if (clickResetTimer.current) {
      clearTimeout(clickResetTimer.current);
    }

    if (twentyOneClickCount.current >= 3) {
      twentyOneClickCount.current = 0;
      setShowTwentyOneMemory(true);
      return;
    }

    clickResetTimer.current = setTimeout(() => {
      twentyOneClickCount.current = 0;
    }, 900);
  }

  return (
    <section ref={ref} className="section about about-profile" id="sobre">
      <div className="section-index">
        <span>01</span>
        <span>ABOUT</span>
      </div>

      <div className="about-profile-heading">
        <Reveal>
          <motion.p className="about-profile-note" style={{ x: headingX }}>
            music · culture · language ↓
          </motion.p>

          <h2>
            ABOUT
            <br />
            <em>ME.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="about-profile-lead">
            Um pouco sobre quem está por trás das aulas e dos
            materiais personalizados.
          </p>
        </Reveal>
      </div>

      <div className="about-profile-grid">
        <div className="about-content-stack">
          <Reveal>
            <article className="about-panel about-panel-paper">
              <span className="about-panel-label">ABOUT ME</span>

              <h3>
                Hi there! Meu nome é Heloisa, mas pode me chamar de Teacher!
              </h3>

              <p>
                Inglês é uma das minhas paixões, assim como música e cultura
                pop.
              </p>

              <p>
                Meus artistas favoritos são <strong>Twenty One Pilots</strong>,{" "}
                <strong>Olivia Rodrigo</strong>, <strong>Chappell Roan</strong> e{" "}
                <strong>Lorde</strong>, mas gosto de muitos outros artistas de
                pop e rock!
              </p>

              <p>
                Sou fã de filmes de heróis e de ficção, principalmente
                (infelizmente?) da <strong>Marvel</strong>. Meu herói favorito é
                o <strong>Homem-Aranha</strong>.
              </p>

              <p>
                Tenho uma gata muito rechonchuda chamada <strong>Zezé</strong>,
                que é a luz da minha vida, mas gosto de animais no geral.
              </p>

              <p>
                Viajar sempre que possível é um dos meus objetivos, seja pra ir
                pra festivais de música ou pra conhecer diferentes paisagens.
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <article className="about-panel about-panel-red">
              <span className="about-panel-label">
                PROFESSIONAL BACKGROUND
              </span>

              <p>
                Sou formada pela <strong>UFPA</strong>, em{" "}
                <strong>Licenciatura em Língua Inglesa</strong>, atuo como
                professora em cursos de idiomas há <strong>2 anos</strong>,
                assim como dou aulas particulares adaptadas pro contexto
                comunicativo, focando em conversação e vocabulário.
              </p>

              <p>
                Trabalhei como tradutora para uma empresa privada durante a{" "}
                <strong>COP30</strong>, assim como tenho conhecimentos básicos
                de técnicas de tradução.
              </p>

              <p>
                Gosto de dar aulas personalizadas, sobre assuntos atuais e
                interessantes para o aluno, pois o Inglês além de ser uma ótima
                ferramenta para o mercado de trabalho e desenvolvimento
                profissional, é principalmente, uma ferramenta de comunicação e
                de expressão.
              </p>
            </article>
          </Reveal>
        </div>

        <motion.aside
          className="about-collage"
          style={{ y: collageY }}
          aria-label="Memórias, referências musicais e cultura pop"
        >
          <Reveal delay={0.12}>
            <TiltCard className="about-polaroid about-polaroid-main" strength={4}>
              <Image
                src="/images/moment-outdoors.webp"
                alt="Registro em um festival de música"
                width={1084}
                height={1280}
                sizes="(max-width: 920px) 76vw, 330px"
                className="about-polaroid-image"
              />
              <span className="about-polaroid-caption">✦</span>
            </TiltCard>
          </Reveal>

          <Reveal className="about-animal-card" delay={0.2}>
            <TiltCard className="about-polaroid about-polaroid-animal" strength={5}>
              <Image
                src="/images/about-animal.webp"
                alt="Registro em contato com um animal"
                width={900}
                height={1200}
                sizes="(max-width: 620px) 44vw, 190px"
                className="about-polaroid-image"
              />
              <span className="about-polaroid-caption">♡</span>
            </TiltCard>
          </Reveal>

          <Reveal className="about-cat-card" delay={0.26}>
            <TiltCard className="about-polaroid about-polaroid-cat" strength={5}>
              <Image
                src="/images/zeze.webp"
                alt="Zezé dentro de uma mala"
                width={1200}
                height={883}
                sizes="(max-width: 620px) 64vw, 270px"
                className="about-polaroid-image"
              />
              <span className="about-polaroid-caption">zeze</span>
            </TiltCard>
          </Reveal>

          <AnimatePresence>
            {showTwentyOneMemory && (
              <motion.div
                className="about-secret-memory"
                initial={{
                  opacity: 0,
                  y: 90,
                  scale: 0.72,
                  filter: "blur(16px)",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                exit={{ opacity: 0, y: 60, scale: 0.8 }}
                transition={{
                  duration: 1.65,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltCard
                  className="about-polaroid about-polaroid-memory"
                  strength={4}
                >
                  <Image
                    src="/images/twenty-one-pilots-memory.webp"
                    alt="Registro em um show do Twenty One Pilots"
                    width={788}
                    height={1400}
                    sizes="(max-width: 620px) 56vw, 245px"
                    className="about-polaroid-image"
                  />
                  <span className="about-polaroid-caption">
                    twenty one pilots memory ✦
                  </span>
                </TiltCard>
              </motion.div>
            )}
          </AnimatePresence>

          {floatingStickers.map((sticker, index) => {
            const animation = {
              y: [0, index % 2 === 0 ? -9 : 8, 0],
              rotate: sticker.rotate,
            };

            const transition = {
              duration: sticker.duration,
              repeat: Infinity,
              ease: "easeInOut" as const,
            };

            if (sticker.secretTrigger) {
              return (
                <motion.button
                  key={sticker.src}
                  type="button"
                  className={`about-reference-sticker about-reference-trigger ${sticker.className}`}
                  animate={animation}
                  transition={transition}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleTwentyOnePilotsClick}
                  aria-label="Twenty One Pilots. Clique três vezes para revelar uma memória."
                >
                  <Image
                    src={sticker.src}
                    alt="Twenty One Pilots"
                    width={240}
                    height={280}
                    sizes="110px"
                  />
                  <span className="about-sticker-caption">{sticker.label}</span>
                </motion.button>
              );
            }

            return (
              <motion.figure
                key={sticker.src}
                className={`about-reference-sticker ${sticker.className}`}
                animate={animation}
                transition={transition}
              >
                <Image
                  src={sticker.src}
                  alt=""
                  aria-hidden="true"
                  width={240}
                  height={280}
                  sizes="110px"
                />
                <figcaption>{sticker.label}</figcaption>
              </motion.figure>
            );
          })}

          <span
            className="about-collage-star about-collage-star-one"
            aria-hidden="true"
          >
            ☆
          </span>
          <span
            className="about-collage-star about-collage-star-two"
            aria-hidden="true"
          >
            ✦
          </span>
        </motion.aside>
      </div>
    </section>
  );
}
