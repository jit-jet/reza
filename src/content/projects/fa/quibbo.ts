import videoQuibbo from "../../../assets/videos/quibbo.mp4";

import quibbo0 from "../../../assets/images/projects/quibbo/quibbo-0.webp";
import quibbo1 from "../../../assets/images/projects/quibbo/quibbo-1.webp";
import quibbo2 from "../../../assets/images/projects/quibbo/quibbo-2.webp";
import quibbo3 from "../../../assets/images/projects/quibbo/quibbo-3.webp";
import quibbo4 from "../../../assets/images/projects/quibbo/quibbo-4.webp";
import quibbo5 from "../../../assets/images/projects/quibbo/quibbo-5.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "Quibbo",
  theme: "light",
  tags: ["three", "node", "kubernetes", "redis", "postgresql"],
  videoBorder: true,
  description:
    "Quibbo بستری برای بازی‌های چندنفره با دورهای کوتاه و سریع است. بازیکنان می‌توانند حریف پیدا کنند، آواتار سه‌بعدی خود را بسازند و بر اساس رتبه‌شان در حساب کاربری پاداش بگیرند.<br/><br/>این پروژه با یک آزمایش فنی شروع شد و به بستری مقیاس‌پذیر برای آزمودن ایده‌های تازهٔ بازی تبدیل شد.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoQuibbo,
        caption: "تجربهٔ کاربری",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: quibbo0,
        alt: "ساخت آواتار",
        caption: "ساخت آواتار",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: quibbo1,
        alt: "بازی دوز چندنفره",
        caption: "بازی دوز چندنفره",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: quibbo2,
        alt: "مجموعهٔ بازی‌های کوتاه",
        caption: "مجموعهٔ بازی‌های کوتاه",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: quibbo3,
        alt: "آواتارهای مختلف",
        caption: "آواتارهای مختلف",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: quibbo4,
        alt: "طراحی واکنش‌گرا",
        caption: "طراحی واکنش‌گرا",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: quibbo5,
        alt: "حالت تاریک",
        caption: "حالت تاریک",
      },
    },
  ],
} as const satisfies ProjectContent;
