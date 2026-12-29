import { SkinnedMesh } from "three";
import gsap from "gsap";
import { getMaterial, uniforms } from "./hologram-material";
import { sceneWeights } from "../../../animations/scenes";
import { avatar } from ".";
import { aboutProgress } from "../../../animations/transitions/about";

let hologram: SkinnedMesh | null = null;

const init = () => {
  const body = avatar.getBody();
  // Both passes must use the exact same animated pose during the scan.
  if (!hologram) {
    hologram = new SkinnedMesh(body.geometry, getMaterial());
    hologram.morphTargetInfluences = body.morphTargetInfluences;
    hologram.bind(body.skeleton, body.bindMatrix);
    hologram.frustumCulled = false;
    hologram.renderOrder = 23;
    hologram.visible = false;
  }
  body.parent!.add(hologram);
  gsap.ticker.add(tick);
};

const tick = () => {
  uniforms.uTime.value = gsap.ticker.time;
  uniforms.uProgress.value = aboutProgress.value * 1.1 - 0.1;
  if (hologram) hologram.visible = sceneWeights.about > 0.001 && uniforms.uProgress.value > 0;
};

const destroy = () => {
  gsap.ticker.remove(tick);
  hologram?.removeFromParent();
};

export const avatarHologram = { init, destroy };
