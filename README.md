# SUJEO sushi menu

Static Astro site for the SUJEO (Sushi & Poke Experience) menu. All sections, prices, descriptions, and photo paths live in [`src/data/menu.json`](src/data/menu.json).

## Local development

```bash
npm install
npm run dev
```

The site is served from the root path. Open `http://localhost:4321/`.

## Production build

```bash
npm run build
npm run preview
```

## GitHub Pages

The site is published at https://sujeosushi.com.

Pushes to `main` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the Astro site and deploys it with GitHub Actions. [`public/CNAME`](public/CNAME) contains `sujeosushi.com`.

The base path and site URL live in [`src/config.ts`](src/config.ts). `BASE_PATH` is `"/"` for the custom domain. DNS and GitHub Pages domain settings are managed separately.

## Updating the menu

Edit `src/data/menu.json`:

- `price` is in EGP and already includes 14% VAT.
- `image` is a path under `public/`, or `null` to show the 福 placeholder.
- `description` is the printed text. Leave it empty to omit the description on the dish page.

Section photos belong in the banner fields. Do not reuse a section photo as an individual dish photo.
