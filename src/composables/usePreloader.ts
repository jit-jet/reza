import { ref, onMounted, onBeforeUnmount } from "vue";
import { resources } from "../utils/resources";

export const preloaderVisible = ref(true);

export const usePreloader = () => {
  const finish = () => {
    resources.off("ready", finish);
    document.body.classList.remove("is-loading");
    document.querySelector(".preloader")?.remove();
    preloaderVisible.value = false;
  };

  onMounted(() => {
    if (resources.isReady) finish();
    else resources.on("ready", finish);
  });

  onBeforeUnmount(() => resources.off("ready", finish));
};
