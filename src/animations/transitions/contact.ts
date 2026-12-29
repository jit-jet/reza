import gsap from "gsap";
import { sceneWeightsInOut } from "../scenes";
import { animations as avatarAnimations } from "../../three/objects/avatar/animations";
import { createMatchMedia } from "../utils/matchMedia";

let inTl: gsap.core.Timeline | null = null;
let outTl: gsap.core.Timeline | null = null;
let wakeUpMm: gsap.MatchMedia | null = null;

const setup = (contact: HTMLElement) => {
  // Preserve the original scroll cues. They were measured before the project
  // heading and 58px of text layout were present, in both languages.
  const cue = (edge: "top" | "bottom", viewport: string) => () => {
    const heading = document.querySelector<HTMLElement>(".projects-title-copy");
    const lead = (heading?.offsetHeight ?? 0) + 58;
    return `${edge}-=${lead}px ${viewport}`;
  };
  inTl = gsap.timeline({
    scrollTrigger: {
      trigger: contact,
      start: cue("top", "bottom"),
      end: cue("bottom", "bottom"),
      scrub: true,
    },
  });

  inTl.fromTo(sceneWeightsInOut.contact, { in: 0 }, { in: 1, duration: 1, ease: "none" }, 0);

  outTl = gsap.timeline({
    scrollTrigger: {
      trigger: contact,
      start: cue("bottom", "bottom"),
      end: cue("bottom", "top"),
      scrub: true,
    },
  });
  outTl.fromTo(sceneWeightsInOut.contact, { out: 0 }, { out: 1, duration: 1, ease: "none" }, 0);

  /**  wakeUpTrigger = ScrollTrigger.create({
    trigger: contact,
    start: "center 75%",
    onEnter: () => {
      gsap.delayedCall(0.25, () => {
        avatarAnimations.wakeUp();
      });
    },
  }); */
  wakeUpMm = createMatchMedia((_context, { isMobile }) => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: contact,
        start: cue("top", isMobile ? "10%" : "15%"),
      },
    });
    tl.call(avatarAnimations.wakeUp, [0.25]);
  });
};

const destroy = () => {
  if (inTl) {
    inTl.kill();
    inTl = null;
  }
  if (outTl) {
    outTl.kill();
    outTl = null;
  }
  if (wakeUpMm) {
    wakeUpMm.kill();
    wakeUpMm = null;
  }
};

export const contact = { setup, destroy };
