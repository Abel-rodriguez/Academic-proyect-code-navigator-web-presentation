# 💻 Code Navigator

> Plataforma educativa interactiva desarrollada con **React**, **TypeScript** y **TanStack Start**, diseñada para facilitar el aprendizaje de los fundamentos del desarrollo web y la programación mediante presentaciones, documentación y evaluaciones interactivas.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38BDF8?logo=tailwindcss)
![TanStack](https://img.shields.io/badge/TanStack_Start-Latest-FF4154)
![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?logo=netlify)
![License](https://img.shields.io/badge/Licencia-MIT-green)

---

# 📖 Descripción

**Code Navigator** es una plataforma web orientada al aprendizaje de programación y tecnologías web. El proyecto reúne en una sola aplicación contenido educativo, presentaciones interactivas, documentación técnica y cuestionarios para reforzar el aprendizaje.

Su diseño modular permite incorporar nuevos temas y recursos educativos de forma sencilla, ofreciendo una experiencia moderna, rápida y totalmente responsive.

---

# ✨ Características

- 📚 Documentación técnica organizada.
- 🎓 Presentaciones interactivas.
- 📝 Cuestionarios de evaluación.
- 📱 Diseño adaptable para móviles y escritorio.
- ⚡ Alto rendimiento gracias a React + Vite.
- 🎨 Interfaz moderna construida con Tailwind CSS.
- 🧩 Arquitectura basada en componentes reutilizables.
- 📊 Componentes gráficos mediante Recharts.
- 🌙 Soporte para temas claros y oscuros.
- 🚀 Preparado para despliegue en Netlify.

---

# 🏗 Arquitectura

```text
                     Usuario
                        │
                        ▼
                Página Principal
                        │
        ┌───────────────┼───────────────┐
        ▼               ▼               ▼
 Presentaciones   Documentación      Cuestionarios
        │               │               │
        └───────────────┼───────────────┘
                        ▼
              Componentes React
                        │
                        ▼
                Interfaz de Usuario
```

---

# 📚 Contenido de la Plataforma

La aplicación está diseñada para centralizar recursos educativos relacionados con el desarrollo de software.

Entre sus módulos destacan:

- Introducción a la programación.
- HTML.
- CSS.
- JavaScript.
- Python.
- SQL.
- Presentaciones educativas.
- Material de consulta.
- Evaluaciones interactivas.

---

# 🚀 Tecnologías Utilizadas

## Frontend

- React 19
- TypeScript
- Vite

## Framework

- TanStack Start
- TanStack Router
- React Query

## Diseño

- Tailwind CSS
- Radix UI
- Lucide React

## Formularios

- React Hook Form
- Zod

## Visualización

- Recharts

## Calidad del código

- ESLint
- Prettier

## Despliegue

- Netlify

---

# 📂 Estructura del Proyecto

```text
.
├── src/
│
├── components/
│   ├── Landing.tsx
│   ├── Presentation.tsx
│   ├── Docs.tsx
│   ├── Quiz.tsx
│   ├── ThemeToggle.tsx
│   └── ui/
│
├── routes/
├── hooks/
├── lib/
├── public/
│
├── package.json
├── vite.config.ts
└── README.md
```

---

# ⚙ Requisitos

Antes de comenzar asegúrate de tener instalado:

- Node.js 20 o superior
- Bun (recomendado)
- npm
- Git

---

# 📥 Instalación

Clonar el repositorio

```bash
git clone https://github.com/usuario/code-navigator.git
```

Entrar al proyecto

```bash
cd code-navigator
```

Instalar dependencias

Con Bun

```bash
bun install
```

Con npm

```bash
npm install
```

---

# ▶ Ejecutar el Proyecto

Con Bun

```bash
bun run dev
```

Con npm

```bash
npm run dev
```

La aplicación estará disponible en:

```
http://localhost:5173
```

---

# 🌐 Despliegue

Compilar la aplicación

Con Bun

```bash
bun run build
```

Con npm

```bash
npm run build
```

Los archivos compilados se generarán en:

```text
dist/
```

Compatible con:

- Netlify
- Vercel
- Cloudflare Pages

---

# 📊 Flujo General

```text
Usuario

   │

   ▼

Pantalla Principal

   │

   ▼

Seleccionar Módulo

   │

   ├──────────────┐
   ▼              ▼
Presentación   Documentación

   │              │

   └──────┬───────┘
          ▼

Cuestionario

          │

          ▼

Resultados
```

---

# 🎯 Objetivos del Proyecto

- Facilitar el aprendizaje de programación.
- Centralizar recursos educativos.
- Proporcionar documentación accesible.
- Evaluar conocimientos mediante cuestionarios.
- Ofrecer una experiencia interactiva para estudiantes.

---

# 💻 Compatibilidad

| Plataforma | Estado |
|------------|:------:|
| 🌐 Navegadores Modernos | ✅ |
| 💻 Windows | ✅ |
| 🐧 Linux | ✅ |
| 🍎 macOS | ✅ |
| 📱 Dispositivos móviles | ✅ |

---

# 👨‍💻 Autor

Desarrollado utilizando:

- ⚛️ React
- 🟦 TypeScript
- ⚡ Vite
- 🎨 Tailwind CSS
- 🧩 TanStack Start
- 📊 Recharts

---

## ⭐ Apoya el proyecto

Si **Code Navigator** te ha resultado útil como plataforma de aprendizaje o material educativo, considera darle una **estrella** ⭐ al repositorio. Tu apoyo ayuda a mantener y mejorar el proyecto para toda la comunidad.