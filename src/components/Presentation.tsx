import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Home, X, RotateCw } from "lucide-react";

const SLIDES = [
  "Portada","Aplicación web","HTML básico","HTML estructural","CSS básico",
  "Box Model","Responsive","Animaciones","Modales","JavaScript",
  "Eventos JS","DOM & JSON","Python","Base de datos","SQL CRUD",
  "APIs / HTTP","Git","Flujo completo","Frameworks","Deploy","Cierre"
];

export function PresentationModule({ onBackHome }: { onBackHome?: () => void } = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [needsRotate, setNeedsRotate] = useState(false);

  useEffect(() => {
    const check = () => {
      const isMobile = window.matchMedia("(max-width: 900px)").matches;
      const isPortrait = window.matchMedia("(orientation: portrait)").matches;
      setNeedsRotate(isMobile && isPortrait);
    };
    check();
    window.addEventListener("resize", check);
    window.addEventListener("orientationchange", check);
    return () => {
      window.removeEventListener("resize", check);
      window.removeEventListener("orientationchange", check);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onScroll = () => {
      const idx = Math.round(el.scrollTop / el.clientHeight);
      setActive(idx);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (i: number) => {
    containerRef.current?.scrollTo({ top: i * containerRef.current.clientHeight, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {needsRotate && (
        <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center text-center px-8 gap-6">
          <div className="mesh-bg" />
          <div className="relative z-10 flex flex-col items-center gap-6">
            <div className="w-24 h-24 rounded-2xl bg-hero-gradient flex items-center justify-center shadow-glow anim-pulse">
              <RotateCw className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-2xl font-bold">Rota tu dispositivo</h2>
            <p className="text-muted-foreground max-w-xs">
              Para una mejor experiencia, la presentación requiere modo horizontal (landscape).
            </p>
            {onBackHome && (
              <button onClick={onBackHome} className="mt-2 px-4 py-2 rounded-full border bg-card hover:bg-accent text-sm flex items-center gap-2">
                <Home className="w-4 h-4" /> Volver al inicio
              </button>
            )}
          </div>
        </div>
      )}

      {/* top progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-border/40">
        <div className="h-full bg-hero-gradient transition-all" style={{ width: `${((active + 1) / SLIDES.length) * 100}%` }} />
      </div>

      {/* progress indicator */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            className={`w-2 rounded-full transition-all ${active === i ? "h-8 bg-primary shadow-glow" : "h-2 bg-muted-foreground/40 hover:bg-muted-foreground"}`}
          />
        ))}
      </div>

      {/* slide counter + prev/next */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-3 py-2 rounded-full border bg-card/80 backdrop-blur shadow-card">
        <button onClick={() => goTo(Math.max(0, active - 1))} disabled={active === 0} className="w-8 h-8 rounded-full hover:bg-accent disabled:opacity-30 flex items-center justify-center">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="slide-number text-xs px-2 min-w-[90px] text-center">
          <span className="text-primary font-semibold">{String(active + 1).padStart(2, "0")}</span>
          <span className="text-muted-foreground"> / {SLIDES.length}</span>
          <span className="block text-[10px] text-muted-foreground truncate">{SLIDES[active]}</span>
        </span>
        <button onClick={() => goTo(Math.min(SLIDES.length - 1, active + 1))} disabled={active === SLIDES.length - 1} className="w-8 h-8 rounded-full hover:bg-accent disabled:opacity-30 flex items-center justify-center">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div ref={containerRef} className="snap-container">
        <Slide1 onNext={() => goTo(1)} />
        <Slide2 />
        <Slide3 />
        <Slide4 />
        <Slide5 />
        <Slide6 />
        <SlideResponsive />
        <Slide7 />
        <Slide8 />
        <Slide9 />
        <Slide10 />
        <SlideDom />
        <Slide11 />
        <SlideDbExample />
        <SlideSqlCrud />
        <SlideApi />
        <SlideGit />
        <Slide13 />
        <Slide14 />
        <SlideDeploy />
        <Slide15 onBackHome={onBackHome} />
      </div>
    </div>
  );
}

function SlideShell({ children, bg = "bg-background", mesh = false }: { children: React.ReactNode; bg?: string; mesh?: boolean }) {
  return (
    <section className={`snap-slide relative flex items-center justify-center px-6 py-12 overflow-hidden ${bg}`}>
      {mesh && <div className="mesh-bg" />}
      <div className="relative z-10 max-w-6xl w-full">{children}</div>
    </section>
  );
}

function SlideTitle({ kicker, title, subtitle }: { kicker?: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-10 anim-fade-up">
      {kicker && (
        <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary mb-3 px-3 py-1 rounded-full border border-primary/30 bg-primary/5">{kicker}</span>
      )}
      <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{title}</h2>
      {subtitle && <p className="mt-3 text-muted-foreground text-lg max-w-3xl">{subtitle}</p>}
    </div>
  );
}

function Slide1({ onNext }: { onNext: () => void }) {
  return (
    <SlideShell mesh bg="bg-soft-gradient">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-primary anim-fade-up">Clase introductoria</p>
        <h1 className="mt-6 text-5xl md:text-7xl font-bold tracking-tight anim-fade-up" style={{ animationDelay: "0.15s" }}>
          Bienvenido al mundo de la<br />
          <span className="text-gradient">programación</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto anim-fade-up" style={{ animationDelay: "0.3s" }}>
          Descubre cómo se construye una aplicación web moderna paso a paso.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2 anim-fade-up" style={{ animationDelay: "0.4s" }}>
          {["HTML","CSS","JS","Python","SQL","Git","APIs","Deploy"].map(t => (
            <span key={t} className="px-3 py-1 text-xs rounded-full border bg-card/70 backdrop-blur font-mono">{t}</span>
          ))}
        </div>
        <button
          onClick={onNext}
          className="mt-12 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-hero-gradient text-white shadow-glow hover:scale-105 transition-transform anim-fade-up"
          style={{ animationDelay: "0.5s" }}
        >
          Comenzar <ChevronDown className="w-4 h-4 animate-bounce" />
        </button>
      </div>
    </SlideShell>
  );
}

function Slide2() {
  const [open, setOpen] = useState<number | null>(null);
  const cards = [
    { t: "Frontend", d: "Lo que el usuario ve y con lo que interactúa. HTML, CSS y JavaScript.", c: "bg-blue-500/10 text-blue-600" },
    { t: "Backend", d: "El motor lógico que procesa peticiones y reglas de negocio. Python, Node, etc.", c: "bg-emerald-500/10 text-emerald-600" },
    { t: "Base de datos", d: "Donde se guardan los datos de forma persistente. SQL es el lenguaje estándar.", c: "bg-amber-500/10 text-amber-600" },
  ];
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 2" title="¿Qué es una aplicación web?" subtitle="Tres piezas que trabajan juntas." />
      <div className="grid md:grid-cols-3 gap-5 stagger">
        {cards.map((c, i) => (
          <button
            key={i}
            onClick={() => setOpen(open === i ? null : i)}
            className={`text-left p-6 rounded-2xl border bg-card shadow-sm hover:shadow-md transition-all ${open === i ? "ring-2 ring-primary" : ""}`}
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${c.c}`}>{i + 1}</div>
            <h3 className="mt-4 text-xl font-semibold">{c.t}</h3>
            <p className={`text-sm text-muted-foreground transition-all overflow-hidden ${open === i ? "mt-3 max-h-32" : "max-h-0"}`}>{c.d}</p>
            <span className="text-xs text-primary mt-3 inline-block">{open === i ? "Ocultar" : "Ver definición"}</span>
          </button>
        ))}
      </div>
    </SlideShell>
  );
}

function Slide3() {
  const [typed, setTyped] = useState("");
  const full = `<h1>Hola Mundo</h1>\n<p>Mi primera página web</p>`;
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      setTyped(full.slice(0, i++));
      if (i > full.length) clearInterval(id);
    }, 35);
    return () => clearInterval(id);
  }, []);
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 3" title="HTML básico" subtitle="El lenguaje que define la estructura del contenido." />
      <div className="grid md:grid-cols-2 gap-6">
        <pre className="code-block whitespace-pre-wrap anim-slide-left">{typed}<span className="animate-pulse">▌</span></pre>
        <div className="rounded-2xl border bg-card p-6 anim-slide-right">
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Vista previa</p>
          <h1 className="text-3xl font-bold">Hola Mundo</h1>
          <p className="mt-2 text-muted-foreground">Mi primera página web</p>
        </div>
      </div>
    </SlideShell>
  );
}

function Slide4() {
  const [tag, setTag] = useState<string | null>(null);
  const explanations: Record<string, string> = {
    "<!DOCTYPE html>": "Declara el tipo de documento HTML5.",
    "<html>": "Elemento raíz de la página.",
    "<head>": "Metadatos: título, estilos, scripts.",
    "<title>": "Texto visible en la pestaña del navegador.",
    "<body>": "Contenido visible de la página.",
    "<h1>": "Encabezado principal del documento.",
  };
  const tags = Object.keys(explanations);
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 4" title="Estructura HTML" subtitle="Pasa el mouse sobre una etiqueta y haz clic para saber más." />
      <div className="grid md:grid-cols-3 gap-6">
        <pre className="code-block md:col-span-2 anim-slide-left text-sm">
{tags.map((t) => (
  <span
    key={t}
    onMouseEnter={() => setTag(t)}
    onClick={() => setTag(t)}
    className={`block cursor-pointer rounded px-1 transition ${tag === t ? "bg-primary/30 text-white" : "hover:bg-white/10"}`}
  >
    {t}
  </span>
))}
        </pre>
        <div className="rounded-2xl border bg-card p-6 anim-slide-right">
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Explicación</p>
          <p className="font-mono text-primary">{tag ?? "Selecciona una etiqueta"}</p>
          <p className="text-sm mt-2 text-muted-foreground">{tag ? explanations[tag] : "Verás aquí la función de cada etiqueta."}</p>
        </div>
      </div>
    </SlideShell>
  );
}

function Slide5() {
  const [color, setColor] = useState("#4f46e5");
  const [size, setSize] = useState(28);
  const [align, setAlign] = useState<"left" | "center" | "right">("center");
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 5" title="CSS básico" subtitle="CSS controla cómo se ve cada elemento." />
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border bg-card p-6 anim-slide-left">
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Antes</p>
          <p>Texto sin estilo</p>
          <p className="text-xs uppercase tracking-wider text-muted-foreground mt-6 mb-3">Después</p>
          <p style={{ color, fontSize: size, textAlign: align, fontWeight: 600 }}>Texto estilizado</p>
        </div>
        <div className="rounded-2xl border bg-card p-6 anim-slide-right space-y-4">
          <label className="block text-sm">Color
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="ml-3 align-middle" />
          </label>
          <label className="block text-sm">Tamaño: {size}px
            <input type="range" min={12} max={72} value={size} onChange={(e) => setSize(+e.target.value)} className="w-full mt-1" />
          </label>
          <div className="flex gap-2">
            {(["left", "center", "right"] as const).map((a) => (
              <button key={a} onClick={() => setAlign(a)} className={`px-3 py-1 rounded border text-sm ${align === a ? "bg-primary text-primary-foreground" : "hover:bg-accent"}`}>{a}</button>
            ))}
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

function Slide6() {
  const [margin, setMargin] = useState(20);
  const [border, setBorder] = useState(6);
  const [padding, setPadding] = useState(20);
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 6" title="CSS Box Model" subtitle="Cada elemento es una caja con margin, border, padding y content." />
      <div className="grid md:grid-cols-2 gap-6 items-center">
        <div className="rounded-2xl border bg-card p-8 flex items-center justify-center anim-slide-left">
          <div style={{ padding: margin, background: "oklch(0.85 0.15 80)" }} className="rounded">
            <div style={{ padding: border, background: "oklch(0.75 0.18 30)" }} className="rounded">
              <div style={{ padding, background: "oklch(0.85 0.1 150)" }} className="rounded">
                <div className="bg-primary text-primary-foreground px-6 py-3 rounded font-semibold">Content</div>
              </div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-6 anim-slide-right space-y-5">
          {[
            ["Margin", margin, setMargin],
            ["Border", border, setBorder],
            ["Padding", padding, setPadding],
          ].map(([label, val, set]: any) => (
            <label key={label} className="block text-sm">{label}: {val}px
              <input type="range" min={0} max={50} value={val} onChange={(e) => set(+e.target.value)} className="w-full mt-1" />
            </label>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

function Slide7() {
  const [anim, setAnim] = useState("anim-fade-up");
  const animations = [
    { id: "anim-fade-up",   label: "fade-in",  css: "@keyframes fadeUp {\n  from { opacity: 0; transform: translateY(20px); }\n  to   { opacity: 1; transform: translateY(0); }\n}" },
    { id: "anim-slide-left",label: "slide-in", css: "@keyframes slideLeft {\n  from { opacity: 0; transform: translateX(-40px); }\n  to   { opacity: 1; transform: translateX(0); }\n}" },
    { id: "anim-zoom",      label: "zoom-in",  css: "@keyframes zoom {\n  from { opacity: 0; transform: scale(0.7); }\n  to   { opacity: 1; transform: scale(1); }\n}" },
    { id: "anim-bounce-in", label: "bounce",   css: "@keyframes bounceIn {\n  0%   { transform: scale(0.3); opacity: 0; }\n  60%  { transform: scale(1.1); opacity: 1; }\n  100% { transform: scale(1); }\n}" },
    { id: "anim-rotate-in", label: "rotate",   css: "@keyframes rotateIn {\n  from { transform: rotate(-180deg) scale(0.5); opacity: 0; }\n  to   { transform: rotate(0) scale(1); opacity: 1; }\n}" },
    { id: "anim-pulse",     label: "pulse",    css: "@keyframes pulse {\n  0%,100% { transform: scale(1); }\n  50%     { transform: scale(1.08); }\n}" },
  ];
  const current = animations.find(a => a.id === anim) ?? animations[0];
  const [key, setKey] = useState(0);
  const trigger = (id: string) => { setAnim(id); setKey(k => k + 1); };
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 7" title="CSS animaciones" subtitle="Elige una animación y observa cómo se transforma el elemento." />
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border bg-card p-8 flex flex-col items-center justify-center anim-slide-left min-h-[280px] relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_center,currentColor_1px,transparent_1px)] [background-size:18px_18px]" />
          <div key={key} className={`relative w-36 h-36 rounded-3xl bg-hero-gradient text-white flex items-center justify-center font-bold text-lg shadow-glow ${anim}`}>
            {current.label}
          </div>
          <div className="mt-5 flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">animation:</span>
            <span className="font-mono text-primary px-2 py-0.5 rounded bg-primary/10">{current.label}</span>
            <button onClick={() => trigger(anim)} className="ml-2 text-xs px-2 py-1 rounded-md border hover:bg-accent">↻ Reproducir</button>
          </div>
        </div>
        <div className="flex flex-col gap-4 anim-slide-right">
          <div className="grid grid-cols-3 gap-2">
            {animations.map((a) => (
              <button
                key={a.id}
                onClick={() => trigger(a.id)}
                className={`px-3 py-2 rounded-xl border text-sm font-medium transition ${anim === a.id ? "bg-primary text-primary-foreground shadow-glow" : "bg-card hover:bg-accent"}`}
              >
                {a.label}
              </button>
            ))}
          </div>
          <pre className="code-block text-xs flex-1">{current.css}</pre>
        </div>
      </div>
    </SlideShell>
  );
}

function Slide8() {
  const [openAnim, setOpenAnim] = useState<string | null>(null);
  const modals = [
    { id: "anim-fade-up", label: "Fade in" },
    { id: "anim-slide-left", label: "Slide up" },
    { id: "anim-zoom", label: "Zoom in" },
    { id: "anim-bounce-in", label: "Bounce" },
    { id: "anim-flip-in", label: "Flip" },
  ];
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 8" title="Modales con animaciones" subtitle="Cada botón abre un modal con una entrada distinta." />
      <div className="flex flex-wrap gap-3">
        {modals.map((m) => (
          <button key={m.id} onClick={() => setOpenAnim(m.id)} className="px-5 py-3 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition">
            {m.label}
          </button>
        ))}
      </div>
      {openAnim && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-6" onClick={() => setOpenAnim(null)}>
          <div className={`bg-card rounded-2xl p-8 max-w-md w-full shadow-2xl ${openAnim}`} onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-semibold">{modals.find((m) => m.id === openAnim)?.label}</h3>
              <button onClick={() => setOpenAnim(null)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
            </div>
            <p className="mt-3 text-muted-foreground">Este modal usa la animación <span className="font-mono text-primary">{openAnim}</span> al aparecer.</p>
            <button onClick={() => setOpenAnim(null)} className="mt-6 px-4 py-2 rounded-lg bg-primary text-primary-foreground">Cerrar</button>
          </div>
        </div>
      )}
    </SlideShell>
  );
}

function Slide9() {
  const [txt, setTxt] = useState("Texto original");
  const [key, setKey] = useState(0);
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 9" title="JavaScript básico" subtitle="JS agrega comportamiento e interactividad." />
      <div className="grid md:grid-cols-2 gap-6">
        <pre className="code-block anim-slide-left">{`button.addEventListener("click", () => {
  texto.innerText = "¡Cambió!";
});`}</pre>
        <div className="rounded-2xl border bg-card p-6 anim-slide-right text-center">
          <p key={key} className="text-2xl font-semibold anim-fade-up">{txt}</p>
          <button
            onClick={() => { setTxt(txt === "Texto original" ? "¡Cambió con JavaScript!" : "Texto original"); setKey(k => k + 1); }}
            className="mt-6 px-5 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90"
          >
            Hacer clic
          </button>
        </div>
      </div>
    </SlideShell>
  );
}

function Slide10() {
  const [v, setV] = useState("");
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 10" title="JavaScript con eventos" subtitle="Escucha eventos del usuario en tiempo real." />
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border bg-card p-6 anim-slide-left">
          <label className="text-sm text-muted-foreground">Escribe algo:</label>
          <input value={v} onChange={(e) => setV(e.target.value.slice(0, 32))} placeholder="Hola..." maxLength={32} className="w-full mt-2 px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-ring outline-none" />
        </div>
        <div className="rounded-2xl border bg-card p-6 anim-slide-right flex items-center justify-center min-h-[140px]">
          <p key={v} className="text-2xl font-semibold anim-fade-up">{v || "Tu texto aparece aquí"}</p>
        </div>
      </div>
    </SlideShell>
  );
}

function Slide11() {
  const [age, setAge] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const evaluate = () => {
    const n = Number(age);
    if (!n) return setResult(null);
    setResult(n >= 18 ? "Mayor de edad ✓" : "Menor de edad");
  };
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 11" title="Python" subtitle="Un lenguaje versátil, popular para backend y análisis de datos." />
      <div className="grid md:grid-cols-2 gap-6">
        <pre className="code-block anim-slide-left">{`edad = int(input("Edad: "))
if edad >= 18:
    print("Mayor de edad")
else:
    print("Menor de edad")`}</pre>
        <div className="rounded-2xl border bg-card p-6 anim-slide-right">
          <label className="text-sm text-muted-foreground">Ingresa tu edad:</label>
          <input value={age} onChange={(e) => setAge(e.target.value)} type="number" className="w-full mt-2 px-4 py-2 rounded-lg border bg-background outline-none focus:ring-2 focus:ring-ring" />
          <button onClick={evaluate} className="mt-4 px-5 py-2 rounded-lg bg-primary text-primary-foreground">Evaluar</button>
          {result && (
            <div key={result} className={`mt-5 p-4 rounded-lg font-semibold text-center anim-bounce-in ${result.startsWith("Mayor") ? "bg-emerald-500/15 text-emerald-700" : "bg-amber-500/15 text-amber-700"}`}>
              {result}
            </div>
          )}
        </div>
      </div>
    </SlideShell>
  );
}

function SlideDbExample() {
  const usuarios = [
    { id: 1, nombre: "Ana", email: "ana@mail.com" },
    { id: 2, nombre: "Luis", email: "luis@mail.com" },
    { id: 3, nombre: "Marta", email: "marta@mail.com" },
  ];
  const pedidos = [
    { id: 101, usuario_id: 1, producto: "Libro", total: 25 },
    { id: 102, usuario_id: 2, producto: "Auriculares", total: 80 },
    { id: 103, usuario_id: 1, producto: "Café", total: 12 },
  ];
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 14" title="Base de datos: ejemplo básico" subtitle="Una base de datos organiza información en tablas relacionadas entre sí." />
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border bg-card overflow-hidden anim-slide-left">
          <div className="px-4 py-2 bg-secondary flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="font-mono text-sm">usuarios</span>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-left">
              <tr><th className="p-2">id</th><th className="p-2">nombre</th><th className="p-2">email</th></tr>
            </thead>
            <tbody>
              {usuarios.map(u => (
                <tr key={u.id} className="border-t"><td className="p-2 font-mono text-primary">{u.id}</td><td className="p-2">{u.nombre}</td><td className="p-2 text-muted-foreground">{u.email}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rounded-2xl border bg-card overflow-hidden anim-slide-right">
          <div className="px-4 py-2 bg-secondary flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="font-mono text-sm">pedidos</span>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-left">
              <tr><th className="p-2">id</th><th className="p-2">usuario_id</th><th className="p-2">producto</th><th className="p-2">total</th></tr>
            </thead>
            <tbody>
              {pedidos.map(p => (
                <tr key={p.id} className="border-t"><td className="p-2 font-mono text-primary">{p.id}</td><td className="p-2 font-mono text-blue-500">{p.usuario_id}</td><td className="p-2">{p.producto}</td><td className="p-2">${p.total}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-5 text-sm text-muted-foreground text-center">
        La columna <span className="font-mono text-blue-500">usuario_id</span> en <span className="font-mono">pedidos</span> es una <strong>clave foránea</strong> que apunta a <span className="font-mono text-primary">usuarios.id</span>.
      </p>
    </SlideShell>
  );
}

function SlideSqlCrud() {
  type Action = "read" | "create" | "update" | "delete";
  const [action, setAction] = useState<Action>("read");
  const [rows, setRows] = useState([
    { id: 1, nombre: "Ana", rol: "Frontend" },
    { id: 2, nombre: "Luis", rol: "Backend" },
    { id: 3, nombre: "Marta", rol: "Datos" },
  ]);

  const queries: Record<Action, { label: string; color: string; sql: string; desc: string }> = {
    read:   { label: "READ",   color: "bg-emerald-500/15 text-emerald-600", sql: "SELECT id, nombre, rol\nFROM usuarios;", desc: "Lee y consulta registros existentes." },
    create: { label: "CREATE", color: "bg-sky-500/15 text-sky-600",         sql: "INSERT INTO usuarios (nombre, rol)\nVALUES ('Carlos', 'Fullstack');", desc: "Inserta un nuevo registro en la tabla." },
    update: { label: "UPDATE", color: "bg-amber-500/15 text-amber-600",     sql: "UPDATE usuarios\nSET rol = 'DevOps'\nWHERE id = 2;", desc: "Modifica registros existentes." },
    delete: { label: "DELETE", color: "bg-red-500/15 text-red-600",         sql: "DELETE FROM usuarios\nWHERE id = 3;", desc: "Elimina registros de la tabla." },
  };

  const run = () => {
    if (action === "create") {
      const nextId = Math.max(0, ...rows.map(r => r.id)) + 1;
      if (!rows.find(r => r.nombre === "Carlos"))
        setRows([...rows, { id: nextId, nombre: "Carlos", rol: "Fullstack" }]);
    } else if (action === "update") {
      setRows(rows.map(r => r.id === 2 ? { ...r, rol: "DevOps" } : r));
    } else if (action === "delete") {
      setRows(rows.filter(r => r.id !== 3));
    } else {
      setRows([
        { id: 1, nombre: "Ana", rol: "Frontend" },
        { id: 2, nombre: "Luis", rol: "Backend" },
        { id: 3, nombre: "Marta", rol: "Datos" },
      ]);
    }
  };

  const q = queries[action];

  return (
    <SlideShell>
      <SlideTitle kicker="Slide 15" title="SQL: las 4 operaciones básicas (CRUD)" subtitle="Crear, leer, actualizar y eliminar son la base de toda interacción con datos." />
      <div className="grid md:grid-cols-2 gap-6">
        <div className="anim-slide-left space-y-4">
          <div className="grid grid-cols-4 gap-2">
            {(Object.keys(queries) as Action[]).map(a => (
              <button
                key={a}
                onClick={() => setAction(a)}
                className={`px-2 py-2 rounded-xl border text-xs font-mono transition ${action === a ? "bg-primary text-primary-foreground shadow-glow" : "bg-card hover:bg-accent"}`}
              >
                {queries[a].label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 rounded text-xs font-mono ${q.color}`}>{q.label}</span>
            <span className="text-sm text-muted-foreground">{q.desc}</span>
          </div>
          <pre className="code-block text-sm whitespace-pre-wrap">{q.sql}</pre>
          <button onClick={run} className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90">
            ▶ Ejecutar consulta
          </button>
        </div>
        <div className="rounded-2xl border bg-card overflow-hidden anim-slide-right">
          <div className="px-4 py-2 bg-secondary font-mono text-sm">tabla: usuarios</div>
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-left">
              <tr><th className="p-3">id</th><th className="p-3">nombre</th><th className="p-3">rol</th></tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.id} className="border-t anim-fade-up">
                  <td className="p-3 font-mono text-primary">{r.id}</td>
                  <td className="p-3">{r.nombre}</td>
                  <td className="p-3">{r.rol}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={3} className="p-6 text-center text-muted-foreground text-sm">Sin registros</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </SlideShell>
  );
}

function Slide13() {
  const steps = [
    { l: "Usuario", c: "bg-slate-500" },
    { l: "HTML", c: "bg-orange-500" },
    { l: "CSS", c: "bg-blue-500" },
    { l: "JavaScript", c: "bg-yellow-500" },
    { l: "Python", c: "bg-emerald-500" },
    { l: "SQL", c: "bg-purple-500" },
  ];
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 13" title="Flujo completo" subtitle="Cómo se conectan las piezas en una aplicación real." />
      <div className="flex flex-wrap items-center justify-center gap-3 stagger">
        {steps.map((s, i) => (
          <div key={s.l} className="flex items-center gap-3">
            <div className={`px-5 py-4 rounded-2xl text-white font-semibold shadow-md ${s.c}`}>{s.l}</div>
            {i < steps.length - 1 && <span className="text-2xl text-muted-foreground">→</span>}
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

function Slide14() {
  const frameworks = [
    { n: "React", tag: "Frontend · JS", c: "from-sky-500 to-cyan-500", d: "Biblioteca de JavaScript para construir interfaces componibles." },
    { n: "Tailwind CSS", tag: "Frontend · CSS", c: "from-teal-500 to-cyan-500", d: "Framework de utilidades CSS para estilizar directo en el HTML." },
    { n: "Bootstrap", tag: "Frontend · CSS", c: "from-violet-500 to-purple-500", d: "Componentes y grilla responsiva listos para usar." },
    { n: "Django", tag: "Backend · Python", c: "from-emerald-500 to-green-600", d: "Framework de Python para apps con baterías incluidas." },
    { n: "Flask", tag: "Backend · Python", c: "from-slate-500 to-gray-600", d: "Microframework de Python, minimalista y muy flexible." },
    { n: "FastAPI", tag: "Backend · Python", c: "from-emerald-400 to-teal-500", d: "Framework moderno y rápido para APIs con tipado y docs automáticos." },
  ];
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 14" title="Frameworks" subtitle="Herramientas que aceleran el desarrollo, tanto en frontend como en backend." />
      <div className="grid md:grid-cols-3 gap-5 stagger">
        {frameworks.map(f => (
          <div key={f.n} className="group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
            <div className={`absolute -top-10 -right-10 w-28 h-28 rounded-full bg-gradient-to-br ${f.c} opacity-20 group-hover:opacity-40 blur-2xl transition-opacity`} />
            <span className="relative inline-block text-[10px] uppercase tracking-widest text-muted-foreground border rounded-full px-2 py-0.5">{f.tag}</span>
            <h3 className="relative mt-3 text-xl font-semibold">{f.n}</h3>
            <p className="relative text-sm text-muted-foreground mt-2 opacity-80 group-hover:opacity-100 transition">{f.d}</p>
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

function Slide15({ onBackHome }: { onBackHome?: () => void }) {
  return (
    <SlideShell bg="bg-gradient-to-br from-primary/10 via-background to-secondary">
      <div className="text-center stagger">
        <p className="text-sm uppercase tracking-[0.4em] text-primary">Cierre</p>
        <h2 className="mt-4 text-4xl md:text-6xl font-bold">Ya tienes el mapa</h2>
        <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">HTML, CSS, JS, Python y SQL conviven en cada app que usas todos los días.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {["HTML","CSS","JS","Python","SQL","Frameworks"].map(t => (
            <span key={t} className="px-4 py-2 rounded-full border bg-card font-medium">{t}</span>
          ))}
        </div>
        <p className="mt-10 text-xl italic text-foreground/80">"El mejor momento para empezar a programar fue ayer. El segundo mejor es hoy."</p>
        {onBackHome && (
          <button
            onClick={onBackHome}
            className="mt-10 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-hero-gradient text-white shadow-glow hover:scale-105 transition-transform"
          >
            <Home className="w-4 h-4" /> Volver al inicio
          </button>
        )}
      </div>
    </SlideShell>
  );
}

function SlideResponsive() {
  const [w, setW] = useState(420);
  const device = w < 480 ? "Móvil" : w < 900 ? "Tablet" : "Escritorio";
  const cols = w < 480 ? 1 : w < 900 ? 2 : 3;
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 7" title="Diseño responsive" subtitle="Una sola página, todos los tamaños. Mueve el slider y observa cómo cambia el layout." />
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground w-24">Ancho: {w}px</span>
          <input type="range" min={320} max={1200} value={w} onChange={(e) => setW(+e.target.value)} className="flex-1" />
          <span className="text-sm font-mono px-3 py-1 rounded-full border bg-card">{device}</span>
        </div>
        <div className="rounded-2xl border bg-card p-4 mx-auto transition-all" style={{ maxWidth: w }}>
          <div className="h-10 rounded bg-muted mb-3" />
          <div className={`grid gap-3`} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-video rounded-lg bg-gradient-to-br from-primary/40 to-primary/10 border" />
            ))}
          </div>
        </div>
        <pre className="code-block text-xs anim-slide-left">{`@media (max-width: 768px) {
  .grid { grid-template-columns: 1fr; }
}`}</pre>
      </div>
    </SlideShell>
  );
}

function SlideDom() {
  const [items, setItems] = useState(["🍎 Manzana", "🍌 Banana"]);
  const [input, setInput] = useState("");
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 12" title="DOM & JSON" subtitle="El DOM es el árbol de elementos. JSON es el formato de intercambio universal." />
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border bg-card p-6 anim-slide-left">
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Manipular el DOM</p>
          <div className="flex gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value.slice(0, 32))} placeholder="Nuevo item" maxLength={32} className="flex-1 px-3 py-2 rounded-lg border bg-background" />
            <button onClick={() => { if (input) { setItems([...items, input]); setInput(""); } }} className="px-4 py-2 rounded-lg bg-primary text-primary-foreground">+</button>
          </div>
          <ul className="mt-4 space-y-2">
            {items.map((it, i) => (
              <li key={i} className="flex justify-between items-center p-2 rounded-lg bg-secondary anim-fade-up">
                <span>{it}</span>
                <button onClick={() => setItems(items.filter((_, j) => j !== i))} className="text-xs text-muted-foreground hover:text-destructive">×</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="anim-slide-right">
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Representación JSON</p>
          <pre className="code-block text-xs">{JSON.stringify({ items }, null, 2)}</pre>
        </div>
      </div>
    </SlideShell>
  );
}

function SlideApi() {
  const [loading, setLoading] = useState(false);
  const [resp, setResp] = useState<any>(null);
  const fetchUser = () => {
    setLoading(true);
    setResp(null);
    setTimeout(() => {
      setResp({ id: 1, nombre: "Ana", email: "ana@example.com", activo: true });
      setLoading(false);
    }, 900);
  };
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 15" title="APIs & HTTP" subtitle="Frontend y backend se comunican mediante peticiones HTTP. La respuesta suele ser JSON." />
      <div className="grid md:grid-cols-2 gap-6">
        <pre className="code-block anim-slide-left text-sm">{`fetch("/api/usuarios/1")
  .then(res => res.json())
  .then(data => console.log(data));`}</pre>
        <div className="rounded-2xl border bg-card p-6 anim-slide-right">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/15 text-emerald-600">GET</span>
            <span className="font-mono text-sm">/api/usuarios/1</span>
          </div>
          <button onClick={fetchUser} disabled={loading} className="px-4 py-2 rounded-lg bg-primary text-primary-foreground disabled:opacity-50">
            {loading ? "Cargando..." : "Enviar petición"}
          </button>
          {resp && (
            <div className="mt-4 anim-fade-up">
              <p className="text-xs text-muted-foreground mb-1">Respuesta · <span className="text-emerald-600 font-mono">200 OK</span></p>
              <pre className="code-block text-xs">{JSON.stringify(resp, null, 2)}</pre>
            </div>
          )}
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 stagger">
        {[
          { m: "GET", c: "bg-emerald-500/15 text-emerald-600", d: "Leer datos" },
          { m: "POST", c: "bg-sky-500/15 text-sky-600", d: "Crear" },
          { m: "PUT", c: "bg-amber-500/15 text-amber-600", d: "Actualizar" },
          { m: "DELETE", c: "bg-red-500/15 text-red-600", d: "Eliminar" },
        ].map(v => (
          <div key={v.m} className="rounded-xl border bg-card p-4 text-center">
            <span className={`inline-block px-2 py-0.5 rounded text-xs font-mono ${v.c}`}>{v.m}</span>
            <p className="text-sm mt-2 text-muted-foreground">{v.d}</p>
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

function SlideGit() {
  const [step, setStep] = useState(0);
  const flow = [
    { cmd: "git init", desc: "Inicializa un repositorio en tu proyecto.", state: "Workspace creado" },
    { cmd: "git add .", desc: "Pone los cambios en el área de staging.", state: "Staging listo" },
    { cmd: 'git commit -m "msg"', desc: "Guarda una foto del estado en el historial.", state: "Commit guardado" },
    { cmd: "git push", desc: "Sube los commits al repositorio remoto.", state: "Sincronizado con GitHub" },
  ];
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 16" title="Git & control de versiones" subtitle="Cada cambio queda registrado. Trabajar en equipo sin pisar el código de nadie." />
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2 anim-slide-left">
          {flow.map((f, i) => (
            <button key={i} onClick={() => setStep(i)} className={`w-full text-left p-4 rounded-xl border transition ${step === i ? "bg-primary/10 border-primary glow-ring" : "bg-card hover:bg-accent"}`}>
              <div className="font-mono text-sm text-primary">{f.cmd}</div>
              <p className="text-xs text-muted-foreground mt-1">{f.desc}</p>
            </button>
          ))}
        </div>
        <div className="rounded-2xl border bg-card p-6 anim-slide-right">
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Terminal</p>
          <div className="code-block min-h-[180px]">
            {flow.slice(0, step + 1).map((f, i) => (
              <div key={i} className="anim-fade-up">
                <span className="text-emerald-400">$</span> {f.cmd}
                <div className="text-muted-foreground text-xs ml-3">→ {f.state}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

function SlideDeploy() {
  const [stage, setStage] = useState(0);
  const stages = ["Código local", "Push a GitHub", "Build automático", "App en vivo 🌐"];
  return (
    <SlideShell>
      <SlideTitle kicker="Slide 19" title="Deploy: del editor a Internet" subtitle="Servicios como Vercel, Netlify o Supabase publican tu app con un solo push." />
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-center gap-3 stagger">
          {stages.map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div className={`px-5 py-4 rounded-2xl font-semibold border transition-all ${i <= stage ? "bg-hero-gradient text-white shadow-glow" : "bg-card text-muted-foreground"}`}>
                {s}
              </div>
              {i < stages.length - 1 && <span className="text-2xl text-muted-foreground">→</span>}
            </div>
          ))}
        </div>
        <div className="flex justify-center">
          <button onClick={() => setStage((s) => (s + 1) % stages.length)} className="px-5 py-2 rounded-full border bg-card hover:bg-accent">
            Avanzar etapa
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { n: "Vercel", d: "Optimizado para frameworks frontend modernos." },
            { n: "Netlify", d: "Hosting + serverless functions con CI/CD." },
            { n: "Supabase", d: "Backend como servicio: base de datos, auth y storage." },
          ].map(p => (
            <div key={p.n} className="rounded-2xl border bg-card p-5 hover:shadow-glow transition-shadow">
              <h4 className="font-semibold">{p.n}</h4>
              <p className="text-sm text-muted-foreground mt-1">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}