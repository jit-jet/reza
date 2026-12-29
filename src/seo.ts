import { projects } from "./content/projects/catalog";
import { social } from "./content/social";

export const origin = "https://rezaahadi.ir";
export const routes = ["/", ...projects.map(({ slug }) => `/project/${slug}/`)];
const image = origin + "/meta/reza-ahadi.png";
const profile = {
  "@type": "Person",
  "@id": origin + "/#reza",
  name: "رضا احدی",
  alternateName: "Reza Ahadi",
  jobTitle: "توسعه‌دهنده وب",
  url: origin + "/",
  sameAs: social.map(({ url }) => url).filter((url) => url.startsWith("https://")),
};

export function escapeHtml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

export function renderHead(pathname: string, language: "fa" | "en" = "fa") {
  const english = language === "en";
  const person = english
    ? { ...profile, name: profile.alternateName, alternateName: profile.name, jobTitle: "Web Developer" }
    : profile;
  const imageAlt = english ? "Reza Ahadi, Web Developer" : "رضا احدی، توسعه‌دهنده وب";
  const path = pathname.endsWith("/") ? pathname : pathname + "/";
  const project = projects.find((p) => path === `/project/${p.slug}/`);
  if (!project && path !== "/") {
    const missing = english ? "Page not found | Reza Ahadi" : "صفحه پیدا نشد | رضا احدی";
    return "<title data-portfolio>" + missing + '</title><meta data-portfolio name="robots" content="noindex, follow">';
  }
  const url = origin + path;
  const title = english
    ? project
      ? `${project.en.title} | Reza Ahadi’s Portfolio`
      : "Reza Ahadi | Web Design and Development in Mashhad"
    : project
      ? `${project.fa.title} | نمونه‌کار رضا احدی`
      : "رضا احدی | طراحی و توسعه وب در مشهد";
  const description = project
    ? project[language].description
    : english
      ? "I’m Reza Ahadi, a web developer in Mashhad. Explore my online stores and interactive web projects, or get in touch to discuss your idea."
      : "رضا احدی هستم، توسعه‌دهنده وب در مشهد. نمونه‌کارهای من در طراحی و توسعه فروشگاه‌های اینترنتی و ابزارهای تعاملی وب را ببینید و برای همکاری با من تماس بگیرید.";
  const schema = {
    "@context": "https://schema.org",
    url,
    name: title,
    description,
    inLanguage: english ? "en-US" : "fa-IR",
    ...(project ? { "@type": "CreativeWork", creator: person } : { "@type": "ProfilePage", mainEntity: person }),
  };
  const tags = {
    description,
    robots: project ? "noindex, follow" : "index, follow",
    author: person.name,
    "og:type": "website",
    "og:locale": english ? "en_US" : "fa_IR",
    "og:site_name": person.name,
    "og:url": url,
    "og:title": title,
    "og:description": description,
    "og:image": image,
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": imageAlt,
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": image,
    "twitter:image:alt": imageAlt,
  };
  return [
    `<title data-portfolio>${escapeHtml(title)}</title>`,
    `<link data-portfolio rel="canonical" href="${url}">`,
    ...Object.entries(tags).map(
      ([key, value]) =>
        `<meta data-portfolio ${key.startsWith("og:") ? "property" : "name"}="${key}" content="${escapeHtml(value)}">`,
    ),
    `<script data-portfolio type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>`,
  ].join("\n    ");
}
