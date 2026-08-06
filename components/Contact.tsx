"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";

const email = "teacheroliveirah@gmail.com";

const whatsappUrl =
  "https://wa.me/559189125623?text=Ol%C3%A1%21%20Gostaria%20de%20saber%20mais%20sobre%20as%20aulas%20de%20ingl%C3%AAs.";

const emailUrl =
  "mailto:teacheroliveirah@gmail.com?subject=Parceria%20ou%20proposta&body=Ol%C3%A1%21%20Gostaria%20de%20conversar%20sobre%20uma%20parceria%20ou%20proposta.";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      const textArea = document.createElement("textarea");

      textArea.value = email;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";

      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  }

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
                aria-label="Enviar parceria ou proposta por e-mail"
              >
                <span aria-hidden="true">✉</span>
                ENVIAR E-MAIL
              </a>
            </div>

            <div className="contact-email-box">
              <div className="contact-email-content">
                <span className="contact-email-label">
                  PARCERIAS E PROPOSTAS
                </span>

                <a
                  className="contact-email-address"
                  href={`mailto:${email}`}
                >
                  {email}
                </a>
              </div>

              <button
                type="button"
                className={`contact-copy-button ${
                  copied ? "is-copied" : ""
                }`}
                onClick={handleCopyEmail}
                aria-label="Copiar endereço de e-mail"
              >
                <span aria-hidden="true">{copied ? "✓" : "⧉"}</span>
                {copied ? "COPIADO" : "COPIAR"}
              </button>

              <span className="sr-only" aria-live="polite">
                {copied ? "Endereço de e-mail copiado." : ""}
              </span>
            </div>
          </div>

          <span className="contact-star" aria-hidden="true">
            ✦
          </span>
        </div>
      </Reveal>
    </section>
  );
}