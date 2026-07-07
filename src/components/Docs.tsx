import { useState } from "react";
import { Copy, Check, ChevronDown, ExternalLink, BookOpen, Youtube, Globe } from "lucide-react";

type Link = { label: string; url: string; kind: "course" | "docs" };

const TOPICS: {
  t: string;
  def: string;
  code: string;
  expl: string;
  tip: string;
  links: Link[];
}[] = [
  {
    t: "HTML",
    def: "Lenguaje de marcado que define la estructura del contenido en la web.",
    code: `<h1>Título</h1>\n<p>Un párrafo de ejemplo.</p>`,
    expl: "Cada etiqueta describe el significado del contenido que envuelve.",
    tip: "Practica creando una página simple y vé añadiendo etiquetas paso a paso.",
    links: [
      { label: "Curso HTML, CSS y básicos (YouTube)", url: "https://www.youtube.com/watch?v=KpgVF0mXOUs&list=PLq82xlgDfOq-xaknyb0XpU2_JMKJyZTqX", kind: "course" },
      { label: "Documentación oficial HTML (MDN)", url: "https://developer.mozilla.org/es/docs/Web/HTML", kind: "docs" },
    ],
  },
  {
    t: "CSS",
    def: "Lenguaje de estilos que controla la apariencia visual de los elementos.",
    code: `h1 {\n  color: #4f46e5;\n  font-size: 2rem;\n}`,
    expl: "Selectores apuntan a elementos y aplican propiedades como color o tamaño.",
    tip: "Usa DevTools del navegador para experimentar con estilos en vivo.",
    links: [
      { label: "Curso HTML, CSS y básicos (YouTube)", url: "https://www.youtube.com/watch?v=KpgVF0mXOUs&list=PLq82xlgDfOq-xaknyb0XpU2_JMKJyZTqX", kind: "course" },
      { label: "Documentación oficial CSS (MDN)", url: "https://developer.mozilla.org/es/docs/Web/CSS", kind: "docs" },
    ],
  },
  {
    t: "JavaScript",
    def: "Lenguaje de programación que añade interactividad y lógica en el navegador.",
    code: `document.querySelector("button")\n  .addEventListener("click", () => {\n    alert("¡Hola!");\n  });`,
    expl: "Permite reaccionar a eventos del usuario y modificar la página dinámicamente.",
    tip: "Aprende primero variables, funciones y eventos antes de saltar a frameworks.",
    links: [
      { label: "Curso de JavaScript (YouTube)", url: "https://www.youtube.com/watch?v=2SetvwBV-SU&list=PLvq-jIkSeTUZ6QgYYO3MwG9EMqC-KoLXA", kind: "course" },
      { label: "Documentación oficial JS (MDN)", url: "https://developer.mozilla.org/es/docs/Web/JavaScript", kind: "docs" },
    ],
  },
  {
    t: "Python",
    def: "Lenguaje versátil, popular para backend, scripting y análisis de datos.",
    code: `def saludar(nombre):\n    return f"Hola {nombre}"\n\nprint(saludar("Mundo"))`,
    expl: "Sintaxis legible y enorme ecosistema de librerías.",
    tip: "Resuelve katas en plataformas como Codewars para afianzar la sintaxis.",
    links: [
      { label: "Curso de Python (YouTube)", url: "https://www.youtube.com/watch?v=Kp4Mvapo5kc&list=PLNdFk2_brsRdgQXLIlKBXQDeRf3qvXVU_", kind: "course" },
      { label: "Documentación oficial Python", url: "https://docs.python.org/3", kind: "docs" },
    ],
  },
  {
    t: "PHP",
    def: "Lenguaje de backend muy difundido, presente en gran parte de la web.",
    code: `<?php\n$nombre = "Mundo";\necho "Hola $nombre";`,
    expl: "Se ejecuta en el servidor y genera HTML que llega al navegador.",
    tip: "Empieza con un servidor local (XAMPP o Laragon) para ver resultados rápido.",
    links: [
      { label: "Curso de PHP (YouTube)", url: "https://www.youtube.com/watch?v=djs_FTTGkDI&list=PLvq-jIkSeTUb2n_YcwsG47RFv69A63hME", kind: "course" },
    ],
  },
  {
    t: "C++",
    def: "Lenguaje compilado, de alto rendimiento, usado en sistemas, juegos y embebidos.",
    code: `#include <iostream>\nint main() {\n  std::cout << "Hola mundo";\n  return 0;\n}`,
    expl: "Permite trabajar muy cerca del hardware con tipado fuerte y manejo de memoria.",
    tip: "Practica primero con pequeños algoritmos antes de meterte con punteros.",
    links: [
      { label: "Curso de C++ (YouTube)", url: "https://www.youtube.com/watch?v=dJzLmjSJc2c&list=PLWtYZ2ejMVJlUu1rEHLC0i_oibctkl0Vh&index=1", kind: "course" },
    ],
  },
  {
    t: "SQL",
    def: "Lenguaje para consultar y manipular bases de datos relacionales.",
    code: `SELECT nombre, email\nFROM usuarios\nWHERE activo = TRUE;`,
    expl: "Las consultas declaran qué datos quieres, no cómo obtenerlos.",
    tip: "Crea una base local con SQLite y practica SELECT, INSERT, UPDATE y JOIN.",
    links: [
      { label: "Curso de SQL — opción 1", url: "https://www.youtube.com/watch?v=UAuZvxPTi58", kind: "course" },
      { label: "Curso de SQL — opción 2", url: "https://www.youtube.com/watch?v=OuJerKzV5T0", kind: "course" },
      { label: "Curso de SQL — opción 3", url: "https://www.youtube.com/watch?v=DFg1V-rO6Pg", kind: "course" },
      { label: "Documentación MySQL", url: "https://dev.mysql.com/doc", kind: "docs" },
      { label: "Documentación PostgreSQL", url: "https://www.postgresql.org/docs", kind: "docs" },
      { label: "Documentación MongoDB", url: "https://www.mongodb.com/es/docs/", kind: "docs" },
    ],
  },
  {
    t: "Frameworks",
    def: "Conjuntos de herramientas que aceleran el desarrollo (React, Tailwind, Bootstrap, Django, Flask, FastAPI).",
    code: `// React\nfunction Hola() {\n  return <h1>Hola mundo</h1>;\n}`,
    expl: "Aportan estructura, convenciones y soluciones a problemas comunes.",
    tip: "Aprende bien los fundamentos del lenguaje antes que el framework.",
    links: [],
  },
];

