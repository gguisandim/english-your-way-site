"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#inicio", label: "Home" },
  { href: "#sobre", label: "About" },
  { href: "#aulas", label: "Classes" },
  { href: "#contato", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");
  const { scrollY } = useScroll();
  const previousScroll = useRef(0);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = previousScroll.current;
    setScrolled(current > 20);
    setHidden(current > previous && current > 180 && !open);
    previousScroll.current = current;
  });

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current?.target.id) setActive(current.target.id);
      },
      { rootMargin: "-35% 0px -55%", threshold: 0.01 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      className={`site-header${scrolled ? " is-scrolled" : ""}`}
      animate={{ y: hidden ? "-120%" : 0 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
    >
      <a className="brand" href="#inicio" aria-label="Voltar ao início">
        <span>ENGLISH / YOUR WAY</span>
        <small>LANGUAGE · CULTURE · CONNECTION</small>
      </a>

      <nav className="desktop-nav" aria-label="Navegação principal">
        {links.map((link) => (
          <a key={link.href} className={active === link.href.slice(1) ? "is-active" : ""} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <button
        type="button"
        className={`menu-button${open ? " is-open" : ""}`}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            aria-label="Navegação móvel"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
          >
            {links.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.08 + index * 0.06 }}
              >
                <span>0{index + 1}</span>{link.label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
