/** Prefix a site-root path with Astro's configured base path. */
export function withBase(path = ""): string {
  const base = import.meta.env.BASE_URL.endsWith("/")
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const clean = path.replace(/^\/+/, "");
  return `${base}${clean}`;
}

/** Public URL for a file stored under public/, such as images/logo.webp. */
export function assetUrl(path: string): string {
  return withBase(path.replace(/^\/+/, ""));
}

export function menuUrl(hash?: string): string {
  const home = withBase("");
  return hash ? `${home}#${hash}` : home;
}

export function dishUrl(slug: string): string {
  return withBase(`menu/${slug}/`);
}

export function absoluteUrl(path: string, site: URL | undefined): string {
  const origin = site?.origin ?? "https://mhmd-7sn.github.io";
  const relative = path.startsWith("http") ? path : withBase(path);
  return new URL(relative, origin).href;
}
