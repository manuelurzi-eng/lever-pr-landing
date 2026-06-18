# Lever PR — Landing (porting React per Lovable)

Questo è il **porting fedele al 100%** della landing `documents/landing.html` in un
progetto **Vite + React + TypeScript**, quindi nel formato che Lovable capisce e sa
modificare a prompt. Stesso identico risultato visivo del file statico: stessi colori,
font Halyard, marquee dei loghi testate, animazioni di scroll e contatori.

---

## In due parole: come funziona il collegamento a Lovable

Lovable **non importa** un repo GitHub esistente. Però quando colleghi GitHub a un progetto
Lovable, **è Lovable a creare un repo nuovo e vuoto per te**. Il trucco è semplice:

> creiamo un progetto Lovable "usa e getta" → lo colleghiamo a GitHub (Lovable crea il repo)
> → **dentro quel repo incolliamo questo codice** → Lovable ricarica e mostra la landing vera.

Pensa a Lovable come a una cucina che apre un **ricettario vuoto** (il repo). Noi ci
incolliamo dentro la nostra ricetta già pronta, e da lì la cucina la sa rifare e modificare.

---

## I 4 passi (facile e intuitivo)

### ① Tu crei il progetto Lovable e lo colleghi a GitHub
1. Vai su **lovable.dev**, **New Project** (un prompt qualsiasi va bene, es. "landing page").
2. In alto a destra: **GitHub → Connect / Create Repository**.
3. Autorizza GitHub. Lovable crea automaticamente un **repository nuovo** (es. `lever-pr-landing`).

### ② Scarichi quel repo sul tuo computer
- Modo più semplice: installa **GitHub Desktop** (desktop.github.com), fai login,
  `File → Clone repository` e scegli il repo appena creato da Lovable.
- Si aprirà una cartella vuota (o con pochi file di scaffold).

### ③ Incolli dentro questo codice
1. Apri la cartella del repo clonato.
2. **Cancella** i file di scaffold che Lovable ha messo (eventuali `src/`, `index.html`,
   `package.json`, `vite.config.*`, ecc.).
3. **Copia dentro TUTTO il contenuto di questa cartella `lovable-react/`** — cioè:
   `index.html`, `package.json`, `vite.config.ts`, `tsconfig*.json`, `vercel.json`,
   la cartella `src/` e la cartella `public/` (font + loghi testate + CSS dei brand token).
4. In GitHub Desktop vedrai i file in elenco → scrivi un messaggio (es. "Import landing")
   → **Commit to main** → **Push origin**.

### ④ Ricarichi Lovable
- Torna su Lovable e ricarica: legge il nuovo codice dal repo e mostra **la landing vera**.
- Da qui puoi chiedere a Lovable a parole di duplicare la pagina, cambiare testi,
  creare varianti per le ads, ecc. Ogni modifica torna su GitHub.

> Da quel momento GitHub è il "ponte": **Lovable ↔ GitHub** restano sincronizzati nei due sensi.

---

## La scorciatoia (se non ti serve modificarla a prompt)

Se l'obiettivo è solo **pubblicare** velocemente, salti Lovable del tutto:

- **Vercel** (consigliato): su vercel.com → **Add New → Project → Import** il repo GitHub.
  Vercel riconosce Vite da solo (build `npm run build`, output `dist/`). Auto-deploy a ogni push.
- **Netlify drag-and-drop**: esegui `npm run build` e trascini la cartella `dist/` su
  app.netlify.com/drop. Online in 30 secondi (ma senza editing a prompt).

---

## Provarla in locale (facoltativo)

Serve Node 18+ installato:

```bash
npm install
npm run dev      # apre l'anteprima su http://localhost:5173
npm run build    # build di produzione in dist/
```

---

## Struttura del progetto

```
lovable-react/
├─ index.html              # entry HTML (meta SEO/OG, script reduced-motion, <link> al CSS brand)
├─ package.json            # scripts dev/build/preview + React/Vite
├─ vite.config.ts
├─ tsconfig.json / tsconfig.node.json
├─ vercel.json             # config deploy Vercel (framework vite)
├─ src/
│  ├─ main.tsx             # mount React
│  ├─ Landing.tsx          # TUTTA la landing in JSX (1:1 con landing.html)
│  ├─ landing.css          # gli stili della pagina (estratti dal <style> originale)
│  └─ useLandingMotion.ts  # reveal allo scroll + contatori animati (porting del JS originale)
└─ public/
   ├─ colors_and_type.css  # design token Brand Bible v3.0 (NON modificare gli hex)
   ├─ fonts/               # Halyard Display + Text (.otf)
   └─ assets/
      ├─ logo-mark-dark.png / logo-mark-light.png
      └─ press/            # 7 loghi testate (Corriere, Sole 24 Ore, Repubblica, MF, Forbes, Sky TG24, Radio 105)
```

## Note di fedeltà
- **Niente Tailwind / niente reset CSS**: gli stili sono quelli originali, così il render è
  identico al file statico. Se Lovable propone di aggiungere Tailwind, non è necessario.
- I `data-to` sui numeri pilotano i **contatori animati**; le classi `pl-*` regolano
  l'altezza ottica di ogni logo nel marquee. Sono già tarati — meglio non toccarli.
- Tutto rispetta `prefers-reduced-motion`: chi disattiva le animazioni vede la pagina ferma.
