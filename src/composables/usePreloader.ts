import { ref, onMounted } from "vue";
import { resources } from "../utils/resources";

export const preloaderVisible = ref(true);

export const usePreloader = () => {
  onMounted(() => {
    const preloader = document.querySelector<HTMLElement>(".preloader");
    const update = (progress: number) => {
      preloader?.style.setProperty("--ink", String(0.55 + progress * 0.45));
      if (progress < 1) return;

      window.setTimeout(() => {
        resources.off("progress", update);
        document.body.classList.remove("is-loading");
        preloader?.classList.add("preloader-hidden");
        preloaderVisible.value = false;
      }, 200);
    };

    if (resources.isReady) update(1);
    else resources.on("progress", update);
  });
};
