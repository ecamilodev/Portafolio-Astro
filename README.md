# Portafolio · ecamilodev

Portafolio personal de **Eduard Camilo Sánchez García** — Backend / Full Stack Developer.

Construido con [Astro](https://astro.build) en modo estático puro, sin SSR, sin tracking, sin dependencias innecesarias.

```
$ whoami
Camilo Sánchez · Bogotá → Puerto Rico · disponible
```

---

## 🛡️ Decisiones de seguridad

| Decisión | Por qué |
|---|---|
| **Modo estático puro** (`output: 'static'`) | Elimina toda superficie de SSRF (CVE-2026-25545, 2026-27829, etc., todas SSR-only). |
| **Sin `@astrojs/node`** | El adapter Node es el vector de varios CVEs recientes. No lo necesitamos. |
| **Dependencias mínimas** | Solo `astro` oficial — sin Tailwind, sin librerías de animación de terceros. |
| **CSS plano + variables** | Cero supply-chain risk de un framework CSS. |
| **Headers de seguridad en `vercel.json`** | HSTS, X-Frame-Options, Permissions-Policy, Referrer-Policy. |
| **`.gitignore` agresivo** | Bloquea `.env`, `node_modules`, `dist`, `.astro/`, `.vercel/`. |
| **`.env.example`** | Plantilla pública, secretos reales nunca en el repo. |

Antes de cada deploy:

```bash
npm audit
```

---

## 🚀 Desarrollo local

Requisitos: Node.js ≥ 18.20.8 (tienes v24 ✅)

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en modo desarrollo
npm run dev
# → http://localhost:4321

# 3. Construir para producción
npm run build

# 4. Previsualizar el build
npm run preview
```

---

## 📁 Estructura

```
portafolio-astro/
├── astro.config.mjs       # Config Astro (modo estático)
├── package.json
├── tsconfig.json
├── vercel.json            # Headers de seguridad + config Vercel
├── public/
│   └── favicon.svg
└── src/
    ├── layouts/
    │   └── BaseLayout.astro    # HTML base + meta SEO
    ├── components/
    │   ├── Nav.astro
    │   ├── Hero.astro          # Terminal-style intro
    │   ├── About.astro
    │   ├── Stack.astro         # Tech stack por categorías
    │   ├── Projects.astro      # TIMI, Cuponex, ELSo, DeUna, CMS, bot
    │   ├── Experience.astro    # Trabajo + educación + certificaciones
    │   ├── Contact.astro
    │   └── Footer.astro
    ├── pages/
    │   └── index.astro         # Página única
    ├── data/                   # ← edita aquí para actualizar contenido
    │   ├── profile.ts
    │   ├── stack.ts
    │   ├── projects.ts
    │   └── experience.ts
    └── styles/
        └── global.css          # Sistema de design tokens
```

**Para actualizar contenido** (proyectos, stack, experiencia): edita los archivos en `src/data/`. La UI se regenera automáticamente.

---

## 🎨 Sistema de diseño

Aesthetic: **Terminal · Editorial**. Inspirado en el portafolio anterior (eduarddeunaglobal.github.io) pero refinado para uso profesional.

| Token | Valor |
|---|---|
| Fondo base | `#0a0a0b` |
| Acento primario | `#39ff14` (neon green) |
| Acento secundario | `#ffd60a` (electric yellow) |
| Mono display | JetBrains Mono |
| Serif | Fraunces |
| Sans body | Inter |

Todos los tokens viven en `src/styles/global.css` como CSS custom properties.

---

## 📦 Despliegue en Vercel

1. Push del repo a `github.com/ecamilodev/portafolio-astro`.
2. En [vercel.com](https://vercel.com) → New Project → Import.
3. Selecciona el repo. Vercel detecta Astro automáticamente.
4. Deploy. URL final: `https://ecamilodev.vercel.app`.

Los headers de seguridad ya están definidos en `vercel.json`.

---

## 📝 Licencia

Código bajo licencia **MIT**. Contenido (textos, certificaciones, descripciones de proyectos) © Eduard Camilo Sánchez García.

---

## 📬 Contacto

- 📧 sanchezeduard68@gmail.com
- 💼 [LinkedIn](https://www.linkedin.com/in/eduard-camilo-sanchez-garcia-651405335/)
- 🐙 [GitHub @ecamilodev](https://github.com/ecamilodev)
