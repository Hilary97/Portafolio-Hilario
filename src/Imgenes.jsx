import imagenCertificados1 from "/1.png";
import imagenCertificado2 from "/Copia de 1.png";
import imagenInsignia1 from "/Certificado_Fullstack.png";
import imagenInsignia2 from "/CRUD.png";
import imagenInsignia3 from "/FirstPage.png";
import imagenHackthon from "/certificado_Hackthon.jpg";
import certficadoIngles from "/Constancia A2-Hilario Nava Jimenez.png";
import certificadoJavaScript from "/Certificado_JavaScript.png";
import certificadoBIG from "/CertificadoBIG.png";
import { Reveal, Stagger, Item, Eyebrow } from "./motion.jsx";

const certificados = [
  {
    src: imagenCertificados1,
    alt: "Diploma UTEL en Análisis en Sistemas Computacionales",
    label: "diplomado · sistemas computacionales",
    fuente: "UTEL Universidad",
  },
  {
    src: imagenCertificado2,
    alt: "Diploma UTEL en Asesoría en Ingeniería en Computación",
    label: "diplomado · ingeniería en computación",
    fuente: "UTEL Universidad",
  },
  {
    src: certficadoIngles,
    alt: "Constancia de inglés nivel A2 de Utel y Cambridge University Press",
    label: "inglés · nivel A2",
    fuente: "Utel · Cambridge University Press",
  },
  {
    src: imagenInsignia1,
    alt: "Certificado Full Stack",
    label: "full stack",
    fuente: "certificado",
  },
  {
    src: imagenInsignia2,
    alt: "Insignia CRUD",
    label: "operaciones CRUD",
    fuente: "insignia",
  },
  {
    src: imagenInsignia3,
    alt: "Insignia First Page",
    label: "first page",
    fuente: "insignia",
  },
  {
    src: imagenHackthon,
    alt: "Certificado de Hackathon",
    label: "hackathon",
    fuente: "certificado",
  },
  {
    src: certificadoJavaScript,
    alt: "Certificado de JavaScript",
    label: "javascript",
    fuente: "certificado",
  },
  {
    src: certificadoBIG,
    alt: "Certificado de iniciación al desarrollo con IA de BIG school",
    label: "desarrollo con IA",
    fuente: "BIG school",
  },
];

export function Imagen() {
  return (
    <section id="certificados" className="border-t border-line py-20">
      <Reveal>
        <Eyebrow>certificados</Eyebrow>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Certificados
        </h2>
      </Reveal>

      <Stagger
        className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
        step={0.05}
      >
        {certificados.map((c) => (
          <Item key={c.src}>
            <figure className="m-0 flex h-full flex-col overflow-hidden rounded-xl border border-line bg-shell transition hover:border-cyan">
              <img
                src={c.src}
                alt={c.alt}
                loading="lazy"
                className="block aspect-[4/3] w-full border-b border-line bg-paper object-contain"
              />
              <figcaption className="flex flex-col gap-0.5 px-3.5 py-3 font-mono text-xs leading-relaxed">
                <b className="font-normal text-paper">{c.label}</b>
                <span className="text-body">{c.fuente}</span>
              </figcaption>
            </figure>
          </Item>
        ))}
      </Stagger>
    </section>
  );
}
