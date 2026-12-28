import menu from "../data/menu.json";
import imageSizes from "../data/image-sizes.json";

export type MenuItem = (typeof menu.sections)[number]["items"][number];
export type MenuSection = (typeof menu.sections)[number];

export const siteMenu = menu;
export const sections = menu.sections;

export function navLabel(section: MenuSection): string {
  return "navLabel" in section && section.navLabel ? section.navLabel : section.name;
}

export function navThumb(section: MenuSection): string {
  if (section.navThumbnail) return section.navThumbnail;
  if ("navPlaceholder" in section && section.navPlaceholder) return section.navPlaceholder;
  return "images/logo-kanji-bright.webp";
}

export function dishCountLabel(count: number): string {
  return count === 1 ? "1 DISH" : `${count} DISHES`;
}

export type DishRef = {
  item: MenuItem;
  section: MenuSection;
  indexInSection: number;
};

export function allDishes(): DishRef[] {
  return sections.flatMap((section) =>
    section.items.map((item, indexInSection) => ({ item, section, indexInSection })),
  );
}

export function findDish(slug: string): DishRef | undefined {
  return allDishes().find((dish) => dish.item.slug === slug);
}

/** Previous and next wrap within the same section, matching the approved detail mockup. */
export function neighbors(dish: DishRef): { prev: MenuItem; next: MenuItem } {
  const items = dish.section.items;
  const prev = items[(dish.indexInSection - 1 + items.length) % items.length];
  const next = items[(dish.indexInSection + 1) % items.length];
  return { prev, next };
}

export function isWideBanner(path: string | null | undefined): boolean {
  return Boolean(path && path.includes("/banner-"));
}

export function imageSize(path: string): { width: number; height: number } | undefined {
  const size = (imageSizes as Record<string, [number, number]>)[path];
  if (!size) return undefined;
  return { width: size[0], height: size[1] };
}
