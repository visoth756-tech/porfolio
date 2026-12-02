# Srun Bunvisoth Portfolio

Personal portfolio built with React and Vite.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The production files are written to `dist/`. Asset paths are relative, so the build works on any host or sub-path.

## Edit content

All text and links live in `src/data.js`.

## Deploy

- **Vercel or Netlify:** import the GitHub repo. Build command `npm run build`, output directory `dist`.
- **GitHub Pages:** run `npm run build`, then publish the `dist/` folder (for example with the `gh-pages` package or a GitHub Actions workflow).
