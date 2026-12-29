import videoParticles from "../../../assets/videos/particles.mp4";

import particles0 from "../../../assets/images/projects/particles/particles-0.webp";
import particles1 from "../../../assets/images/projects/particles/particles-1.webp";
import particles2 from "../../../assets/images/projects/particles/particles-2.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "WebGL Particles",
  theme: "dark",
  tags: ["ogl", "javascript", "glsl"],
  live: "https://particles.david-hckh.com/",
  videoBorder: false,
  description:
    "این پروژهٔ آزمایشی با WebGL و کتابخانهٔ OGL.js ساخته شده است. فرمول‌های ریاضی و توابع نویز حرکت ذرات را تعیین می‌کنند.<br/><br/>ذرات به‌آرامی جابه‌جا می‌شوند و یک شکل سه‌بعدی را به شکلی دیگر تبدیل می‌کنند.",
  components: [
    {
      type: "media",
      props: {
        type: "video",
        src: videoParticles,
        caption: "حرکت ذرات",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: particles0,
        alt: "گره",
        caption: "گره",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: particles1,
        alt: "حلقه",
        caption: "حلقه",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: particles2,
        alt: "کره",
        caption: "کره",
      },
    },
  ],
} as const satisfies ProjectContent;
