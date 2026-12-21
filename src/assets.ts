import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export type RideModels = {
  palms: THREE.Object3D[];
  bushes: THREE.Object3D[];
  rocks: THREE.Object3D[];
  grass: THREE.Object3D | null;
  taxi: THREE.Object3D | null;
  sedan: THREE.Object3D | null;
  van: THREE.Object3D | null;
  cone: THREE.Object3D | null;
};

const emptyModels = (): RideModels => ({
  palms: [],
  bushes: [],
  rocks: [],
  grass: null,
  taxi: null,
  sedan: null,
  van: null,
  cone: null,
});

let loaded: RideModels = emptyModels();

function assetUrl(folder: string, name: string) {
  const base = import.meta.env.BASE_URL || "./";
  return `${base}${folder}/${name}`;
}

function prepModel(root: THREE.Object3D) {
  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    node.castShadow = true;
    node.receiveShadow = true;
    const materials = Array.isArray(node.material) ? node.material : [node.material];
    for (const material of materials) {
      if (material instanceof THREE.MeshStandardMaterial) {
        material.envMapIntensity = 0.85;
        material.needsUpdate = true;
      }
    }
  });
  return root;
}

async function loadGlb(loader: GLTFLoader, name: string) {
  try {
    const gltf = await loader.loadAsync(assetUrl("models", name));
    return prepModel(gltf.scene);
  } catch {
    return null;
  }
}

export function rideModels() {
  return loaded;
}

export function cloneFitted(source: THREE.Object3D | null, height: number) {
  if (!source) return null;
  const clone = source.clone(true);
  clone.updateMatrixWorld(true);
  let box = new THREE.Box3().setFromObject(clone);
  let size = box.getSize(new THREE.Vector3());
  // Kenney cars are already Y-up and longer than they are tall. Only tip a model
  // upright when its height still lies on Z and Y is the thin axis.
  if (size.y < size.z * 0.42 && size.z > size.x) {
    clone.rotation.x = -Math.PI / 2;
    clone.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(clone);
    size = box.getSize(new THREE.Vector3());
  }
  const scale = height / Math.max(size.y, 0.001);
  clone.scale.setScalar(scale);
  clone.position.y -= box.min.y * scale;
  clone.updateMatrixWorld(true);
  clone.traverse((node) => {
    if (node instanceof THREE.Mesh) {
      node.castShadow = true;
      node.receiveShadow = true;
    }
  });
  return clone;
}

export async function loadRideModels() {
  const loader = new GLTFLoader();
  const [palmA, palmB, palmC, bushA, bushB, plant, rock, moss, grass, taxi, sedan, van, cone] = await Promise.all([
    loadGlb(loader, "PalmTree_1.glb"),
    loadGlb(loader, "PalmTree_2.glb"),
    loadGlb(loader, "PalmTree_3.glb"),
    loadGlb(loader, "Bush_1.glb"),
    loadGlb(loader, "Bush_2.glb"),
    loadGlb(loader, "Plant_5.glb"),
    loadGlb(loader, "Rock_3.glb"),
    loadGlb(loader, "Rock_Moss_2.glb"),
    loadGlb(loader, "Grass_2.glb"),
    loadGlb(loader, "taxi.glb"),
    loadGlb(loader, "sedan.glb"),
    loadGlb(loader, "van.glb"),
    loadGlb(loader, "cone.glb"),
  ]);
  loaded = {
    palms: [palmA, palmB, palmC].filter((item): item is THREE.Object3D => !!item),
    bushes: [bushA, bushB, plant].filter((item): item is THREE.Object3D => !!item),
    rocks: [rock, moss].filter((item): item is THREE.Object3D => !!item),
    grass,
    taxi,
    sedan,
    van,
    cone,
  };
  return loaded;
}
