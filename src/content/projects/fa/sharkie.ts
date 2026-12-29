import videoSharkie from "../../../assets/videos/sharkie.mp4";

import sharkie0 from "../../../assets/images/projects/sharkie/sharkie-0.webp";
import sharkie1 from "../../../assets/images/projects/sharkie/sharkie-1.webp";
import sharkie2 from "../../../assets/images/projects/sharkie/sharkie-2.webp";
import sharkie3 from "../../../assets/images/projects/sharkie/sharkie-3.webp";
import sharkie4 from "../../../assets/images/projects/sharkie/sharkie-4.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Sharkie",
  theme: "light",
  tags: ["javascript", "html", "css"],
  live: "https://sharkie.david-hckh.com/",
  source: "https://github.com/davidhckh/sharkie-game",
  description:
    "Sharkie یک بازی ماجراجویی دوبعدی در اعماق دریاست که با جاوااسکریپت خالص و Canvas در HTML5 ساخته شده است.<br/><br/>در ساختار شیءگرای بازی، شخصیت‌ها، دشمنان و سیستم‌های بازی کلاس‌های مجزا دارند. حرکت روان شخصیت‌ها، سازوکار مبارزه و حرکت لایه‌های پس‌زمینه با سرعت‌های متفاوت به محیط بازی عمق می‌دهند.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoSharkie,
        caption: "روند بازی",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: sharkie0,
        alt: "طراحی شخصیت‌ها و نقشه",
        caption: "طراحی شخصیت‌ها و نقشه",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: sharkie1,
        alt: "نبرد با غول مرحله",
        caption: "نبرد با غول مرحله",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: sharkie2,
        alt: "مأموریت",
        caption: "مأموریت",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: sharkie3,
        alt: "صفحهٔ پیروزی",
        caption: "صفحهٔ پیروزی",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: sharkie4,
        alt: "صفحهٔ باخت",
        caption: "صفحهٔ باخت",
      },
    },
  ],
} as const satisfies ProjectContent;
