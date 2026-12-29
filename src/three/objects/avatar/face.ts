import gsap from "gsap";
import { Euler, MathUtils, Quaternion, Vector3, type SkinnedMesh } from "three";
import { camera } from "../../core/camera";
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
  nextBlink = gsap.delayedCall(2.2 + Math.random() * 2.5, () => {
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
  const head = body.skeleton.getBoneByName("headBone");
  if (!head) throw new Error("Missing head bone");
  const target = new Vector3();
  const direction = new Vector3();
  const eyes = ["eyeLeft", "eyeRight"].map((name) => {
    const bone = body.skeleton.getBoneByName(name);
    if (!bone) throw new Error("Missing " + name);
    return { bone, rest: bone.quaternion.clone(), inverse: bone.quaternion.clone().invert(), yaw: 0, pitch: 0 };
  });
  let smile = 0,
    brow = 0;
  update = () => {
    const t = gsap.ticker.time;
    const dt = Math.min(0.1, gsap.ticker.deltaRatio(60) / 60);
    const contact = sceneWeights.contact > 0.001;
    const awake = contact ? pose.awake : 1;
    const greeting = contact ? 0 : pose.greeting;
    const desk = !contact && sceneWeights.about < 0.1 && greeting < 0.1;
    const facingCamera = contact || sceneWeights.about > 0.1;
    const follow = !desk && !facingCamera && performance.now() < pointer.until;
    const x = follow ? pointer.x * 0.24 : desk ? 0.125 * Math.sin(t * 1.9) : 0.062 * Math.sin(2.1 * t);
    const y = follow ? pointer.y * 0.115 : desk ? 0.085 : 0.023 * Math.cos(1.65 * t);
    if (facingCamera) head.worldToLocal(camera.instance.getWorldPosition(target));
    eyes.forEach((eye, i) => {
      const { bone, rest, inverse } = eye;
      let yaw = x + (i ? -0.017 : 0.017);
      let pitch = y;
      if (facingCamera) {
        // Aim each eye from its own pivot, allowing for the animated head pose.
        direction.subVectors(target, bone.position).applyQuaternion(inverse);
        yaw = MathUtils.clamp(Math.atan2(direction.x, direction.z), -0.35, 0.35) + x * 0.45;
        pitch = MathUtils.clamp(-Math.atan2(direction.y, Math.hypot(direction.x, direction.z)), -0.35, 0.35) + y;
      }
      eye.yaw = MathUtils.damp(eye.yaw, yaw * awake, 14, dt);
      eye.pitch = MathUtils.damp(eye.pitch, pitch * awake, 14, dt);
      rotation.set(eye.pitch, eye.yaw, 0);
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

