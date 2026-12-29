import { projects } from "../src/content/projects/catalog";
import { services } from "../src/content/services";
import { social, telegramUrl } from "../src/content/social";
import { isFeatureEnabled } from "../src/utils/features";
import fa from "../src/i18n/messages/namespaces/common/fa.json";
import en from "../src/i18n/messages/namespaces/common/en.json";
import { escapeHtml as html, renderHead } from "../src/seo";

type Language = "fa" | "en";
type Project = (typeof projects)[number];

export const litePath = (route: string, lang: Language) => `/lite${lang === "en" ? "/en" : ""}${route}`;

const style = `
body{margin:auto;padding:1.5rem;max-width:54rem;background:#f5efe6;color:#14292b;font:1rem/1.9 system-ui,sans-serif}
header,footer,address,ul{display:flex;align-items:center;gap:.5rem 1.25rem;flex-wrap:wrap}
header,footer{justify-content:space-between}
footer,section{border-top:1px solid #14292b33;margin-top:2rem;padding-top:1rem}
a{color:#075b56;text-underline-offset:.25em;overflow-wrap:anywhere}
h1,h2,h3,p{line-height:1.7;margin:.65em 0}
h1{font-size:clamp(2rem,6vw,3.8rem);margin-bottom:0}
ul{list-style:none;padding:0;justify-content:center}
address{font-style:normal}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,20rem),1fr));gap:1.25rem}
main img{display:block;width:100%;height:auto;border-radius:.65rem;margin-top:1rem}
`;

export function renderLite(route: string, lang: Language, attribution: boolean) {
  const persian = lang === "fa";
  const t = persian ? fa : en;
  const name = html(`${t["first-name"]} ${t["last-name"]}`);
  const index = projects.findIndex((p) => route === `/project/${p.slug}/`);
  const link = (p: Project) => litePath(`/project/${p.slug}/`, lang);
  const image = (p: Project, lazy = false) =>
    `<img src="/lite/images/${p.slug}.webp" width="640" height="360" alt="${persian ? "صفحهٔ اصلی" : "Homepage"} ${html(p[lang].title)}"${lazy ? ' loading="lazy"' : ""}>`;
  const contacts = social
    .map(({ name, url, label }) => {
      const text = persian || name === "mail" || name === "phone" ? label : name;
      return `<a dir="auto" href="${html(url)}">${html(text)}</a>`;
    })
    .join(" ");

  function home() {
    const cards = projects
      .map(
        (p) => `<article>
      <a href="${link(p)}">${image(p, true)}<h3>${html(p[lang].title)}</h3></a>
      <p>${html(p[lang].description)}</p>
    </article>`,
      )
      .join("");
    const invite = isFeatureEnabled("startProject")
      ? `<p><a href="${html(telegramUrl)}">${html(t["project-invite"])} · ${html(t["telegram-invite"])}</a></p>`
      : "";
    return `<h1>${name}</h1>
      <p>${html(t["job-title"])} · ${html(t.city)}</p>
      <p>${html(t["about-tagline"])}</p>
      <section><h2>${html(t.services)}</h2>
      <ul dir="ltr">${services.map((s) => `<li>${html(s)}</li>`).join("")}</ul></section>
      <section><h2>${persian ? `${t.projects} ${t.selected}` : `${t.selected} ${t.projects}`}</h2>
      <div class="grid">${cards}</div>${invite}</section>
      <section><h2>${html(t["lets-work-together"].replace("<br/>", " "))}</h2></section>`;
  }

  function detail(p: Project) {
    const next = projects[(index + 1) % projects.length]!;
    return `<a href="${litePath("/", lang)}">${html(t["back-to-home"])}</a>
      <h1>${html(p[lang].title)}</h1><p>${html(p[lang].description)}</p>
      <a href="${html(p.live)}">${html(t["live-view"])}</a>
      ${image(p)}
      <p><a href="${link(next)}">${html(t["next-project"])} · ${html(next[lang].title)}</a></p>`;
  }

  const other = persian ? "en" : "fa";
  return `<!doctype html>
<html lang="${lang}" dir="${persian ? "rtl" : "ltr"}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${renderHead(route, lang)}
<style>${style}</style></head>
<body><header><a href="${litePath("/", lang)}"><img src="/meta/reza.png" width="64" height="64" alt="${name}"></a>
<a href="${litePath(route, other)}" lang="${other}" hreflang="${other}">${persian ? "English" : "فارسی"}</a></header>
<main>${index < 0 ? home() : detail(projects[index]!)}
<address>${contacts}</address></main>
<footer><span>© ${new Date().getFullYear()} ${name}</span>
${attribution ? `<small data-nosnippet>${html(t["original-concept-by"])} <a href="https://david-hckh.com" rel="nofollow noopener noreferrer">David Heckhoff</a></small>` : ""}
</footer></body></html>`;
}
