import { animations as avatarAnimations } from "../three/objects/avatar/animations";
import { isFeatureEnabled } from "../utils/features";
import gsap from "gsap";
import { mouse } from "../three/objects/room/mouse";

const play = () => {
  if (!isFeatureEnabled("introWave")) return;

  const tl = gsap.timeline({ delay: 0.7 });
  tl.call(avatarAnimations.wave);
  tl.set(mouse.enabled, { value: true }, 0.3);
};

export const intro = { play };
