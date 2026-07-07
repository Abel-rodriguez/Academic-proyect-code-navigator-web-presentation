import { Presentation, ClipboardCheck, BookOpen, Code2, Sparkles, Rocket } from "lucide-react";

export function Landing({ onNavigate }: { onNavigate: (id: string) => void }) {
  const cards = [
    { id: "presentacion", title: "Presentación", desc: "Recorre los conceptos clave de la programación web en 20 slides interactivos.", icon: Presentation, accent: "from-violet-500 to-fuchsia-500" },
    { id: "prueba", title: "Prueba", desc: "Evalúa lo aprendido con preguntas de corrección automática.", icon: ClipboardCheck, accent: "from-sky-500 to-cyan-500" },
    { id: "documentacion", title: "Documentación", desc: "Biblioteca de referencia rápida para estudiar por tu cuenta.", icon: BookOpen, accent: "from-emerald-500 to-teal-500" },
  ];
  const tags = ["HTML", "CSS", "JavaScript", "Python", "SQL", "React", "Git", "APIs"];
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden">
      <div className="mesh-bg" />
      <div className="relative max-w-6xl mx-auto text-center z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border bg-card/60 backdrop-blur text-xs uppercase tracking-[0.25em] text-muted-foreground anim-fade-up">
          <Sparkles className="w-3.5 h-3.5 text-primary" /> Clase introductoria
        </div>
        <h1 className="mt-8 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight anim-fade-up" style={{ animationDelay: "0.1s" }}>
          Programación,<br />
          <span className="text-gradient">de cero a la web</span>
        </h1>
        <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto anim-fade-up" style={{ animationDelay: "0.2s" }}>
          Una experiencia educativa con presentación interactiva, prueba autocalificable y documentación, todo en un mismo lugar.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-2 anim-fade-up" style={{ animationDelay: "0.3s" }}>
          {tags.map((t) => (
            <span key={t} className="px-3 py-1 text-xs rounded-full border bg-card/60 backdrop-blur font-mono">{t}</span>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-3 anim-fade-up" style={{ animationDelay: "0.4s" }}>
          <button onClick={() => onNavigate("presentacion")} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-hero-gradient text-white font-medium shadow-glow hover:scale-105 transition-transform">
            <Rocket className="w-4 h-4" /> Empezar la clase
          </button>
          <button onClick={() => onNavigate("documentacion")} className="inline-flex items-center gap-2 px-6 py-3 rounded-full border bg-card/60 backdrop-blur font-medium hover:bg-accent transition">
            <Code2 className="w-4 h-4" /> Ver docs
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-20 stagger">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <button
                key={c.id}
                onClick={() => onNavigate(c.id)}
                className="group relative text-left rounded-3xl border bg-card/70 backdrop-blur p-7 shadow-card hover:shadow-glow hover:-translate-y-2 transition-all focus:outline-none focus:ring-2 focus:ring-ring overflow-hidden"
              >
                <div className={`absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br ${c.accent} opacity-20 group-hover:opacity-40 blur-2xl transition-opacity`} />
                <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${c.accent} text-white flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-lg`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="relative text-xl font-semibold">{c.title}</h3>
                <p className="relative text-sm text-muted-foreground mt-2 leading-relaxed">{c.desc}</p>
                <span className="relative inline-block mt-5 text-sm font-medium text-primary">Ir →</span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}