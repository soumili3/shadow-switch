import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export type ModelKey =
  | 'wanderer'
  | 'shadow_form'
  | 'specter'
  | 'boss_sovereign'
  | 'boss_obsidian_warden'
  | 'runestone'
  | 'checkpoint'
  | 'tree_ancient';

export type TextureKey = 'forest' | 'castle' | 'shadow' | 'citadel';

const MODEL_PATHS: Record<ModelKey, string> = {
  wanderer: 'assets/models/wanderer.glb',
  shadow_form: 'assets/models/shadow_form.glb',
  specter: 'assets/models/specter.glb',
  boss_sovereign: 'assets/models/boss_sovereign.glb',
  boss_obsidian_warden: 'assets/models/boss_obsidian_warden.glb',
  runestone: 'assets/models/runestone.glb',
  checkpoint: 'assets/models/checkpoint.glb',
  tree_ancient: 'assets/models/tree_ancient.glb',
};

const TEXTURE_PATHS: Record<TextureKey, string> = {
  forest: 'assets/textures/forest_ground.png',
  castle: 'assets/textures/castle_stone.png',
  shadow: 'assets/textures/shadow_stone.png',
  citadel: 'assets/textures/citadel_marble.png',
};

export class AssetBank {
  private models = new Map<ModelKey, THREE.Group>();
  private textures = new Map<TextureKey, THREE.Texture>();
  private loaded = false;

  async loadAll(maxAnisotropy = 4): Promise<void> {
    if (this.loaded) return;
    const gltfLoader = new GLTFLoader();
    const texLoader = new THREE.TextureLoader();

    const modelPromises = (Object.entries(MODEL_PATHS) as [ModelKey, string][]).map(
      async ([key, url]) => {
        try {
          const gltf = await gltfLoader.loadAsync(url);
          const root = gltf.scene;
          root.traverse((obj) => {
            if ((obj as THREE.Mesh).isMesh) {
              const mesh = obj as THREE.Mesh;
              mesh.castShadow = true;
              mesh.receiveShadow = true;
            }
          });
          // Normalize grounded y=0 via Box3
          const box = new THREE.Box3().setFromObject(root);
          if (Number.isFinite(box.min.y)) {
            root.position.y -= box.min.y;
          }
          const wrapper = new THREE.Group();
          wrapper.add(root);
          this.models.set(key, wrapper);
        } catch (err) {
          console.warn(`Failed to load model ${key}:`, err);
        }
      }
    );

    const texPromises = (Object.entries(TEXTURE_PATHS) as [TextureKey, string][]).map(
      async ([key, url]) => {
        try {
          const tex = await texLoader.loadAsync(url);
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.wrapS = THREE.RepeatWrapping;
          tex.wrapT = THREE.RepeatWrapping;
          tex.anisotropy = maxAnisotropy;
          this.textures.set(key, tex);
        } catch (err) {
          console.warn(`Failed to load texture ${key}:`, err);
        }
      }
    );

    await Promise.all([...modelPromises, ...texPromises]);
    this.loaded = true;
  }

  cloneModel(key: ModelKey, scale = 1): THREE.Group {
    const src = this.models.get(key);
    if (!src) {
      // Safe fallback group
      const g = new THREE.Group();
      const m = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.35, 1.0, 6, 12),
        new THREE.MeshStandardMaterial({ color: 0x6b7cff, roughness: 0.5 })
      );
      m.position.y = 0.85;
      m.castShadow = true;
      g.add(m);
      g.scale.setScalar(scale);
      return g;
    }
    const clone = src.clone(true);
    // Deep-clone materials so per-instance hit flashes / tints don't leak
    clone.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) => m.clone());
        } else if (mesh.material) {
          mesh.material = mesh.material.clone();
        }
      }
    });
    clone.scale.setScalar(scale);
    return clone;
  }

  getTexture(key: TextureKey, repeatX = 1, repeatY = 1): THREE.Texture | null {
    const base = this.textures.get(key);
    if (!base) return null;
    const t = base.clone();
    t.needsUpdate = true;
    t.repeat.set(repeatX, repeatY);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
}
