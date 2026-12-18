import { FaGithub } from "react-icons/fa";
import { Reveal, Stagger, Item, Eyebrow } from "./motion.jsx";

const proyectos = [
  {
    featured: true,
    tag: "★ destacado",
    titulo: "Punto de venta para pizzería",
    img: "/shots/pizzeria.jpg",
    alt: "Captura del punto de venta de pizzería: pantalla de ingreso al sistema",
    desc: "POS web en uso en una pizzería local: catálogo, ventas en efectivo con cálculo de cambio, devoluciones y corte de caja, sincronizado entre tablets y celulares con Supabase.",
    stack: ["React", "TypeScript", "Supabase", "Tailwind", "Vitest"],
    url: "https://github.com/Hilary97/punto-venta-pizzeria",
  },
  {
    tag: "ios · swiftui",
    titulo: "ChambaFlow",
    desc: "App iOS nativa para DJs y proveedores de eventos: embudo de leads, recordatorios locales y persistencia con SwiftData, con UI Liquid Glass de iOS 26.",
    stack: ["SwiftUI", "SwiftData", "Swift 6", "iOS 26"],
    url: "https://github.com/Hilary97/Chambaflow.git",
  },
  {
    tag: "ios · watchos",
    titulo: "Cambio — calculadora de cambio",
    img: "/shots/cambio.jpg",
    contain: true,
    alt: "Captura de la app Cambio en iPhone con el desglose de billetes y monedas",
    desc: "Calculadora de cambio para el mostrador en pesos: total y efectivo recibido, desglose exacto de billetes y monedas, división de cuenta y teclas de operación. También corre en Apple Watch.",
    stack: ["SwiftUI", "Swift", "watchOS", "Swift Testing"],
    url: "https://github.com/Hilary97/cambio.git",
  },
  {
    tag: "ios · swiftui",
    titulo: "Precisión — entrenador de tipeo",
    desc: "App iPhone de mecanografía en español rioplatense: drills estrictos, modo arcade y test de tiempo, con perfil de errores por tecla y suite de tests del core.",
    stack: ["SwiftUI", "Swift", "XCTest", "iOS"],
    url: "https://github.com/Hilary97/precision.git",
  },
  {
    tag: "ios · swiftui",
    titulo: "Notas — letras con modo evento",
    img: "/shots/notas.jpg",
    contain: true,
    alt: "Captura de la app Notas en iPhone con la biblioteca de letras",
    desc: "App iOS nativa para llevar las letras sin conexión: biblioteca local, búsqueda por prefijos y siglas, modo evento a pantalla completa con auto-scroll de velocidad ajustable que arranca en la primera línea y frena al final, editor con borradores e importación de HTML, Znote y tar.",
    stack: ["SwiftUI", "Swift 6", "Swift Testing", "iOS"],
    url: "https://github.com/Hilary97/notas-ios",
  },
  {
    tag: "web · pagos",
    titulo: "Neo — de solo efectivo a vender online",
    img: "/shots/neo.jpg",
    alt: "Captura de la landing de Neo para Hot Sale",
    desc: "Landing de Hot Sale con PayPal y Mercado Pago integrados. Construida en días con agentes de IA en el flujo de desarrollo.",
    stack: ["React", "PayPal", "Mercado Pago", "IA"],
    url: "https://github.com/Hilary97/neo",
  },
  {
    tag: "web · landing",
    titulo: "Invitaciones digitales",
    img: "/shots/invitaciones.jpg",
    alt: "Captura de la landing de invitaciones digitales",
    desc: "Bodas, XV años y eventos, con contacto por WhatsApp y correo.",
    stack: ["React", "Tailwind"],
    url: "https://github.com/Hilary97/invitaciones-web",
  },
  {
    tag: "web · plataforma",
    titulo: "Rural Net",
    img: "/shots/rural.jpg",
    alt: "Captura de la plataforma Rural Net",
    desc: "Conectividad para zonas rurales.",
    url: "https://github.com/Hilary97/Codigo-de-Plataforma-RuralNet.git",
  },
  {
    tag: "web · api",
    titulo: "GeoWeather",
    img: "/shots/clima.jpg",
    alt: "Captura de la app de clima GeoWeather",
    desc: "Clima con búsqueda por ubicación.",
    url: "https://github.com/Hilary97/App-del-clima..git",
  },
  {
    tag: "web · crud",
    titulo: "Biblioteca CRUD",
    img: "/shots/crud.jpg",
    alt: "Captura de la biblioteca CRUD con el listado de libros",
    desc: "Gestión de libros con operaciones CRUD completas.",
    url: "https://github.com/Hilary97/Proyecto_CRUD.git",
  },
  {
    tag: "web · bootcamp",
    titulo: "Landing Page",
    img: "/IMGLandingPage.png",
    alt: "Captura de la landing page del proyecto final Full Stack",
    desc: "Proyecto final Full Stack.",
    url: "https://github.com/Hilary97/Proyecto_Bootcamp.git",
  },
];

function Thumb({ p }) {
  if (!p.img) {
    return (
      <span
        aria-hidden="true"
        className="flex aspect-[16/10] w-full max-w-[340px] flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-line2 bg-void font-mono text-[11px] text-body"
      >
        <b className="font-normal text-yellow">{p.tag.split(" · ")[0]}</b>
        sin captura
      </span>
    );
  }
  return (
    <img
      src={p.img}
      alt={p.alt}
      loading="lazy"
      className={`block aspect-[16/10] w-full max-w-[340px] rounded-lg border border-line2 lg:max-w-none ${
        p.contain
          ? "bg-panel object-contain"
          : "object-cover object-top"
      }`}
    />
  );
}

export function Proyectos() {
  return (
    <section id="proyectos" className="border-t border-line py-20">
      <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-5">
        <div>
          <Eyebrow>proyectos</Eyebrow>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Lo que he construido
          </h2>
        </div>
        <a
          href="https://github.com/Hilary97"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line2 px-5 font-mono text-sm text-body transition hover:border-cyan hover:text-cyan"
        >
          <FaGithub aria-hidden="true" /> Todo en GitHub ↗
        </a>
      </Reveal>

      <Stagger className="overflow-hidden rounded-xl border border-line bg-shell" step={0.04}>
        {proyectos.map((p) => {
          const featured = Boolean(p.featured);
          return (
            <Item key={p.titulo} className="border-t border-line first:border-t-0">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group grid gap-4 px-5 py-4 transition hover:bg-panel lg:items-start ${
                  featured
                    ? "bg-panel lg:grid-cols-[320px_1fr_170px_84px]"
                    : "lg:grid-cols-[168px_1fr_180px_84px]"
                }`}
              >
                <Thumb p={p} />

                <span className="block min-w-0">
                  <span
                    className={`block font-mono text-xs ${
                      featured ? "text-orange" : "text-yellow"
                    }`}
                  >
                    {p.tag}
                  </span>
                  <p
                    className={`mt-1 mb-1 font-mono leading-snug text-paper ${
                      featured ? "text-xl" : "text-base"
                    }`}
                  >
                    {p.titulo}
                  </p>
                  <p className="m-0 max-w-[52ch] text-sm text-body">
                    {p.desc}
                  </p>
                </span>

                <i className="font-mono text-xs leading-6 text-body not-italic">
                  {p.stack ? p.stack.join(" · ") : "—"}
                </i>

                <span
                  className={`font-mono text-[13px] lg:text-right ${
                    featured ? "text-cyan" : "text-blue"
                  }`}
                >
                  ver código →
                </span>
              </a>
            </Item>
          );
        })}
      </Stagger>
    </section>
  );
}
