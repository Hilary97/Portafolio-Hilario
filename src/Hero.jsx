import { motion } from "motion/react";
import CV from "/CV_Hilario_Nava.pdf";
import foto from "/MiFoto.png";
import { Terminal } from "./Terminal.jsx";

const EASE = [0.22, 1, 0.36, 1];

function enter(delay) {
  return {
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE },
  };
}

const btn =
  "inline-flex min-h-[46px] items-center rounded-lg border px-6 font-semibold transition hover:-translate-y-0.5";

export function Hero() {
  return (
    <section className="flex min-h-screen flex-col justify-center pt-28 pb-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <div className="mb-5 flex items-center gap-5">
            <motion.figure
              {...enter(0)}
              className="m-0 w-[104px] flex-none overflow-hidden rounded-xl border border-line2 bg-panel shadow-[0_20px_44px_-24px_rgb(0_0_0/0.95)] sm:w-[124px]"
            >
              <img
                src={foto}
                alt="Retrato de Hilario Nava"
                className="block aspect-[4/5] w-full object-cover object-[center_10%]"
              />
            </motion.figure>
            <div className="grid gap-2.5">
              <p className="font-mono text-sm text-body">
                <span className="text-green">~/</span> hola, soy
              </p>
              <p className="font-mono text-[13px] text-green">
                <span aria-hidden="true">● </span>disponible · remoto o
                presencial
              </p>
            </div>
          </div>

          <motion.h1
            {...enter(0.1)}
            className="mt-4 mb-5 font-display text-5xl leading-[0.94] font-extrabold tracking-tight sm:text-6xl xl:text-7xl"
          >
            Hilario <span className="text-outline block">Nava</span>
          </motion.h1>

          <motion.p
            {...enter(0.2)}
            className="mb-7 max-w-[46ch] text-lg text-body"
          >
            <b className="font-semibold text-paper">
              Ingeniero de Software Full Stack potenciado con IA.
            </b>{" "}
            Construyo apps web con React, TypeScript y Supabase, y apps
            nativas de iOS con Swift, SwiftUI y SwiftData, para solucionar
            problemas de negocios online y de operación en el mostrador,
            aplicando arquitectura y delegando agentes de IA para más
            productividad.
          </motion.p>

          <motion.div {...enter(0.3)} className="flex flex-wrap gap-3">
            <a
              href="#contacto"
              className={`${btn} border-cyan bg-cyan text-void hover:bg-cyan/85`}
            >
              Contrátame
            </a>
            <a
              href="#proyectos"
              className={`${btn} border-line2 text-paper hover:border-cyan hover:text-cyan`}
            >
              Ver proyectos
            </a>
            <a
              href={CV}
              target="_blank"
              rel="noopener noreferrer"
              download="CV Hilario Nava.pdf"
              className={`${btn} border-line2 text-paper hover:border-cyan hover:text-cyan`}
            >
              CV ↓
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
        >
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
}