const CHANNELS = [
  { name: "@jonmircha", desc: "Tutoriales de frontend, JS y desarrollo web.", url: "https://www.youtube.com/@jonmircha" },
  { name: "@mouredev", desc: "Programación, carreras y comunidad de devs.", url: "https://www.youtube.com/@mouredev/videos" },
  { name: "@soydalto", desc: "Backend, bases de datos y proyectos prácticos.", url: "https://www.youtube.com/@soydalto" },
];

const SERVICES = [
  { name: "Vercel", desc: "Hosting optimizado para frameworks frontend modernos.", url: "https://vercel.com" },
  { name: "Netlify", desc: "Hosting + serverless functions con CI/CD integrado.", url: "https://app.netlify.com" },
  { name: "Supabase", desc: "Backend como servicio: base de datos, auth y storage.", url: "https://supabase.com" },
];

export function DocsModule() {
  const [open, setOpen] = useState<number | null>(0);
  const [copied, setCopied] = useState<number | null>(null);

  const copy = async (idx: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(idx);
      setTimeout(() => setCopied(null), 1500);
    } catch {/* ignore */}
  };

  return (
    <div className="max-w-3xl mx-auto py-16 px-6">
      <div className="text-center mb-10 anim-fade-up">
        <h2 className="text-3xl md:text-4xl font-bold">Documentación</h2>
        <p className="mt-2 text-muted-foreground">Referencia rápida, cursos y enlaces oficiales para estudiar por tu cuenta.</p>
      </div>

      <div className="space-y-3 stagger">
        {TOPICS.map((topic, i) => {
          const isOpen = open === i;
          return (
            <div key={topic.t} className="rounded-2xl border bg-card overflow-hidden shadow-sm">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-accent transition"
              >
                <div>
                  <h3 className="text-lg font-semibold">{topic.t}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{topic.def}</p>
                </div>
                <ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 anim-fade-up">
                  <div className="relative">
                    <pre className="code-block">{topic.code}</pre>
                    <button
                      onClick={() => copy(i, topic.code)}
                      className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/10 text-white text-xs hover:bg-white/20"
                    >
                      {copied === i ? <><Check className="w-3 h-3" /> Copiado</> : <><Copy className="w-3 h-3" /> Copiar</>}
                    </button>
                  </div>
                  <p className="mt-4 text-sm"><span className="font-semibold">Explicación: </span><span className="text-muted-foreground">{topic.expl}</span></p>
                  <p className="mt-2 text-sm"><span className="font-semibold">💡 Consejo: </span><span className="text-muted-foreground">{topic.tip}</span></p>

                  {topic.links.length > 0 && (
                    <div className="mt-5">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Recursos para aprender</p>
                      <ul className="space-y-2">
                        {topic.links.map((l) => (
                          <li key={l.url}>
                            <a
                              href={l.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex items-center gap-2 p-2 rounded-lg border bg-background hover:bg-accent transition text-sm"
                            >
                              {l.kind === "course" ? (
                                <Youtube className="w-4 h-4 text-rose-500 shrink-0" />
                              ) : (
                                <BookOpen className="w-4 h-4 text-primary shrink-0" />
                              )}
                              <span className="flex-1 truncate">{l.label}</span>
                              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Canales recomendados */}
      <section className="mt-14">
        <div className="flex items-center gap-2 mb-4">
          <Youtube className="w-5 h-5 text-rose-500" />
          <h3 className="text-xl font-semibold">Canales recomendados</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4">Creadores hispanohablantes con contenido útil para todo nivel.</p>
        <div className="grid sm:grid-cols-3 gap-3">
          {CHANNELS.map((c) => (
            <a
              key={c.url}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border bg-card p-5 hover:shadow-md hover:-translate-y-0.5 transition"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">{c.name}</h4>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition" />
              </div>
              <p className="text-sm text-muted-foreground mt-2">{c.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Servicios para publicar */}
      <section className="mt-12">
        <div className="flex items-center gap-2 mb-4">
          <Globe className="w-5 h-5 text-primary" />
          <h3 className="text-xl font-semibold">Servicios para publicar tu app</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4">Plataformas para llevar tu proyecto de local a internet.</p>
        <div className="grid sm:grid-cols-3 gap-3">
          {SERVICES.map((s) => (
            <a
              key={s.url}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border bg-card p-5 hover:shadow-glow hover:-translate-y-0.5 transition"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">{s.name}</h4>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition" />
              </div>
              <p className="text-sm text-muted-foreground mt-2">{s.desc}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
