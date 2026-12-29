import { onMounted, watch } from "vue";
import { loadTranslations } from "../utils/load";
import { locale, translations } from "../store";
import { LOCALES, LOCALE_DEFAULT } from "../constants";

import type { Locale } from "../types";

export const useTranslations = () => {
  onMounted(() => {
    const saved = window.localStorage.getItem("portfolio-language") as Locale | null;
    locale.value = saved && Object.hasOwn(LOCALES, saved) ? saved : LOCALE_DEFAULT;
  });

  watch(locale, () => {
    if (!locale.value) return;
    document.documentElement.lang = locale.value;
    document.documentElement.dir = locale.value === "fa" ? "rtl" : "ltr";
    window.localStorage.setItem("portfolio-language", locale.value);
  });

  watch(
    locale,
    async (newLocale) => {
      if (!newLocale) return;
      const messages = await loadTranslations("common", newLocale);
      if (locale.value !== newLocale) return;
      translations.value = messages ?? {};
    },
    { immediate: true },
  );
};
