import carkhodro from "../../assets/thumbnails/carkhodro.webp";
import ordme from "../../assets/thumbnails/ordme.webp";
import cutieto from "../../assets/thumbnails/cutieto.webp";
import ordingpart from "../../assets/thumbnails/ordingpart.webp";
import type { Locale } from "../../i18n/types";
import type { ProjectContent } from "../types";

import { projects } from "./catalog";

const small = import.meta.glob<string>("../../assets/thumbnails/*-720.webp", { eager: true, import: "default" });
const thumbnails = { carkhodro, ordme, cutieto, ordingpart };

export const projectIds = projects.map(({ slug }) => slug);

export function getProjects(locale: Locale) {
  return projects.map((project) => ({
    slug: project.slug,
    thumbnail: thumbnails[project.slug],
    smallThumbnail: small[`../../assets/thumbnails/${project.slug}-720.webp`],
    live: project.live,
    ...project[locale],
  }));
}

export function getProject(slug: string, locale: Locale): ProjectContent | undefined {
  const project = getProjects(locale).find((item) => item.slug === slug);
  if (!project) return;
  const { title, description, thumbnail, live } = project;
  const alt = { fa: "صفحهٔ اصلی", en: "Homepage" }[locale];
  return {
    title, description, live, theme: "light", tags: [],
    components: [{ type: "media", props: { type: "image", src: thumbnail, alt: alt + " " + title } }],
  };
}
