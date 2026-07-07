import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Landing } from "@/components/Landing";
import { PresentationModule } from "@/components/Presentation";
import { QuizModule } from "@/components/Quiz";
import { DocsModule } from "@/components/Docs";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Programación 101 — Clase interactiva" },
      { name: "description", content: "Presentación, prueba autocalificable y documentación para una clase introductoria de programación." },
      { property: "og:title", content: "Programación 101 — Clase interactiva" },
      { property: "og:description", content: "Presentación, prueba autocalificable y documentación para una clase introductoria de programación." },
    ],
  }),
  component: Index,
});

function Index() {
  const [tab, setTab] = useState<"inicio" | "presentacion" | "prueba" | "documentacion">("inicio");

  const navigate = (id: string) => {
    setTab(id as any);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const inPresentation = tab === "presentacion";

  useEffect(() => {
    if (inPresentation) {
      document.body.classList.add("presentation-active");
      // Nav bar is hidden during presentation, so slides use the full viewport.
      document.documentElement.style.setProperty("--present-header", "0rem");
    } else {
      document.body.classList.remove("presentation-active");
    }
    return () => document.body.classList.remove("presentation-active");
  }, [inPresentation]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {!inPresentation && (
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border/60">
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <button onClick={() => navigate("inicio")} className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="w-8 h-8 rounded-lg bg-hero-gradient flex items-center justify-center shadow-glow">
              <Sparkles className="w-4 h-4 text-white" />
            </span>
            <span>Programación<span className="text-gradient">.101</span></span>
          </button>
          <div className="flex items-center gap-1 text-sm">
            {([
              ["inicio", "Inicio"],
              ["presentacion", "Presentación"],
              ["prueba", "Prueba"],
              ["documentacion", "Docs"],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                onClick={() => navigate(id)}
                className={`px-3 py-1.5 rounded-full transition hidden sm:inline-block ${tab === id ? "bg-primary text-primary-foreground shadow-glow" : "hover:bg-accent text-muted-foreground hover:text-foreground"}`}
              >
                {label}
              </button>
            ))}
            <ThemeToggle />
          </div>
        </nav>
        <div className={`sm:hidden ${inPresentation ? "hidden" : "flex"} justify-center gap-1 pb-2 px-2 text-xs`}>
          {([
            ["inicio", "Inicio"],
            ["presentacion", "Slides"],
            ["prueba", "Prueba"],
            ["documentacion", "Docs"],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              onClick={() => navigate(id)}
              className={`px-3 py-1 rounded-full transition ${tab === id ? "bg-primary text-primary-foreground" : "bg-card border"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>
      )}

      <main>
        {tab === "inicio" && <Landing onNavigate={navigate} />}
        {tab === "presentacion" && <PresentationModule onBackHome={() => navigate("inicio")} />}
        {tab === "prueba" && <QuizModule />}
        {tab === "documentacion" && <DocsModule />}
      </main>
    </div>
  );
}
