import { onMounted, watch } from "vue";
import fa from "../messages/namespaces/common/fa.json";
import en from "../messages/namespaces/common/en.json";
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
    (newLocale) => {
      if (!newLocale) return;
      translations.value = newLocale === "fa" ? fa : en;
    },
    { immediate: true },
  );
};
