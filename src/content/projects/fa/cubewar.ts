import videoCubeWar from "../../../assets/videos/cubewar.mp4";

import cubewar0 from "../../../assets/images/projects/cubewar/cubewar-0.webp";
import cubewar1 from "../../../assets/images/projects/cubewar/cubewar-1.webp";
import cubewar2 from "../../../assets/images/projects/cubewar/cubewar-2.webp";
import cubewar3 from "../../../assets/images/projects/cubewar/cubewar-3.webp";
import cubewar4 from "../../../assets/images/projects/cubewar/cubewar-4.webp";
import cubewar5 from "../../../assets/images/projects/cubewar/cubewar-5.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "CubeWar",
  theme: "dark",
  tags: ["three", "node", "websockets", "redis"],
  videoBorder: false,
  live: "https://cubewar.io",
  description:
    "در بازی چندنفرهٔ CubeWar، بازیکنان در مرورگر کنترل شخصیت‌های مکعبی را به دست می‌گیرند و در نبردهایی سریع و تاکتیکی رقابت می‌کنند.<br/><br/>موتور بازی، زمان‌بندی رویدادها در مرورگر و ارتباط بلادرنگ بین بازیکنان از پایه پیاده‌سازی شده‌اند. سیستم حریف‌یابی با Redis کمک می‌کند بازی با تعداد زیادی بازیکن هم‌زمان روان بماند.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoCubeWar,
        caption: "روند بازی",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cubewar0,
        alt: "آموزش بازی",
        caption: "آموزش بازی",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cubewar1,
        alt: "طرح‌های نقشه",
        caption: "طرح‌های نقشه",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cubewar2,
        alt: "احراز هویت",
        caption: "احراز هویت",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cubewar3,
        alt: "طراحی واکنش‌گرا",
        caption: "طراحی واکنش‌گرا",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cubewar4,
        alt: "حالت‌های مختلف بازی",
        caption: "حالت‌های مختلف بازی",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: cubewar5,
        alt: "تشکیل گروه",
        caption: "تشکیل گروه",
      },
    },
  ],
} as const satisfies ProjectContent;
