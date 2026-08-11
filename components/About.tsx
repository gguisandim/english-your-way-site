"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useRef } from "react";
import { Reveal } from "./Reveal";
import { TiltCard } from "./TiltCard";

const floatingStickers = [
  {
    src: "/images/sticker-twenty-one-pilots.webp",
    label: "Twenty One Pilots",
    className: "about-sticker-top",
    duration: 5.2,
    rotate: [-4, 2, -4],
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
    label: "Homem-Aranha",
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

  return (
    <section ref={ref} className="section about about-profile" id="sobre">
      <div className="section-index">
        <span>01</span>
        <span>SOBRE</span>
      </div>

      <div className="about-profile-heading">
        <Reveal>
          <p className="about-profile-note">música · cultura · idioma ↓</p>

          <h2>
            SOBRE
            <br />
            <em>MIM.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="about-profile-lead">
            Um pouco sobre quem está por trás das aulas e dos materiais
            personalizados.
          </p>
        </Reveal>
      </div>

      <div className="about-profile-grid">
        <div className="about-content-stack">
          <Reveal>
            <article className="about-panel about-panel-paper">
              <span className="about-panel-label">SOBRE MIM</span>

              <h3>
                Olá! Meu nome é Heloisa, mas pode me chamar de professora!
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
              <span className="about-panel-label">TRAJETÓRIA PROFISSIONAL</span>

              <p>
                Sou formada pela <strong>UFPA</strong>, em{" "}
                <strong>Licenciatura em Língua Inglesa</strong>, atuo como
                professora em cursos de idiomas <strong>desde 2024</strong>,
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

        <aside
          className="about-collage"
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

          {floatingStickers.map((sticker, index) => (
            <motion.figure
              key={sticker.src}
              className={`about-reference-sticker ${sticker.className}`}
              animate={{
                y: [0, index % 2 === 0 ? -7 : 7, 0],
                rotate: sticker.rotate,
              }}
              transition={{
                duration: sticker.duration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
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
          ))}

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
        </aside>
      </div>
    </section>
  );
}
