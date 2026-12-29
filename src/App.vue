<script setup lang="ts">
import { defineAsyncComponent, ref, watch } from "vue";
import { locale } from "./i18n/store";
import { renderHead } from "./seo";
import Header from "./components/Header.vue";
import { useTranslations } from "./i18n/composables/useTranslations";
import { finishLoading } from "./composables/usePreloader";
import Cursor from "./components/Cursor.vue";
import { useAgent } from "./composables/useAgent";
import { projectId, projectVisible, useRouteObserver } from "./composables/useRouteObserver";
import Home from "./features/home/components/Home.vue";
import { useProjectTransition } from "./composables/useProjectTransition";
import { useScroll } from "./composables/useScroll";
import ProjectBackground from "./features/projects/components/ProjectBackground.vue";

const Project = defineAsyncComponent({
  loader: () => import("./features/projects/components/Project.vue"),
  onError(error, _retry, fail) {
    finishLoading();
    console.error(error);
    fail();
  },
});

const { isTransitioning } = useProjectTransition();

useTranslations();
// Keep the home scene alive across transitions, but skip it on direct project entries.
const showHome = ref(!projectId.value);
watch(projectId, id => {
  if (!id) showHome.value = true;
});
useScroll();
const { path } = useRouteObserver();
watch([path, locale], ([pathname, language]) => {
  const template = document.createElement("template");
  template.innerHTML = renderHead(pathname, language ?? "fa");
  document.head.querySelectorAll("[data-portfolio]").forEach((tag) => tag.remove());
  document.head.append(template.content);
}, { immediate: true });
const { isTouch } = useAgent();
</script>

<template>
  <Header />

  <!-- main page -->
  <div :class="{ 'home-wrapper-projectIsReady': projectVisible }">
    <Home v-if="showHome" />
  </div>

  <!-- overlay page -->
  <ProjectBackground />
  <div
    class="project-wrapper"
    :class="{
      'project-wrapper-visible': projectVisible,
      'project-wrapper-transitioning': isTransitioning,
    }"
  >
    <div class="project-content">
      <Project v-if="projectId || isTransitioning" @vue:mounted="finishLoading" />
    </div>
  </div>

  <Cursor v-if="!isTouch" />
</template>

<style lang="scss">
.home-wrapper-projectIsReady {
  visibility: hidden;
  position: fixed;
  inset: 0;
}

.project-wrapper {
  position: fixed; /* <-- key */
  inset: 0;
  overflow: hidden; /* new page must NOT scroll during transition */
  z-index: var(--z-index-layout-project);
  visibility: hidden;
  pointer-events: none; /* avoid interaction before fully opened */

  &-visible {
    visibility: visible;
    pointer-events: auto;
    position: static;
  }
}

.project-content {
  width: 100%;
  height: 100%;
  overflow: hidden; /* ensure no scroll container */
}
</style>
