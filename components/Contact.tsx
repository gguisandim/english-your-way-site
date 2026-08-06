"use client";

import { Reveal } from "./Reveal";

const whatsappUrl =
  "https://wa.me/559189125623?text=Ol%C3%A1%21%20Gostaria%20de%20saber%20mais%20sobre%20as%20aulas%20de%20ingl%C3%AAs.";

const emailUrl =
  "mailto:teacheroliveirah@gmail.com?subject=Parceria%20ou%20proposta&body=Ol%C3%A1%21%20Gostaria%20de%20conversar%20sobre%20uma%20parceria%20ou%20proposta.";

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
              Para conhecer as aulas e consultar horários, entre em contato pelo
              WhatsApp. Parcerias e propostas podem ser enviadas por e-mail.
            </p>

            <div className="contact-actions">
              <a
                className="contact-whatsapp"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Conversar pelo WhatsApp sobre as aulas"
              >
                <span aria-hidden="true">↗</span>
                WHATSAPP PARA AULAS
              </a>

              <a
                className="contact-whatsapp contact-email"
                href={emailUrl}
                aria-label="Enviar proposta ou parceria por e-mail"
              >
                <span aria-hidden="true">✉</span>
                PARCERIAS E PROPOSTAS
              </a>
            </div>

            <a
              className="contact-email-address"
              href="mailto:teacheroliveirah@gmail.com"
            >
              teacheroliveirah@gmail.com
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