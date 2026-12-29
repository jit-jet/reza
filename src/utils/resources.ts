import { SRGBColorSpace, TextureLoader } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { sources } from "../sources";

const models = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const textures = new TextureLoader();
const items: Record<string, any> = {};

async function load(section: "intro" | "contact") {
  const selected = sources.filter(source => source.name.startsWith("contact-") === (section === "contact"));
  await Promise.all(selected.map(async source => {
    if (source.type === "gltfModel") {
      items[source.name] = await models.loadAsync(source.path);
    } else {
      const texture = await textures.loadAsync(source.path);
      texture.colorSpace = SRGBColorSpace;
      items[source.name] = texture;
    }
  }));
}

export const resources = { items, load };
