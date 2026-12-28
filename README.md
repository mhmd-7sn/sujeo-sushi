# SUJEO sushi menu

Static Astro site for the SUJEO (Sushi & Poke Experience) menu. All sections, prices, descriptions, and photo paths live in [`src/data/menu.json`](src/data/menu.json).

## Local development

```bash
npm install
npm run dev
```

The dev server and production build use the GitHub Pages base path `/sujeo-sushi`. Open `http://localhost:4321/sujeo-sushi/`.

## Production build

```bash
npm run build
npm run preview
```

## GitHub Pages

The site is published at https://mhmd-7sn.github.io/sujeo-sushi/.

Pushes to `main` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the Astro site and deploys it with GitHub Actions. Pages is already set to use GitHub Actions as the source.

To move the site to a custom domain later, change `BASE_PATH` in [`src/config.ts`](src/config.ts) to `"/"`. Do not add a `CNAME` file unless that domain is ready.

## Updating the menu

Edit `src/data/menu.json`:

- `price` is in EGP and already includes 14% VAT.
- `image` is a path under `public/`, or `null` to show the 福 placeholder.
- `description` is the printed text. Leave it empty to omit the description on the dish page.

Section photos belong in the banner fields. Do not reuse a section photo as an individual dish photo.
