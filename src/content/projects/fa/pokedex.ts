import videoPokedex from "../../../assets/videos/pokedex.mp4";

import pokedex0 from "../../../assets/images/projects/pokedex/pokedex-0.webp";
import pokedex1 from "../../../assets/images/projects/pokedex/pokedex-1.webp";
import pokedex2 from "../../../assets/images/projects/pokedex/pokedex-2.webp";
import pokedex3 from "../../../assets/images/projects/pokedex/pokedex-3.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Pokédex",
  theme: "light",
  tags: ["javascript", "html", "css"],
  live: "https://pokedex.david-hckh.com/",
  source: "https://github.com/davidhckh/pokedex",
  videoBorder: true,
  description:
    "Pokédex از اولین پروژه‌های تمرینی برای یادگیری اصول توسعهٔ وب است. کد پروژه به‌صورت متن‌باز منتشر شده تا دیگران هم بتوانند از آن یاد بگیرند.<br/><br/>این برنامه برای تمرین دریافت غیرهم‌زمان داده‌ها، اطلاعاتش را از یک API عمومی می‌گیرد.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoPokedex,
        caption: "برنامهٔ Pokédex",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pokedex0,
        alt: "نمای پیش‌فرض",
        caption: "نمای پیش‌فرض",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pokedex1,
        alt: "جست‌وجو",
        caption: "جست‌وجو",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pokedex2,
        alt: "طراحی واکنش‌گرا",
        caption: "طراحی واکنش‌گرا",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: pokedex3,
        alt: "بارگذاری تدریجی",
        caption: "بارگذاری تدریجی",
      },
    },
  ],
} as const satisfies ProjectContent;
