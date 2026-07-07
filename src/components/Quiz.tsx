import { useState } from "react";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";

type Q =
  | { type: "single"; q: string; options: string[]; answer: number; explain: string }
  | { type: "tf"; q: string; answer: boolean; explain: string }
  | { type: "multi"; q: string; options: string[]; answer: number[]; explain: string }
  | { type: "fill"; q: string; answer: string; explain: string };

const QUESTIONS: Q[] = [
  {
    type: "single",
    q: "¿Qué lenguaje se usa para definir la estructura de una página web?",
    options: ["CSS", "HTML", "JavaScript", "SQL"],
    answer: 1,
    explain: "HTML (HyperText Markup Language) define la estructura y el contenido de la página.",
  },
  {
    type: "tf",
    q: "CSS sirve para controlar la apariencia visual (colores, tamaños, espacios) de los elementos.",
    answer: true,
    explain: "Correcto: CSS aplica estilos a los elementos definidos en HTML.",
  },
  {
    type: "single",
    q: "En CSS Box Model, el espacio entre el contenido y el borde se llama:",
    options: ["margin", "padding", "border", "gap"],
    answer: 1,
    explain: "Padding es el espacio interior (entre el contenido y el borde). Margin es el espacio exterior.",
  },
  {
    type: "single",
    q: "¿Cuál de estos es un método HTTP usado para leer datos de una API?",
    options: ["PRINT", "GET", "SELECT", "WHILE"],
    answer: 1,
    explain: "GET se usa para leer datos. POST crea, PUT actualiza y DELETE elimina.",
  },
  {
    type: "single",
    q: "¿Qué hace la consulta `SELECT * FROM usuarios;`?",
    options: [
      "Borra todos los usuarios",
      "Lee todos los usuarios de la tabla",
      "Crea una nueva tabla",
      "Actualiza todos los usuarios",
    ],
    answer: 1,
    explain: "SELECT lee registros. El asterisco (*) significa todas las columnas.",
  },
  {
    type: "fill",
    q: "Para subir tus commits locales al repositorio remoto, ejecutas: git ______",
    answer: "push",
    explain: "`git push` envía los commits del repositorio local al remoto.",
  },
  {
    type: "single",
    q: "¿Qué función usa Python para mostrar texto en la consola?",
    options: ["echo(\"Hola\")", "console.log(\"Hola\")", "print(\"Hola\")", "System.out(\"Hola\")"],
    answer: 2,
    explain: "En Python se usa `print()`. `console.log` es de JavaScript.",
  },
];


