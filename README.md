# 🔋 Baterias On

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-blue?logo=tailwindcss)](https://tailwindcss.com/)
[![Vercel Deploy](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://vercel.com/)
[![CI](https://github.com/SEU-USUARIO/SEU-REPO/actions/workflows/ci.yml/badge.svg)](#)

**Baterias On** é uma réplica fiel (layout/fluxo) com identidade visual preta, substituição total de marca,
e consumo das suas bases **JSON** (cidades, logos, catálogo e baterias).

## 🚀 Tecnologias
- Next.js 15 (App Router), React 18, TypeScript
- TailwindCSS 3
- Deploy na Vercel (com `package-lock.json` → força **NPM**)

## 📂 Estrutura
```
app/                # Layout, Home, páginas e rotas utilitárias (robots, sitemap, api/health)
components/         # Banner, Faq, VehicleForm
public/
  images/           # Banners placeholders (pretos)
  data/             # cidades.json, car-logos.json, banco-de-dados.json, catalogo.json, baterias.json
package.json        # scripts
package-lock.json   # força NPM na Vercel
vercel.json         # install/build
tailwind.config.ts  # Tailwind
postcss.config.mjs  # PostCSS
```

## 🛠️ Rodar localmente
```bash
npm install
npm run dev
# http://localhost:3000
```

## ☁️ Deploy na Vercel
- Install: `npm install`
- Build: `npm run build`
- Output: `.next`

> Após publicar, edite `app/sitemap.ts` e `app/robots.txt/route.ts` para usar seu domínio.

## 🔍 CI
`.github/workflows/ci.yml` compila o projeto a cada push/PR na `main`.

## 🩺 Healthcheck
`/api/health` → `{ ok: true, app: "Baterias On" }`
