"use client";

import { Reveal } from "./Reveal";

const whatsappUrl =
  "https://wa.me/559189125623?text=Ol%C3%A1%21%20Gostaria%20de%20saber%20mais%20sobre%20as%20aulas%20de%20ingl%C3%AAs.";

export function Contact() {
  return (
    <section className="section contact" id="contato">
      <Reveal>
        <div className="contact-paper">
          <div>
            <span className="contact-kicker">READY WHEN YOU ARE</span>

            <h2>
              LET&apos;S LEARN
              <br />
              TOGETHER.
            </h2>
          </div>

          <div className="contact-copy">
            <p>
              Entre em contato para conhecer melhor as aulas e consultar
              horários disponíveis.
            </p>

            <a
              className="contact-whatsapp"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Conversar pelo WhatsApp"
            >
              <span aria-hidden="true">↗</span>
              FALAR NO WHATSAPP
            </a>
          </div>

          <span className="contact-star" aria-hidden="true">
            ✦
          </span>
        </div>
      </Reveal>
    </section>
  );
}