import { avatar } from "./avatar";
import { avatarHologram } from "./avatar/hologram";
import { contact } from "./contact";
import { darkPlane } from "./dark-plane";
import { gridFloor } from "./grid-floor";
import { lab } from "./lab";
import { room } from "./room";
import { sleepingSprite } from "./contact/sleeping-sprite";
import { resources } from "../../utils/resources";

const init = () => {
  active = true;
  avatar.init();
  avatarHologram.init();
  darkPlane.init();
  gridFloor.init();
  lab.init();
  room.init();
  // The contact assets aren't visible until the end of the page.
  window.addEventListener("scroll", loadContact, { once: true, passive: true });
  if (window.scrollY > 0) loadContact();
};

let active = true;
const loadContact = async () => {
  window.removeEventListener("scroll", loadContact);
  try {
    await resources.load("contact");
    if (!active) return;
    contact.init();
    sleepingSprite.init();
  } catch (error) {
    console.error("Could not load contact scene", error);
  }
};

const destroy = () => {
  active = false;
  window.removeEventListener("scroll", loadContact);
  avatarHologram.destroy();
  avatar.destroy();
  contact.destroy();
  darkPlane.destroy();
  gridFloor.destroy();
  lab.destroy();
  room.destroy();
  sleepingSprite.destroy();
};

export const objects = { init, destroy };
