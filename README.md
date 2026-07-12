# M. Shafrin — Portfolio

React + TypeScript + Vite + Framer Motion portfolio site.

## Run locally

```bash
npm install
npm run dev
```

Open the printed `localhost` URL.

## Build

```bash
npm run build
npm run preview
```

## Push to GitHub

```bash
git init
git add .
git commit -m "Shafrin portfolio"
git branch -M main
git remote add origin https://github.com/ravina076/shafrin-portfolio.git
git push -u origin main
```

If the remote already has commits (from earlier attempts), pull first:

```bash
git pull origin main --allow-unrelated-histories
```

## Deploy on Vercel

1. Go to vercel.com → **Add New Project** → import `ravina076/shafrin-portfolio`.
2. Framework Preset: **Vite** (Vercel usually auto-detects this from `vite.config.ts` — double check it says Vite, not "Other").
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Deploy.

If you get a 404 on the live URL after deploy, it's almost always the framework
preset defaulting to something other than Vite — go to Project Settings →
General → Framework Preset and set it to **Vite** manually, then redeploy.
