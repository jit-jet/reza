import gsap from "gsap";
import { Euler, MathUtils, Quaternion, type SkinnedMesh } from "three";
import { sceneWeights } from "../../../animations/scenes";

const pointer = { x: 0, y: 0, until: 0 };
const pose = { blink: 0, greeting: 0, awake: 0, lift: 0 };
const rotation = new Euler(0, 0, 0, "YXZ");
const delta = new Quaternion();
let update: (() => void) | undefined;
let nextBlink: gsap.core.Tween | undefined;
let waking: gsap.core.Timeline | undefined;

function look(event: PointerEvent) {
  pointer.x = MathUtils.clamp((event.clientX / window.innerWidth) * 2 - 1, -1, 1);
  pointer.y = MathUtils.clamp((event.clientY / window.innerHeight) * 2 - 1, -1, 1);
  pointer.until = performance.now() + 2300;
}

function scheduleBlink() {
  nextBlink = gsap.delayedCall(2.8 + Math.random() * 3, () => {
    if (sceneWeights.contact < 0.001 || pose.awake === 1) {
      gsap
        .timeline()
        .to(pose, { blink: 1, duration: 0.115, ease: "power2.inOut" })
        .to(pose, { blink: 0, duration: 0.17, ease: "power2.out" });
    }
    scheduleBlink();
  });
}

function init(body: SkinnedMesh) {
  const shape = body.morphTargetDictionary;
  const weights = body.morphTargetInfluences;
  if (!shape || !weights) throw new Error("Missing expression targets");
  const { blink, smile: smileIndex, browLeft, browRight } = shape;
  if (blink === undefined || smileIndex === undefined || browLeft === undefined || browRight === undefined) {
    throw new Error("Missing eyelid, mouth or eyebrow shape");
  }
  const eyes = ["eyeLeft", "eyeRight"].map((name) => {
    const bone = body.skeleton.getBoneByName(name);
    if (!bone) throw new Error("Missing " + name);
    return { bone, rest: bone.quaternion.clone() };
  });
  let yaw = 0,
    pitch = 0,
    smile = 0,
    brow = 0;
  update = () => {
    const t = gsap.ticker.time;
    const dt = Math.min(0.1, gsap.ticker.deltaRatio(60) / 60);
    const contact = sceneWeights.contact > 0.001;
    const awake = contact ? pose.awake : 1;
    const greeting = contact ? 0 : pose.greeting;
    const desk = !contact && sceneWeights.about < 0.1 && greeting < 0.1;
    const follow = !desk && performance.now() < pointer.until;
    // Small eye movements between fixations, with a downward bias at the desk.
    const x = follow ? pointer.x * 0.205 : desk ? 0.105 * Math.sin(t * 1.6) : 0.052 * Math.sin(1.7 * t);
    const y = follow ? pointer.y * 0.098 : desk ? 0.085 : 0.018 * Math.cos(1.3 * t);
    yaw = MathUtils.damp(yaw, x * awake, 14, dt);
    pitch = MathUtils.damp(pitch, y * awake, 14, dt);
    eyes.forEach(({ bone, rest }, i) => {
      rotation.set(pitch, yaw + (i ? -0.017 : 0.017), 0);
      bone.quaternion.copy(rest).multiply(delta.setFromEuler(rotation));
    });
    smile = MathUtils.damp(
      smile,
      awake * (contact ? 0.73 + 0.09 * Math.sin(t * 1.8) : desk ? 0.05 : 0.28 + 0.68 * greeting),
      6,
      dt,
    );
    brow = MathUtils.damp(brow, awake * (0.08 + 0.68 * greeting + (contact ? pose.lift : 0.08)), 9, dt);
    weights[blink] = 1 - awake * (1 - pose.blink);
    weights[smileIndex] = smile;
    weights[browLeft] = MathUtils.clamp(brow + awake * 0.07 * Math.sin(t * 2), 0, 1);
    weights[browRight] = MathUtils.clamp(0.84 * brow + awake * 0.065 * Math.sin(t * 2 + 0.65), 0, 1);
  };
  window.addEventListener("pointermove", look, { passive: true });
  window.addEventListener("pointerdown", look, { passive: true });
  gsap.ticker.add(update);
  scheduleBlink();
}

function wakeUp() {
  waking?.kill();
  waking = gsap
    .timeline()
    .to(pose, { awake: 1, duration: 0.2, ease: "power2.inOut" }, 0.36)
    .to(pose, { lift: 0.9, duration: 0.24 }, 0.4)
    .to(pose, { lift: 0.13, duration: 0.68 }, 0.72);
}

function wave() {
  return gsap
    .timeline()
    .to(pose, { greeting: 1, duration: 0.38, ease: "power2.out" }, 0.16)
    .to(pose, { greeting: 0, duration: 0.56 }, 2.4);
}

function destroy() {
  if (update) gsap.ticker.remove(update);
  window.removeEventListener("pointermove", look);
  window.removeEventListener("pointerdown", look);
  nextBlink?.kill();
  waking?.kill();
  gsap.killTweensOf(pose);
}
export const face = { init, destroy, wakeUp, wave };

