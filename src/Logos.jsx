import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import logoJavaScript from "/icons8-javascript.svg";
import logoGit from "/icons8-git.svg";
import logoHTML from "/icons8-html-5.svg";
import logoCSS from "/icons8-css3.svg";
import logoNode from "/icons8-nodo-js.svg";
import logoMySQL from "/mysql.svg";
import logoClaude from "/claude-color.svg";
import logoNeovim from "/neovim.svg";
import logoVercel from "/vercel.svg";
import logoNext from "/nextjs.svg";
import logoSupabase from "/supabase.svg";
import logoOpenAI from "/openai.svg";
import logoTypeScript from "/typescript.svg";
import logoGentleAI from "/gentle-ai.png";
import logoSwift from "/swift.svg";
import logoXcode from "/xcode.svg";
import logoApple from "/apple.svg";
import { Reveal, Stagger, Item, Eyebrow } from "./motion.jsx";

const grupos = [
  {
    titulo: "frontend",
    items: [
      { src: reactLogo, name: "React" },
      { src: logoTypeScript, name: "TypeScript" },
      { src: logoJavaScript, name: "JavaScript" },
      { src: logoNext, name: "Next.js" },
      { src: viteLogo, name: "Vite" },
      { src: logoHTML, name: "HTML5" },
      { src: logoCSS, name: "CSS3" },
      { src: logoSwift, name: "Swift" },
      { src: logoSwift, name: "SwiftUI" },
    ],
  },
  {
    titulo: "móvil y nativo",
    items: [
      { src: logoSwift, name: "Swift" },
      { src: logoSwift, name: "SwiftUI" },
      { src: logoSwift, name: "SwiftData" },
      { src: logoXcode, name: "Xcode" },
      { src: logoApple, name: "iOS / watchOS" },
    ],
  },
  {
    titulo: "backend y datos",
    items: [
      { src: logoNode, name: "Node.js" },
      { src: logoSupabase, name: "Supabase" },
      { src: logoMySQL, name: "MySQL" },
      { src: logoSwift, name: "SwiftData" },
    ],
  },
  {
    titulo: "flujo y entrega",
    items: [
      { src: logoGit, name: "Git/GitHub" },
      { src: logoVercel, name: "Vercel" },
      { src: logoNeovim, name: "Neovim" },
      { src: logoClaude, name: "Claude" },
      { src: logoOpenAI, name: "ChatGPT" },
      { src: logoGentleAI, name: "Gentle AI" },
    ],
  },
];

export function Logos() {
  return (
    <section id="stack" className="border-t border-line py-20">
      <Reveal>
        <Eyebrow>stack</Eyebrow>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Con qué trabajo
        </h2>
        <p className="mt-3 max-w-2xl text-body">
          Agrupado por lo que aporto al equipo.
        </p>
      </Reveal>

      <Stagger className="mt-10 grid gap-3.5 lg:grid-cols-2" step={0.1}>
        {grupos.map((g) => (
          <Item key={g.titulo}>
            <div className="h-full rounded-xl border border-line bg-shell p-5">
              <h3 className="font-mono text-[13px] text-green">{g.titulo}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <li
                    key={t.name}
                    className="flex items-center gap-2 rounded-md border border-line bg-panel py-1.5 pr-3 pl-2 font-mono text-[13px] text-paper"
                  >
                    <img
                      src={t.src}
                      alt=""
                      className="h-5 w-5 object-contain"
                    />
                    {t.name}
                  </li>
                ))}
              </ul>
            </div>
          </Item>
        ))}
      </Stagger>
    </section>
  );
}
