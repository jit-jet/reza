<script setup lang="ts">
import Button from "./Button.vue";
import { locale } from "../i18n/store";
import { changeLocale } from "../i18n/utils/locale";

const next = { fa: "en", en: "fa" } as const;
const handleLangSwitch = () => {
  if (locale.value) changeLocale(next[locale.value]);
};
</script>

<template>
  <Button
    variant="border"
    size="sm"
    @click="handleLangSwitch"
    data-cursor="circle-white"
    >{{ locale === "fa" ? "EN" : "FA" }}</Button
  >
</template>
