<script setup lang="ts">
import Github from "./icons/Github.vue";
import Linkedin from "./icons/Linkedin.vue";
import Phone from "./icons/Phone.vue";
import Mail from "./icons/Mail.vue";
import Telegram from "./icons/Telegram.vue";
import Link from "./Link.vue";
import { locale } from "../i18n/store";
import ButtonRound from "./ButtonRound.vue";

import { social } from "../content/social";

const props = defineProps<{
  variant?: "theme" | "background";
}>();

// map icon names to components
const icons = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
  telegram: Telegram,
  phone: Phone,
} as const;

</script>

<template>
  <div v-if="social.length" class="social">
    <Link
      v-for="item in social"
      :key="item.name"
      external
      :href="item.url"
      :aria-label="locale === 'fa' ? item.label : item.name"
      :title="item.label"
      class="social-link"
      data-cursor="circle-white"
    >
      <ButtonRound
        renderAs="div"
        :variant="props.variant ?? 'theme'"
        class="children-unclickable"
      >
        <component :is="icons[item.name]" aria-hidden="true" />
      </ButtonRound>
    </Link>
  </div>
</template>

<style scoped lang="scss">
.social {
  display: flex;
  gap: clamp(6px, 2vw, var(--space-md));
  flex-wrap: wrap;
}
</style>
