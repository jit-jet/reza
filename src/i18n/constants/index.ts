export const LOCALES = {
  fa: { iso: "fa-IR", name: "فارسی" },
  en: {
    iso: "en-US",
    name: "English",
  },
} as const satisfies Record<
  string,
  {
    name: string;
    iso: string;
  }
>;

export const LOCALE_DEFAULT: keyof typeof LOCALES = "fa";
