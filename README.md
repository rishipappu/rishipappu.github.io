# rishipappu.github.io

My portfolio, built with [Astro](https://astro.build).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the site to dist/
```

- Projects: `src/data/projects.ts`, with their pictures in `src/images/`
- Experience: `src/data/experience.ts`
- Intro: `src/pages/index.astro`
- Colors, type and layout: `src/styles/global.css`
- `moxie/` is the prebuilt Moxie web app. The build copies it as is to `/moxie/`.

Pushing to `master` builds and deploys the site (`.github/workflows/site.yml`). This needs **Settings > Pages > Source** set to **GitHub Actions**.

The font is Geist Mono, under the SIL Open Font License (`src/fonts/GeistMono-LICENSE.txt`).
