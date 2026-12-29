import { ref } from "vue";

export const preloaderVisible = ref(true);

export function finishLoading() {
  document.body.classList.remove("is-loading");
  document.querySelector(".preloader")?.remove();
  preloaderVisible.value = false;
}
