import { sites } from "@/data/sites";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export const currency = (value: number) => `${value} MAD`;

export const getSiteBySlug = (slug: string) => sites.find((site) => site.slug === slug);
