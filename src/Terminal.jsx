import { useRef, useState } from "react";

const P = ({ children }) => <span className="text-green">{children}</span>;
const K = ({ children }) => <span className="text-cyan">{children}</span>;
const F = ({ children }) => <span className="text-blue">{children}</span>;
const C = ({ children }) => <span className="text-body">{children}</span>;

const L = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-cyan underline-offset-4 hover:underline"
  >
    {children}
  </a>
);

const comandos = [
  {
    id: "whoami",
    label: "whoami",
    out: (
      <>
        <K>Hilario Nava</K> — Ingeniero de Software Full Stack{"\n"}
        <C># web: React · TypeScript · Supabase · Tailwind</C>
        {"\n"}
        <C># iOS: Swift 6 · SwiftUI · SwiftData · watchOS</C>
        {"\n"}
        <C># método: arquitectura + agentes de IA en el flujo</C>
        {"\n"}
        <F>pizzería</F>: POS en uso real con corte de caja y{" "}
        <K>ventas en efectivo</K>
      </>
    ),
  },
  {
    id: "stack",
    label: "stack",
    out: (
      <>
        <span className="text-violet">const</span> <F>web</F> = [
        <K>"React"</K>, <K>"TypeScript"</K>, <K>"Tailwind"</K>,{" "}
        <K>"Supabase"</K>, <K>"Vite"</K>]{"\n"}
        <span className="text-violet">const</span> <F>ios</F> = [
        <K>"Swift 6"</K>, <K>"SwiftUI"</K>, <K>"SwiftData"</K>,{" "}
        <K>"watchOS"</K>, <K>"XCTest"</K>]{"\n"}
        <span className="text-violet">const</span> <F>calidad</F> = [
        <K>"Vitest"</K>, <K>"Swift Testing"</K>, <K>"Motion"</K>]
        {"\n"}
        <C>// 11 proyectos publicados en github.com/Hilary97</C>
      </>
    ),
  },
  {
    id: "proyectos",
    label: "proyectos",
    out: (
      <>
        <span className="text-body">drwxr-xr-x</span>{" "}
        <span className="text-orange">destacado</span>{" "}
        <F>punto-venta-pizzeria</F>{" "}
        <C>POS web en uso real</C>
        {"\n"}
        <span className="text-body">drwxr-xr-x</span>{" "}
        <span className="text-yellow">ios</span> <F>ChambaFlow</F>{" "}
        <C>pipeline de clientes para eventos</C>
        {"\n"}
        <span className="text-body">drwxr-xr-x</span>{" "}
        <span className="text-magenta">ios+watch</span> <F>Cambio</F>{" "}
        <C>calculadora de cambio</C>
        {"\n"}
        <span className="text-body">drwxr-xr-x</span>{" "}
        <span className="text-yellow">ios</span> <F>Precisión</F>{" "}
        <C>entrenador de tipeo</C>
        {"\n"}
        <span className="text-body">drwxr-xr-x</span>{" "}
        <span className="text-yellow">ios</span> <F>Notas</F>{" "}
        <C>letras con modo evento</C>
        {"\n"}
        <span className="text-body">drwxr-xr-x</span>{" "}
        <span className="text-green">web</span> <F>Neo</F>{" "}
        <C>landing con pagos online</C>
      </>
    ),
  },
  {
    id: "contacto",
    label: "contacto",
    out: (
      <>
        correo{"    "}
        <L href="mailto:navahilario499@gmail.com">
          navahilario499@gmail.com
        </L>
        {"\n"}
        linkedin{"  "}
        <L href="https://www.linkedin.com/in/hilario-nava">
          /in/hilario-nava
        </L>
        {"\n"}
        whatsapp{"  "}
        <L href="https://wa.me/523313023706">wa.me/523313023706</L>
        {"\n"}
        github{"    "}
        <L href="https://github.com/Hilary97">@Hilary97</L>
      </>
    ),
  },
];

export function Terminal() {
  const [activo, setActivo] = useState(comandos[0].id);
  const tabs = useRef([]);
  const actual = comandos.find((c) => c.id === activo);

  const onKeyDown = (e, i) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % comandos.length;
    if (e.key === "ArrowLeft")
      n = (i + comandos.length - 1) % comandos.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = comandos.length - 1;
    tabs.current[n]?.focus();
    setActivo(comandos[n].id);
  };

  return (
    <div
      className="overflow-hidden rounded-2xl border border-line2 bg-panel shadow-[0_30px_70px_-34px_rgb(0_0_0/0.95)]"
      aria-label="Terminal interactiva con información de Hilario"
      role="region"
    >
      <div className="flex items-center gap-2.5 border-b border-line px-4 py-3 font-mono text-xs text-body">
        <i className="h-2.5 w-2.5 rounded-full bg-red" />
        <i className="h-2.5 w-2.5 rounded-full bg-yellow" />
        <i className="h-2.5 w-2.5 rounded-full bg-green" />
        <span className="ml-1.5">hilario@solaris: ~/portafolio</span>
      </div>

      <div
        role="tablist"
        aria-label="Comandos"
        className="flex flex-wrap gap-1.5 px-3.5 pt-3"
      >
        {comandos.map((c, i) => {
          const sel = c.id === activo;
          return (
            <button
              key={c.id}
              ref={(el) => (tabs.current[i] = el)}
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={sel}
              aria-controls="terminal-screen"
              tabIndex={sel ? 0 : -1}
              onClick={() => setActivo(c.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`min-h-[34px] cursor-pointer rounded-md border px-3 font-mono text-[13px] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow ${
                sel
                  ? "border-cyan bg-shell text-cyan"
                  : "border-line2 text-body hover:text-paper"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div
        id="terminal-screen"
        role="tabpanel"
        aria-labelledby={`tab-${activo}`}
        aria-live="polite"
        className="min-h-[330px] px-5 pt-4 pb-6 font-mono text-sm leading-7"
      >
        <pre className="m-0 font-[inherit] whitespace-pre-wrap">
          <P>$</P> {actual.label}
          {"\n"}
          {actual.out}
          {"\n"}
          <P>$</P>{" "}
          <span
            aria-hidden="true"
            className="inline-block h-4 w-2 animate-pulse bg-green align-[-3px] motion-reduce:animate-none"
          />
        </pre>
      </div>
      <p className="px-5 pb-4 font-mono text-xs text-body">
        Usá las pestañas con Tab y Enter. ← → cambian de pestaña.
      </p>
    </div>
  );
}
