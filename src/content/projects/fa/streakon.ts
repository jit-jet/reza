import streakon0 from "../../../assets/images/projects/streakon/streakon-0.webp";
import streakon1 from "../../../assets/images/projects/streakon/streakon-1.webp";
import streakon2 from "../../../assets/images/projects/streakon/streakon-2.webp";
import streakon3 from "../../../assets/images/projects/streakon/streakon-3.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "StreakOn",
  theme: "dark",
  tags: ["next", "node", "postgresql", "redis"],
  videoBorder: false,
  live: "https://www.streakon.app",
  description:
    "StreakOn به اعضای گروه‌های کوچک کمک می‌کند با ثبت سادهٔ فعالیت‌های روزانه و پیگیری روزهای متوالی، به عادت‌هایشان پایبند بمانند.<br/><br/>این برنامه با تمرکز بر کاربری آسان در موبایل و تعامل ساده بین اعضا، با Next.js، Node.js، PostgreSQL و Redis ساخته شده است.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: streakon0,
        alt: "تداوم فعالیت فردی و گروهی",
        caption: "تداوم فعالیت فردی و گروهی",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: streakon1,
        alt: "روند پیشرفت",
        caption: "روند پیشرفت",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: streakon2,
        alt: "تشویق دوستان",
        caption: "تشویق دوستان",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: streakon3,
        alt: "مراحل دعوت از دوستان",
        caption: "مراحل دعوت از دوستان",
      },
    },
  ],
} as const satisfies ProjectContent;