export function QuizModule() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [done, setDone] = useState(false);

  const q = QUESTIONS[i];
  const userAns = answers[i];
  const isRevealed = revealed[i];

  const isCorrect = (qi: number) => {
    const a = answers[qi];
    const qq = QUESTIONS[qi];
    if (a == null) return false;
    if (qq.type === "single") return a === qq.answer;
    if (qq.type === "tf") return a === qq.answer;
    if (qq.type === "multi") return Array.isArray(a) && a.length === qq.answer.length && qq.answer.every(x => a.includes(x));
    if (qq.type === "fill") return String(a).trim().toLowerCase() === qq.answer;
    return false;
  };

  const submit = () => {
    if (userAns == null || userAns === "") return;
    setRevealed({ ...revealed, [i]: true });
  };

  const next = () => {
    if (i + 1 >= QUESTIONS.length) setDone(true);
    else setI(i + 1);
  };

  const reset = () => {
    setI(0); setAnswers({}); setRevealed({}); setDone(false);
  };

  if (done) {
    const correct = QUESTIONS.reduce((acc, _, idx) => acc + (isCorrect(idx) ? 1 : 0), 0);
    const pct = Math.round((correct / QUESTIONS.length) * 100);
    const msg = pct >= 80 ? { t: "¡Excelente!", c: "text-emerald-600" } : pct >= 50 ? { t: "Buen intento, sigue practicando.", c: "text-amber-600" } : { t: "Repasa el material y vuelve a intentar.", c: "text-rose-600" };
    return (
      <div className="max-w-2xl mx-auto py-20 px-6 text-center anim-fade-up">
        <h2 className="text-3xl font-bold">Resultados</h2>
        <div className="mt-10 rounded-3xl border bg-card p-10 shadow-sm">
          <div className="text-7xl font-bold text-primary">{pct}%</div>
          <p className="mt-3 text-muted-foreground">{correct} de {QUESTIONS.length} correctas</p>
          <p className={`mt-6 text-xl font-semibold ${msg.c}`}>{msg.t}</p>
          <button onClick={reset} className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground hover:opacity-90">
            <RotateCcw className="w-4 h-4" /> Reiniciar prueba
          </button>
        </div>
      </div>
    );
  }

  const progress = ((i) / QUESTIONS.length) * 100;
  const correct = isCorrect(i);

  return (
    <div className="max-w-2xl mx-auto py-16 px-6">
      <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
        <span>Pregunta {i + 1} de {QUESTIONS.length}</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="h-2 rounded-full bg-secondary overflow-hidden">
        <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
      </div>

      <div key={i} className="mt-8 rounded-3xl border bg-card p-8 shadow-sm anim-fade-up">
        <h3 className="text-xl font-semibold">{q.q}</h3>

        <div className="mt-6 space-y-3">
          {q.type === "single" && q.options.map((opt, idx) => (
            <button
              key={idx}
              disabled={isRevealed}
              onClick={() => setAnswers({ ...answers, [i]: idx })}
              className={`w-full text-left px-4 py-3 rounded-xl border transition ${
                isRevealed
                  ? idx === q.answer ? "bg-emerald-500/15 border-emerald-500" : idx === userAns ? "bg-rose-500/15 border-rose-500" : "opacity-60"
                  : userAns === idx ? "border-primary bg-primary/10" : "hover:bg-accent"
              }`}
            >{opt}</button>
          ))}

          {q.type === "tf" && [true, false].map(v => (
            <button
              key={String(v)}
              disabled={isRevealed}
              onClick={() => setAnswers({ ...answers, [i]: v })}
              className={`w-full text-left px-4 py-3 rounded-xl border transition ${
                isRevealed
                  ? v === q.answer ? "bg-emerald-500/15 border-emerald-500" : v === userAns ? "bg-rose-500/15 border-rose-500" : "opacity-60"
                  : userAns === v ? "border-primary bg-primary/10" : "hover:bg-accent"
              }`}
            >{v ? "Verdadero" : "Falso"}</button>
          ))}

          {q.type === "multi" && q.options.map((opt, idx) => {
            const sel: number[] = Array.isArray(userAns) ? userAns : [];
            const checked = sel.includes(idx);
            return (
              <label key={idx} className={`flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition ${
                isRevealed
                  ? q.answer.includes(idx) ? "bg-emerald-500/15 border-emerald-500" : checked ? "bg-rose-500/15 border-rose-500" : "opacity-60"
                  : checked ? "border-primary bg-primary/10" : "hover:bg-accent"
              }`}>
                <input
                  type="checkbox"
                  disabled={isRevealed}
                  checked={checked}
                  onChange={(e) => {
                    const next = e.target.checked ? [...sel, idx] : sel.filter(x => x !== idx);
                    setAnswers({ ...answers, [i]: next });
                  }}
                />
                {opt}
              </label>
            );
          })}

          {q.type === "fill" && (
            <input
              disabled={isRevealed}
              value={userAns ?? ""}
              onChange={(e) => setAnswers({ ...answers, [i]: e.target.value })}
              placeholder="Escribe tu respuesta"
              className={`w-full px-4 py-3 rounded-xl border bg-background outline-none focus:ring-2 focus:ring-ring ${
                isRevealed ? (correct ? "border-emerald-500 bg-emerald-500/10" : "border-rose-500 bg-rose-500/10") : ""
              }`}
            />
          )}
        </div>

        {isRevealed && (
          <div className={`mt-6 p-4 rounded-xl anim-fade-up ${correct ? "bg-emerald-500/10 text-emerald-700" : "bg-rose-500/10 text-rose-700"}`}>
            <div className="flex items-center gap-2 font-semibold">
              {correct ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
              {correct ? "¡Correcto!" : "Incorrecto"}
            </div>
            <p className="text-sm mt-1 text-foreground/80">{q.explain}</p>
          </div>
        )}

        <div className="mt-6 flex justify-end gap-3">
          {!isRevealed ? (
            <button onClick={submit} disabled={userAns == null || userAns === ""} className="px-5 py-2 rounded-lg bg-primary text-primary-foreground disabled:opacity-50">
              Responder
            </button>
          ) : (
            <button onClick={next} className="px-5 py-2 rounded-lg bg-primary text-primary-foreground">
              {i + 1 >= QUESTIONS.length ? "Ver resultados" : "Siguiente"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}