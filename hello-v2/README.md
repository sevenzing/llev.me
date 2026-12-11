# hello-v2

Personal site: intro, a mineable chain of achievements, and a falling tech-stack playground.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Route | Page |
|---|---|
| `/` | Intro + waves |
| `/about` | Chain of achievements |
| `/stack` | Falling stack |
| `/cv` | Serves the current CV (`public/cv.pdf`) |

React Bits components live in `src/components/react-bits/` (added via [jsrepo](https://jsrepo.com)). Only the ones actually used on the site are kept: GradientWaves, ClickSpark, TextLoop, StaggeredMenu, BorderGlow, Counter, TextType, FallingText.

## CV

Variants live in `cv/<variant>.tex` (`backend`, `fullstack`). Only the current one is public: build it with [Tectonic](https://tectonic-typesetting.github.io) (`brew install tectonic`) into `public/cv.pdf`, then commit the PDF:

```bash
npm run cv -- fullstack
```

`/cv` serves that file directly (rewrite, not redirect) as `Lev_Lymarenko_CV.pdf`. Never put other variant PDFs in `public/`.

## Deploy

This is a standalone Next.js app. Set the host **Root Directory** to `hello-v2`.
