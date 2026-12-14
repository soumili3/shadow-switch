var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../home/sandbox/node_modules/eventemitter3/index.js
var require_eventemitter3 = __commonJS({
  "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
    "use strict";
    var has = Object.prototype.hasOwnProperty;
    var prefix = "~";
    function Events() {
    }
    if (Object.create) {
      Events.prototype = /* @__PURE__ */ Object.create(null);
      if (!new Events().__proto__) prefix = false;
    }
    function EE(fn, context, once) {
      this.fn = fn;
      this.context = context;
      this.once = once || false;
    }
    function addListener(emitter, event, fn, context, once) {
      if (typeof fn !== "function") {
        throw new TypeError("The listener must be a function");
      }
      var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
      if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
      else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
      else emitter._events[evt] = [emitter._events[evt], listener];
      return emitter;
    }
    function clearEvent(emitter, evt) {
      if (--emitter._eventsCount === 0) emitter._events = new Events();
      else delete emitter._events[evt];
    }
    function EventEmitter2() {
      this._events = new Events();
      this._eventsCount = 0;
    }
    EventEmitter2.prototype.eventNames = function eventNames() {
      var names = [], events, name;
      if (this._eventsCount === 0) return names;
      for (name in events = this._events) {
        if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
      }
      if (Object.getOwnPropertySymbols) {
        return names.concat(Object.getOwnPropertySymbols(events));
      }
      return names;
    };
    EventEmitter2.prototype.listeners = function listeners(event) {
      var evt = prefix ? prefix + event : event, handlers = this._events[evt];
      if (!handlers) return [];
      if (handlers.fn) return [handlers.fn];
      for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
        ee[i] = handlers[i].fn;
      }
      return ee;
    };
    EventEmitter2.prototype.listenerCount = function listenerCount(event) {
      var evt = prefix ? prefix + event : event, listeners = this._events[evt];
      if (!listeners) return 0;
      if (listeners.fn) return 1;
      return listeners.length;
    };
    EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
      var evt = prefix ? prefix + event : event;
      if (!this._events[evt]) return false;
      var listeners = this._events[evt], len = arguments.length, args, i;
      if (listeners.fn) {
        if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
        switch (len) {
          case 1:
            return listeners.fn.call(listeners.context), true;
          case 2:
            return listeners.fn.call(listeners.context, a1), true;
          case 3:
            return listeners.fn.call(listeners.context, a1, a2), true;
          case 4:
            return listeners.fn.call(listeners.context, a1, a2, a3), true;
          case 5:
            return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
          case 6:
            return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
        }
        for (i = 1, args = new Array(len - 1); i < len; i++) {
          args[i - 1] = arguments[i];
        }
        listeners.fn.apply(listeners.context, args);
      } else {
        var length = listeners.length, j;
        for (i = 0; i < length; i++) {
          if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
          switch (len) {
            case 1:
              listeners[i].fn.call(listeners[i].context);
              break;
            case 2:
              listeners[i].fn.call(listeners[i].context, a1);
              break;
            case 3:
              listeners[i].fn.call(listeners[i].context, a1, a2);
              break;
            case 4:
              listeners[i].fn.call(listeners[i].context, a1, a2, a3);
              break;
            default:
              if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                args[j - 1] = arguments[j];
              }
              listeners[i].fn.apply(listeners[i].context, args);
          }
        }
      }
      return true;
    };
    EventEmitter2.prototype.on = function on(event, fn, context) {
      return addListener(this, event, fn, context, false);
    };
    EventEmitter2.prototype.once = function once(event, fn, context) {
      return addListener(this, event, fn, context, true);
    };
    EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
      var evt = prefix ? prefix + event : event;
      if (!this._events[evt]) return this;
      if (!fn) {
        clearEvent(this, evt);
        return this;
      }
      var listeners = this._events[evt];
      if (listeners.fn) {
        if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
          clearEvent(this, evt);
        }
      } else {
        for (var i = 0, events = [], length = listeners.length; i < length; i++) {
          if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
            events.push(listeners[i]);
          }
        }
        if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
        else clearEvent(this, evt);
      }
      return this;
    };
    EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
      var evt;
      if (event) {
        evt = prefix ? prefix + event : event;
        if (this._events[evt]) clearEvent(this, evt);
      } else {
        this._events = new Events();
        this._eventsCount = 0;
      }
      return this;
    };
    EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
    EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
    EventEmitter2.prefixed = prefix;
    EventEmitter2.EventEmitter = EventEmitter2;
    if ("undefined" !== typeof module) {
      module.exports = EventEmitter2;
    }
  }
});

// src/assets.ts
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
var MODEL_PATHS = {
  wanderer: "assets/models/wanderer.glb",
  shadow_form: "assets/models/shadow_form.glb",
  specter: "assets/models/specter.glb",
  boss_sovereign: "assets/models/boss_sovereign.glb",
  boss_obsidian_warden: "assets/models/boss_obsidian_warden.glb",
  runestone: "assets/models/runestone.glb",
  checkpoint: "assets/models/checkpoint.glb",
  tree_ancient: "assets/models/tree_ancient.glb"
};
var TEXTURE_PATHS = {
  forest: "assets/textures/forest_ground.png",
  castle: "assets/textures/castle_stone.png",
  shadow: "assets/textures/shadow_stone.png",
  citadel: "assets/textures/citadel_marble.png"
};
var AssetBank = class {
  models = /* @__PURE__ */ new Map();
  textures = /* @__PURE__ */ new Map();
  loaded = false;
  async loadAll(maxAnisotropy = 4) {
    if (this.loaded) return;
    const gltfLoader = new GLTFLoader();
    const texLoader = new THREE.TextureLoader();
    const modelPromises = Object.entries(MODEL_PATHS).map(
      async ([key, url]) => {
        try {
          const gltf = await gltfLoader.loadAsync(url);
          const root = gltf.scene;
          root.traverse((obj) => {
            if (obj.isMesh) {
              const mesh = obj;
              mesh.castShadow = true;
              mesh.receiveShadow = true;
            }
          });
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
    const texPromises = Object.entries(TEXTURE_PATHS).map(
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
  cloneModel(key, scale = 1) {
    const src = this.models.get(key);
    if (!src) {
      const g = new THREE.Group();
      const m = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.35, 1, 6, 12),
        new THREE.MeshStandardMaterial({ color: 7044351, roughness: 0.5 })
      );
      m.position.y = 0.85;
      m.castShadow = true;
      g.add(m);
      g.scale.setScalar(scale);
      return g;
    }
    const clone = src.clone(true);
    clone.traverse((obj) => {
      if (obj.isMesh) {
        const mesh = obj;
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
  getTexture(key, repeatX = 1, repeatY = 1) {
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
};

// src/audio.ts
var SFX_FILES = {
  step: "assets/audio/sfx_step.wav",
  jump: "assets/audio/sfx_jump.wav",
  shadow_switch: "assets/audio/sfx_shadow_switch.wav",
  recall: "assets/audio/sfx_recall.wav",
  dash: "assets/audio/sfx_dash.wav",
  switch: "assets/audio/sfx_switch.wav",
  coin: "assets/audio/sfx_coin.wav",
  runestone: "assets/audio/sfx_runestone.wav",
  hit: "assets/audio/sfx_hit.wav",
  victory: "assets/audio/sfx_victory.wav",
  shield_break: "assets/audio/sfx_shield_break.wav",
  shield_block: "assets/audio/sfx_shield_block.wav",
  minion_summon: "assets/audio/sfx_minion_summon.wav"
};
var AudioEngine = class {
  ctx = null;
  sfxGain = null;
  buffers = /* @__PURE__ */ new Map();
  bgmEl = null;
  unlocked = false;
  loadingStarted = false;
  musicVolume = 0.55;
  sfxVolume = 0.8;
  muted = false;
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        this.ctx = new AC();
        this.sfxGain = this.ctx.createGain();
        this.sfxGain.connect(this.ctx.destination);
        this.applyVolumes();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {
      });
    }
    if (!this.bgmEl) {
      this.bgmEl = new Audio("assets/audio/bgm_adventure.mp3");
      this.bgmEl.loop = true;
      this.bgmEl.preload = "auto";
      this.applyVolumes();
    }
    if (!this.unlocked) {
      this.unlocked = true;
      this.bgmEl.play().catch(() => {
      });
    }
    if (!this.loadingStarted && this.ctx) {
      this.loadingStarted = true;
      this.preloadSfx();
    }
  }
  async preloadSfx() {
    if (!this.ctx) return;
    const entries = Object.entries(SFX_FILES);
    await Promise.all(
      entries.map(async ([name, url]) => {
        try {
          const resp = await fetch(url);
          if (!resp.ok) return;
          const buf = await resp.arrayBuffer();
          if (this.ctx) {
            const decoded = await this.ctx.decodeAudioData(buf);
            this.buffers.set(name, decoded);
          }
        } catch {
        }
      })
    );
  }
  applyVolumes() {
    const mVol = this.muted ? 0 : this.musicVolume;
    const sVol = this.muted ? 0 : this.sfxVolume;
    if (this.bgmEl) {
      this.bgmEl.volume = Math.max(0, Math.min(1, mVol * 0.65));
    }
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setValueAtTime(sVol, this.ctx.currentTime);
    }
  }
  setSettings(musicVolume, sfxVolume, muted) {
    this.musicVolume = musicVolume;
    this.sfxVolume = sfxVolume;
    this.muted = muted;
    this.applyVolumes();
  }
  play(name, volume = 1, pitchJitter = 0.06) {
    if (this.muted || !this.ctx || !this.sfxGain) return;
    const buf = this.buffers.get(name);
    if (!buf) return;
    try {
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = 1 + (Math.random() * 2 - 1) * pitchJitter;
      const g = this.ctx.createGain();
      g.gain.value = volume;
      src.connect(g);
      g.connect(this.sfxGain);
      src.start();
    } catch {
    }
  }
};

// src/game.ts
import * as THREE2 from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

// ../home/sandbox/node_modules/eventemitter3/index.mjs
var import_index = __toESM(require_eventemitter3(), 1);
var eventemitter3_default = import_index.default;

// src/levels.ts
var LEVELS = [
  // =========================================================================
  // 0. TUTORIAL — AWAKENING GLADE
  // =========================================================================
  {
    index: 0,
    id: "tutorial",
    name: "Awakening Glade",
    subtitle: "Tutorial",
    theme: "tutorial",
    description: "Learn to move, jump, detach your shadow through iron gates, and awaken the first portal.",
    spawn: { x: 0, y: 0.1, z: 12 },
    portal: { x: 0, y: 0, z: -28 },
    skyTop: 1452088,
    skyBottom: 3893868,
    fogColor: 2508878,
    fogNear: 26,
    fogFar: 95,
    hemiSky: 10348255,
    hemiGround: 2374444,
    hemiIntensity: 1.55,
    dirColor: 16771514,
    dirIntensity: 2.6,
    groundTexture: "forest",
    objective: "Detach your Shadow (F), slip through the iron gate, and step on the rune switch",
    tutorialHints: [
      "Move with WASD or Arrow Keys. Press Space to Jump over the stone terrace.",
      "Collect the glowing Runestone to permanently expand your Shadow Tether!",
      "Press F (or Tab) to detach your Shadow. Shadows can pass straight through Iron Shadow-Gates!"
    ],
    platforms: [
      // Starting glade
      { id: "tut_start", x: 0, y: -1, z: 10, w: 16, h: 2, d: 14, kind: "ground" },
      // Jumpable mossy step
      { id: "tut_step", x: 0, y: -0.4, z: -1, w: 12, h: 2.2, d: 8, kind: "ground" },
      // Courtyard before gate
      { id: "tut_mid", x: 0, y: -1, z: -11, w: 18, h: 2, d: 12, kind: "ground" },
      // Side chamber behind Iron Shadow-Gate (Shadow slips through!)
      { id: "tut_side", x: 11, y: -1, z: -11, w: 8, h: 2, d: 10, kind: "ground" },
      // Iron Shadow-Gate blocking Wanderer on east side (Shadow passes through!)
      { id: "tut_sgate", x: 7.2, y: 1.5, z: -11, w: 0.5, h: 3.2, d: 8, kind: "shadowGate" },
      // Side walls framing shadow chamber
      { id: "tut_w1", x: 11, y: 1.5, z: -16, w: 8, h: 3.2, d: 0.7, kind: "wall" },
      { id: "tut_w2", x: 11, y: 1.5, z: -6, w: 8, h: 3.2, d: 0.7, kind: "wall" },
      { id: "tut_w3", x: 15, y: 1.5, z: -11, w: 0.7, h: 3.2, d: 10, kind: "wall" },
      // Main sealed gate (opens when switch tut_sw1 is activated)
      { id: "tut_main_gate", x: 0, y: 1.8, z: -17.2, w: 7, h: 3.6, d: 0.8, kind: "lockedDoor", switchIds: ["tut_sw1"] },
      // Bridge & portal terrace
      { id: "tut_bridge", x: 0, y: -1, z: -22, w: 6, h: 2, d: 10, kind: "bridge" },
      { id: "tut_end", x: 0, y: -1, z: -29, w: 14, h: 2, d: 10, kind: "ground" }
    ],
    switches: [
      { id: "tut_sw1", x: 11.5, y: 0, z: -11, kind: "plate", label: "Gate Switch" }
    ],
    collectibles: [
      { id: "tut_c1", x: 0, y: 1.5, z: 5, kind: "coin" },
      { id: "tut_c2", x: 0, y: 1.9, z: -1, kind: "coin" },
      { id: "tut_c3", x: -3.5, y: 1.1, z: -11, kind: "coin" },
      { id: "tut_rune1", x: -5.5, y: 0, z: -11, kind: "runestone" },
      { id: "tut_c4", x: 0, y: 1.1, z: -22, kind: "coin" }
    ],
    checkpoints: [
      { id: "tut_cp1", x: -5, y: 0, z: -7 }
    ],
    enemies: [],
    props: [
      { kind: "tree", x: -7, y: 0, z: 13, scale: 1.1 },
      { kind: "tree", x: 7, y: 0, z: 12, scale: 1 },
      { kind: "tree", x: -8, y: 0, z: -14, scale: 1.2 },
      { kind: "tree", x: -6, y: 0, z: -31, scale: 1.15 },
      { kind: "tree", x: 6, y: 0, z: -31, scale: 1.05 },
      { kind: "torch", x: -4.2, y: 0, z: -17 },
      { kind: "torch", x: 4.2, y: 0, z: -17 }
    ]
  },
  // =========================================================================
  // 1. WORLD 1 — FORGOTTEN FOREST
  // =========================================================================
  {
    index: 1,
    id: "forgotten_forest",
    name: "Forgotten Forest",
    subtitle: "World I",
    theme: "forest",
    description: "Ancient glowing groves, mossy ruins, patrolling forest specters, and dual shadow switches.",
    spawn: { x: 0, y: 0.1, z: 18 },
    portal: { x: 0, y: 0, z: -42 },
    portalRequiresKey: true,
    skyTop: 1057836,
    skyBottom: 2973266,
    fogColor: 1982522,
    fogNear: 24,
    fogFar: 98,
    hemiSky: 9368264,
    hemiGround: 2045476,
    hemiIntensity: 1.5,
    dirColor: 16770216,
    dirIntensity: 2.5,
    groundTexture: "forest",
    objective: "Activate both forest ruin switches, claim the Golden Key, and unlock the portal",
    platforms: [
      { id: "f_start", x: 0, y: -1, z: 16, w: 16, h: 2, d: 14, kind: "ground" },
      { id: "f_path1", x: 0, y: -1, z: 3, w: 12, h: 2, d: 14, kind: "ground" },
      // West ruin alcove (behind Shadow Gate)
      { id: "f_west", x: -12, y: -1, z: 1, w: 10, h: 2, d: 10, kind: "ground" },
      { id: "f_sgate_w", x: -6.5, y: 1.6, z: 1, w: 0.5, h: 3.2, d: 8, kind: "shadowGate" },
      // East raised ruin with Runestone
      { id: "f_east_step", x: 8, y: -0.3, z: 3, w: 4, h: 2.2, d: 4, kind: "ground" },
      { id: "f_east_top", x: 13, y: 0.3, z: 1, w: 7, h: 2.4, d: 8, kind: "ground" },
      // Central sanctuary
      { id: "f_mid", x: 0, y: -1, z: -14, w: 20, h: 2, d: 20, kind: "ground" },
      // Ruin gate requiring both switches
      { id: "f_gate", x: 0, y: 2, z: -24.5, w: 8, h: 4, d: 0.9, kind: "lockedDoor", switchIds: ["f_sw1", "f_sw2"] },
      // Final grove bridge & portal platform
      { id: "f_bridge", x: 0, y: -1, z: -31, w: 8, h: 2, d: 14, kind: "bridge" },
      { id: "f_end", x: 0, y: -1, z: -42, w: 16, h: 2, d: 12, kind: "ground" }
    ],
    switches: [
      { id: "f_sw1", x: -12.5, y: 0, z: 1, kind: "plate", label: "Moss Switch" },
      { id: "f_sw2", x: 6.5, y: 0, z: -14, kind: "crystal", label: "Sun Crystal" }
    ],
    collectibles: [
      { id: "f_c1", x: 0, y: 1.1, z: 9, kind: "coin" },
      { id: "f_c2", x: -11, y: 1.1, z: -1, kind: "coin" },
      { id: "f_rune", x: 13.5, y: 1.5, z: 1, kind: "runestone" },
      { id: "f_key", x: -6.5, y: 1.2, z: -18, kind: "key" },
      { id: "f_tres", x: 8, y: 1, z: -21, kind: "treasure" },
      { id: "f_c3", x: 0, y: 1.1, z: -31, kind: "coin" }
    ],
    checkpoints: [
      { id: "f_cp1", x: 0, y: 0, z: -7 }
    ],
    enemies: [
      {
        id: "f_spec1",
        x: -3,
        y: 0,
        z: -14,
        patrol: [{ x: -6, y: 0, z: -14 }, { x: 4, y: 0, z: -14 }],
        speed: 3.4,
        hp: 40,
        kind: "specter"
      },
      {
        id: "f_spec2",
        x: 2,
        y: 0,
        z: -33,
        patrol: [{ x: -3, y: 0, z: -33 }, { x: 3, y: 0, z: -33 }],
        speed: 3.8,
        hp: 45,
        kind: "specter"
      }
    ],
    props: [
      { kind: "tree", x: -7.5, y: 0, z: 17, scale: 1.2 },
      { kind: "tree", x: 7.5, y: 0, z: 15, scale: 1.1 },
      { kind: "tree", x: -8.5, y: 0, z: -10, scale: 1.25 },
      { kind: "tree", x: 8.5, y: 0, z: -10, scale: 1.15 },
      { kind: "tree", x: -7, y: 0, z: -45, scale: 1.2 },
      { kind: "tree", x: 7, y: 0, z: -45, scale: 1.1 },
      { kind: "torch", x: -4.8, y: 0, z: -24 },
      { kind: "torch", x: 4.8, y: 0, z: -24 }
    ]
  },
  // =========================================================================
  // 2. WORLD 2 — DARK CASTLE (Boss: Obsidian Warden)
  // =========================================================================
  {
    index: 2,
    id: "dark_castle",
    name: "Dark Castle",
    subtitle: "World II",
    theme: "castle",
    description: "Torchlit battlements, iron portcullises, and the Obsidian Warden guarding the inner sanctum.",
    spawn: { x: 0, y: 0.1, z: 20 },
    portal: { x: 0, y: 0, z: -46.5 },
    portalRequiresBoss: true,
    skyTop: 1118758,
    skyBottom: 3089735,
    fogColor: 2103859,
    fogNear: 24,
    fogFar: 98,
    hemiSky: 10069736,
    hemiGround: 3154485,
    hemiIntensity: 1.48,
    dirColor: 16762504,
    dirIntensity: 2.35,
    groundTexture: "castle",
    objective: "Breach the portcullis with your Shadow and shatter the Obsidian Warden's barrier",
    platforms: [
      { id: "c_start", x: 0, y: -1, z: 18, w: 14, h: 2, d: 14, kind: "ground" },
      { id: "c_hall", x: 0, y: -1, z: 3, w: 16, h: 2, d: 16, kind: "ground" },
      // East guardroom behind iron portcullis
      { id: "c_guard", x: 12, y: -1, z: 3, w: 8, h: 2, d: 10, kind: "ground" },
      { id: "c_sgate", x: 7.6, y: 1.8, z: 3, w: 0.5, h: 3.6, d: 8, kind: "shadowGate" },
      // Main castle gate
      { id: "c_door", x: 0, y: 2, z: -5.5, w: 8, h: 4, d: 0.9, kind: "lockedDoor", switchIds: ["c_sw1"] },
      // Bridge to Boss Arena
      { id: "c_bridge", x: 0, y: -1, z: -12, w: 8, h: 2, d: 12, kind: "bridge" },
      // Grand Boss Courtyard (x: -13..13, z: -43..-17)
      { id: "c_arena", x: 0, y: -1, z: -30, w: 26, h: 2, d: 26, kind: "ground" },
      // West Shadow-Gate Sigil Alcove
      { id: "c_alcove_w", x: -16.5, y: -1, z: -30, w: 7, h: 2, d: 9, kind: "ground" },
      { id: "c_boss_sg_w", x: -12.9, y: 1.8, z: -30, w: 0.5, h: 3.6, d: 7.6, kind: "shadowGate" },
      { id: "c_wall_ln", x: -13, y: 1.5, z: -38.5, w: 1.2, h: 3, d: 9, kind: "wall" },
      { id: "c_wall_ls", x: -13, y: 1.5, z: -21.5, w: 1.2, h: 3, d: 9, kind: "wall" },
      { id: "c_alcove_w_back", x: -20, y: 1.5, z: -30, w: 0.9, h: 3, d: 9.6, kind: "wall" },
      { id: "c_alcove_w_n", x: -16.5, y: 1.5, z: -34.5, w: 7.4, h: 3, d: 0.8, kind: "wall" },
      { id: "c_alcove_w_s", x: -16.5, y: 1.5, z: -25.5, w: 7.4, h: 3, d: 0.8, kind: "wall" },
      // East Shadow-Gate Sigil Alcove
      { id: "c_alcove_e", x: 16.5, y: -1, z: -30, w: 7, h: 2, d: 9, kind: "ground" },
      { id: "c_boss_sg_e", x: 12.9, y: 1.8, z: -30, w: 0.5, h: 3.6, d: 7.6, kind: "shadowGate" },
      { id: "c_wall_rn", x: 13, y: 1.5, z: -38.5, w: 1.2, h: 3, d: 9, kind: "wall" },
      { id: "c_wall_rs", x: 13, y: 1.5, z: -21.5, w: 1.2, h: 3, d: 9, kind: "wall" },
      { id: "c_alcove_e_back", x: 20, y: 1.5, z: -30, w: 0.9, h: 3, d: 9.6, kind: "wall" },
      { id: "c_alcove_e_n", x: 16.5, y: 1.5, z: -34.5, w: 7.4, h: 3, d: 0.8, kind: "wall" },
      { id: "c_alcove_e_s", x: 16.5, y: 1.5, z: -25.5, w: 7.4, h: 3, d: 0.8, kind: "wall" },
      // Portal terrace behind arena
      { id: "c_end", x: 0, y: -1, z: -47, w: 12, h: 2, d: 9, kind: "ground" }
    ],
    switches: [
      { id: "c_sw1", x: 12.5, y: 0, z: 3, kind: "plate", label: "Portcullis Lever" },
      // Boss Arena Shadow-Reactive Sigil Pedestals
      { id: "c_sigil_w", x: -16.2, y: 0, z: -30, kind: "bossSigil", shadowOnly: true, label: "West Shadow Sigil" },
      { id: "c_sigil_e", x: 16.2, y: 0, z: -30, kind: "bossSigil", shadowOnly: true, label: "East Shadow Sigil" },
      { id: "c_sigil_n", x: 0, y: 0, z: -40.5, kind: "bossSigil", label: "North Sanctum Sigil" }
    ],
    collectibles: [
      { id: "c_c1", x: 0, y: 1.1, z: 10, kind: "coin" },
      { id: "c_rune", x: -6, y: 0, z: 3, kind: "runestone" },
      { id: "c_c2", x: 12, y: 1.1, z: 0, kind: "coin" },
      { id: "c_tres", x: -10, y: 1, z: -22, kind: "treasure" },
      { id: "c_c3", x: 10, y: 1.1, z: -22, kind: "coin" }
    ],
    checkpoints: [
      { id: "c_cp1", x: -3, y: 0, z: -12 }
    ],
    enemies: [
      {
        id: "c_spec1",
        x: 0,
        y: 0,
        z: 3,
        patrol: [{ x: -5, y: 0, z: 5 }, { x: 4, y: 0, z: 1 }],
        speed: 3.8,
        hp: 50,
        kind: "specter"
      }
    ],
    boss: {
      id: "obsidian_warden",
      name: "Obsidian Warden",
      x: 0,
      y: 0,
      z: -31,
      hp: 180,
      arenaRadius: 12.2,
      color: 11032063,
      modelKey: "boss_obsidian_warden",
      hasShieldMechanic: true,
      sigilsPerPhase: [2, 3],
      summonsMinions: true
    },
    props: [
      { kind: "torch", x: -5.5, y: 0, z: 12 },
      { kind: "torch", x: 5.5, y: 0, z: 12 },
      { kind: "torch", x: -5, y: 0, z: -5 },
      { kind: "torch", x: 5, y: 0, z: -5 },
      { kind: "torch", x: -10, y: 0, z: -20 },
      { kind: "torch", x: 10, y: 0, z: -20 },
      { kind: "torch", x: -10, y: 0, z: -40 },
      { kind: "torch", x: 10, y: 0, z: -40 },
      { kind: "pillar", x: -8, y: 0, z: -24 },
      { kind: "pillar", x: 8, y: 0, z: -24 },
      { kind: "pillar", x: -8, y: 0, z: -36 },
      { kind: "pillar", x: 8, y: 0, z: -36 }
    ]
  },
  // =========================================================================
  // 3. WORLD 3 — UNDERGROUND CITY
  // =========================================================================
  {
    index: 3,
    id: "underground_city",
    name: "Underground City",
    subtitle: "World III",
    theme: "underground",
    description: "Bioluminescent crystal aqueducts, triple resonance-crystal puzzles, and lurking shadow stalkers.",
    spawn: { x: 0, y: 0.1, z: 18 },
    portal: { x: 0, y: 0, z: -42 },
    skyTop: 662574,
    skyBottom: 1459294,
    fogColor: 994626,
    fogNear: 22,
    fogFar: 94,
    hemiSky: 7137535,
    hemiGround: 1711676,
    hemiIntensity: 1.5,
    dirColor: 10088703,
    dirIntensity: 2.2,
    groundTexture: "shadow",
    objective: "Activate all 3 Resonance Crystals across the subterranean aqueducts",
    platforms: [
      { id: "u_start", x: 0, y: -1, z: 16, w: 14, h: 2, d: 12, kind: "ground" },
      { id: "u_plaza", x: 0, y: -1, z: 0, w: 20, h: 2, d: 20, kind: "ground" },
      // West crystal island (reachable by shadow or jump)
      { id: "u_west", x: -15, y: -0.6, z: 0, w: 8, h: 2.2, d: 10, kind: "ground" },
      { id: "u_bridge_w", x: -10.5, y: -0.8, z: 0, w: 3, h: 1.8, d: 3.5, kind: "bridge" },
      // East crystal vault behind Shadow-Gate
      { id: "u_east", x: 14.5, y: -1, z: 0, w: 9, h: 2, d: 10, kind: "ground" },
      { id: "u_sgate_e", x: 9.8, y: 1.8, z: 0, w: 0.5, h: 3.6, d: 8, kind: "shadowGate" },
      // Northern aqueduct
      { id: "u_north", x: 0, y: -1, z: -19, w: 16, h: 2, d: 16, kind: "ground" },
      // Sealed energy gate requiring all 3 crystals
      { id: "u_gate", x: 0, y: 2, z: -27.5, w: 8, h: 4, d: 0.9, kind: "lockedDoor", switchIds: ["u_cry1", "u_cry2", "u_cry3"] },
      { id: "u_bridge_n", x: 0, y: -1, z: -33, w: 7, h: 2, d: 10, kind: "bridge" },
      { id: "u_end", x: 0, y: -1, z: -42, w: 14, h: 2, d: 10, kind: "ground" }
    ],
    switches: [
      { id: "u_cry1", x: -15.5, y: 0.5, z: 0, kind: "crystal", label: "West Crystal" },
      { id: "u_cry2", x: 15, y: 0, z: 0, kind: "crystal", label: "East Crystal" },
      { id: "u_cry3", x: 0, y: 0, z: -21, kind: "crystal", label: "North Crystal" }
    ],
    collectibles: [
      { id: "u_c1", x: 0, y: 1.1, z: 8, kind: "coin" },
      { id: "u_rune", x: -15, y: 0.5, z: -3.5, kind: "runestone" },
      { id: "u_c2", x: 14, y: 1.1, z: 3, kind: "coin" },
      { id: "u_tres", x: 6, y: 1, z: -22, kind: "treasure" },
      { id: "u_c3", x: 0, y: 1.1, z: -34, kind: "coin" }
    ],
    checkpoints: [
      { id: "u_cp1", x: -5, y: 0, z: -13 }
    ],
    enemies: [
      {
        id: "u_st1",
        x: 0,
        y: 0,
        z: 0,
        patrol: [{ x: -6, y: 0, z: -4 }, { x: 6, y: 0, z: 4 }],
        speed: 4.2,
        hp: 55,
        kind: "stalker"
      },
      {
        id: "u_st2",
        x: 3,
        y: 0,
        z: -19,
        patrol: [{ x: -5, y: 0, z: -19 }, { x: 5, y: 0, z: -19 }],
        speed: 4.4,
        hp: 60,
        kind: "stalker"
      }
    ],
    props: [
      { kind: "crystal", x: -6, y: 0, z: 14, scale: 1.4 },
      { kind: "crystal", x: 6, y: 0, z: 14, scale: 1.2 },
      { kind: "crystal", x: -8, y: 0, z: -8, scale: 1.5 },
      { kind: "crystal", x: 8, y: 0, z: -8, scale: 1.3 },
      { kind: "crystal", x: -6, y: 0, z: -44, scale: 1.5 },
      { kind: "crystal", x: 6, y: 0, z: -44, scale: 1.5 }
    ]
  },
  // =========================================================================
  // 4. WORLD 4 — SHADOW DIMENSION
  // =========================================================================
  {
    index: 4,
    id: "shadow_dimension",
    name: "Shadow Dimension",
    subtitle: "World IV",
    theme: "shadow",
    description: "Floating obsidian islands over the abyss. Stretch your tether carefully while Void Specters hunt.",
    spawn: { x: 0, y: 0.1, z: 20 },
    portal: { x: 0, y: 0, z: -46 },
    skyTop: 1444654,
    skyBottom: 3872870,
    fogColor: 2494534,
    fogNear: 24,
    fogFar: 105,
    hemiSky: 12752639,
    hemiGround: 2626368,
    hemiIntensity: 1.48,
    dirColor: 14267391,
    dirIntensity: 2.3,
    groundTexture: "shadow",
    objective: "Collect Runestones to stretch across the void islands and open the Rift Gate",
    platforms: [
      { id: "s_start", x: 0, y: -1, z: 18, w: 14, h: 2, d: 12, kind: "ground" },
      // Floating stepping stones
      { id: "s_step1", x: 0, y: -0.7, z: 8, w: 6, h: 2, d: 5, kind: "bridge" },
      { id: "s_mid", x: 0, y: -1, z: -4, w: 18, h: 2, d: 14, kind: "ground" },
      // Floating left void island (Switch 1 - stretch shadow across gap!)
      { id: "s_isl_l", x: -15, y: -0.8, z: -4, w: 8, h: 2, d: 8, kind: "ground" },
      // Floating right void island (Switch 2 behind shadow gate)
      { id: "s_isl_r", x: 15, y: -0.8, z: -4, w: 8, h: 2, d: 8, kind: "ground" },
      { id: "s_sgate_r", x: 10.6, y: 1.6, z: -4, w: 0.5, h: 3.4, d: 7, kind: "shadowGate" },
      { id: "s_br_r", x: 10, y: -1, z: -4, w: 4, h: 1.6, d: 4, kind: "bridge" },
      // Second floating walkway
      { id: "s_step2", x: 0, y: -0.8, z: -17, w: 7, h: 2, d: 8, kind: "bridge" },
      { id: "s_sanctum", x: 0, y: -1, z: -30, w: 16, h: 2, d: 14, kind: "ground" },
      // Rift Gate
      { id: "s_gate", x: 0, y: 2, z: -37.5, w: 8, h: 4, d: 0.9, kind: "lockedDoor", switchIds: ["s_sw1", "s_sw2"] },
      { id: "s_end", x: 0, y: -1, z: -46, w: 14, h: 2, d: 12, kind: "ground" }
    ],
    switches: [
      { id: "s_sw1", x: -15, y: 0.2, z: -4, kind: "plate", label: "Abyssal Plate" },
      { id: "s_sw2", x: 15.5, y: 0.2, z: -4, kind: "crystal", label: "Void Crystal" }
    ],
    collectibles: [
      { id: "s_rune1", x: -5, y: 0, z: 16, kind: "runestone" },
      { id: "s_c1", x: 0, y: 1.2, z: 8, kind: "coin" },
      { id: "s_rune2", x: 5.5, y: 0, z: -8, kind: "runestone" },
      { id: "s_tres", x: -15, y: 1.2, z: -6, kind: "treasure" },
      { id: "s_c2", x: 0, y: 1.2, z: -17, kind: "coin" }
    ],
    checkpoints: [
      { id: "s_cp1", x: 0, y: 0, z: -26 }
    ],
    enemies: [
      {
        id: "s_spec1",
        x: -4,
        y: 0,
        z: -4,
        patrol: [{ x: -7, y: 0, z: -1 }, { x: 6, y: 0, z: -7 }],
        speed: 4.6,
        hp: 65,
        kind: "specter"
      },
      {
        id: "s_spec2",
        x: 2,
        y: 0,
        z: -31,
        patrol: [{ x: -6, y: 0, z: -31 }, { x: 6, y: 0, z: -31 }],
        speed: 4.8,
        hp: 70,
        kind: "stalker"
      }
    ],
    props: [
      { kind: "crystal", x: -6, y: 0, z: 21, scale: 1.5 },
      { kind: "crystal", x: 6, y: 0, z: 21, scale: 1.5 },
      { kind: "pillar", x: -7, y: 0, z: -35 },
      { kind: "pillar", x: 7, y: 0, z: -35 },
      { kind: "crystal", x: -5.5, y: 0, z: -48, scale: 1.6 },
      { kind: "crystal", x: 5.5, y: 0, z: -48, scale: 1.6 }
    ]
  },
  // =========================================================================
  // 5. WORLD 5 — THE FINAL LIGHT (Final Boss: Eclipse Sovereign)
  // =========================================================================
  {
    index: 5,
    id: "final_light",
    name: "The Final Light",
    subtitle: "World V",
    theme: "light",
    description: "The radiant celestial citadel. Solve the eclipse sanctum and vanquish the Eclipse Sovereign.",
    spawn: { x: 0, y: 0.1, z: 22 },
    portal: { x: 0, y: 0, z: -48 },
    portalRequiresBoss: true,
    skyTop: 2761808,
    skyBottom: 14064990,
    fogColor: 7362664,
    fogNear: 30,
    fogFar: 120,
    hemiSky: 16773320,
    hemiGround: 5390944,
    hemiIntensity: 1.75,
    dirColor: 16773836,
    dirIntensity: 3,
    groundTexture: "citadel",
    objective: "Unlock the Eclipse Sanctum and defeat the Eclipse Sovereign to save the realm",
    platforms: [
      { id: "l_start", x: 0, y: -1, z: 20, w: 16, h: 2, d: 14, kind: "ground" },
      { id: "l_foyer", x: 0, y: -1, z: 4, w: 20, h: 2, d: 16, kind: "ground" },
      // Twin shadow-gate chambers
      { id: "l_west", x: -14, y: -1, z: 4, w: 8, h: 2, d: 10, kind: "ground" },
      { id: "l_sg_w", x: -9.6, y: 1.8, z: 4, w: 0.5, h: 3.6, d: 8, kind: "shadowGate" },
      { id: "l_east", x: 14, y: -1, z: 4, w: 8, h: 2, d: 10, kind: "ground" },
      { id: "l_sg_e", x: 9.6, y: 1.8, z: 4, w: 0.5, h: 3.6, d: 8, kind: "shadowGate" },
      // Grand Sanctum Door
      { id: "l_door", x: 0, y: 2.2, z: -4.5, w: 9, h: 4.4, d: 0.9, kind: "lockedDoor", switchIds: ["l_sw1", "l_sw2"] },
      { id: "l_bridge", x: 0, y: -1, z: -12, w: 9, h: 2, d: 14, kind: "bridge" },
      // Radiant Boss Citadel Arena
      { id: "l_arena", x: 0, y: -1, z: -32, w: 28, h: 2, d: 28, kind: "ground" },
      { id: "l_end", x: 0, y: -1, z: -49, w: 14, h: 2, d: 8, kind: "ground" }
    ],
    switches: [
      { id: "l_sw1", x: -14.5, y: 0, z: 4, kind: "crystal", label: "Dawn Crystal" },
      { id: "l_sw2", x: 14.5, y: 0, z: 4, kind: "crystal", label: "Dusk Crystal" }
    ],
    collectibles: [
      { id: "l_rune", x: 0, y: 0, z: 12, kind: "runestone" },
      { id: "l_c1", x: -14, y: 1.1, z: 1, kind: "coin" },
      { id: "l_c2", x: 14, y: 1.1, z: 1, kind: "coin" },
      { id: "l_tres", x: -10, y: 1, z: -22, kind: "treasure" },
      { id: "l_c3", x: 10, y: 1.1, z: -22, kind: "coin" }
    ],
    checkpoints: [
      { id: "l_cp1", x: 0, y: 0, z: -13 }
    ],
    enemies: [
      {
        id: "l_spec1",
        x: 0,
        y: 0,
        z: 4,
        patrol: [{ x: -6, y: 0, z: 2 }, { x: 6, y: 0, z: 6 }],
        speed: 4.8,
        hp: 70,
        kind: "specter"
      }
    ],
    boss: {
      id: "eclipse_sovereign",
      name: "The Eclipse Sovereign",
      x: 0,
      y: 0,
      z: -34,
      hp: 240,
      arenaRadius: 13.5,
      color: 16758835
    },
    props: [
      { kind: "pillar", x: -7, y: 0, z: 16 },
      { kind: "pillar", x: 7, y: 0, z: 16 },
      { kind: "torch", x: -5.5, y: 0, z: -4 },
      { kind: "torch", x: 5.5, y: 0, z: -4 },
      { kind: "pillar", x: -11, y: 0, z: -23 },
      { kind: "pillar", x: 11, y: 0, z: -23 },
      { kind: "pillar", x: -11, y: 0, z: -41 },
      { kind: "pillar", x: 11, y: 0, z: -41 },
      { kind: "torch", x: -5, y: 0, z: -48 },
      { kind: "torch", x: 5, y: 0, z: -48 }
    ]
  }
];

// src/platform.ts
var SAVE_KEY = "shadow_switch_save_v1";
var memStore = /* @__PURE__ */ new Map();
var DEFAULT_SAVE = {
  schemaVersion: 1,
  unlockedWorld: 0,
  completedWorlds: [],
  coins: 0,
  runestones: 0,
  anchorUnlocked: false,
  highScore: 0,
  settings: {
    musicVolume: 0.55,
    sfxVolume: 0.8,
    cameraSensitivity: 1,
    muted: false
  }
};
function sanitizeSave(raw) {
  if (!raw || typeof raw !== "object") return structuredClone(DEFAULT_SAVE);
  const r = raw;
  const s = r.settings && typeof r.settings === "object" ? r.settings : {};
  return {
    schemaVersion: 1,
    unlockedWorld: Number.isFinite(r.unlockedWorld) ? Math.max(0, Math.min(5, Math.floor(r.unlockedWorld))) : 0,
    completedWorlds: Array.isArray(r.completedWorlds) ? r.completedWorlds.filter((n) => Number.isFinite(n)) : [],
    coins: Number.isFinite(r.coins) ? Math.max(0, Math.floor(r.coins)) : 0,
    runestones: Number.isFinite(r.runestones) ? Math.max(0, Math.floor(r.runestones)) : 0,
    anchorUnlocked: Boolean(r.anchorUnlocked),
    highScore: Number.isFinite(r.highScore) ? Math.max(0, Math.floor(r.highScore)) : 0,
    settings: {
      musicVolume: Number.isFinite(s.musicVolume) ? Math.max(0, Math.min(1, s.musicVolume)) : DEFAULT_SAVE.settings.musicVolume,
      sfxVolume: Number.isFinite(s.sfxVolume) ? Math.max(0, Math.min(1, s.sfxVolume)) : DEFAULT_SAVE.settings.sfxVolume,
      cameraSensitivity: Number.isFinite(s.cameraSensitivity) ? Math.max(0.3, Math.min(2, s.cameraSensitivity)) : DEFAULT_SAVE.settings.cameraSensitivity,
      muted: Boolean(s.muted)
    }
  };
}
async function loadSave() {
  const pfStorage = window.pillowfort?.storage;
  if (pfStorage) {
    try {
      const result = await Promise.race([
        pfStorage.get(SAVE_KEY, void 0),
        new Promise((resolve) => setTimeout(() => resolve(null), 600))
      ]);
      if (result) return sanitizeSave(result);
    } catch {
    }
  }
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (raw) return sanitizeSave(JSON.parse(raw));
  } catch {
    const mem = memStore.get(SAVE_KEY);
    if (mem) return sanitizeSave(JSON.parse(mem));
  }
  return structuredClone(DEFAULT_SAVE);
}
function persistSave(data) {
  const clean = sanitizeSave(data);
  const pfStorage = window.pillowfort?.storage;
  if (pfStorage) {
    pfStorage.set(SAVE_KEY, clean).catch(() => {
    });
  }
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(clean));
  } catch {
    memStore.set(SAVE_KEY, JSON.stringify(clean));
  }
}
function registerAutoSave(getSave) {
  const pfStorage = window.pillowfort?.storage;
  if (pfStorage?.onAutoSave) {
    pfStorage.onAutoSave(() => ({ [SAVE_KEY]: sanitizeSave(getSave()) }), { intervalMs: 1e4 });
  }
}
function setTouchGamepad(active, onLook) {
  if (!active) {
    window.pillowfort?.gamepad?.setControls(null);
    return;
  }
  window.pillowfort?.gamepad?.setControls({
    dpad: "wasd",
    a: { label: "Jump", key: "Space" },
    b: { label: "Shadow", key: "F" },
    x: { label: "Strike", key: "J" },
    y: { label: "Recall", key: "R" },
    look: onLook
  });
}

// src/game.ts
var BASE_TETHER = 12;
var TETHER_PER_RUNESTONE = 3.5;
var ShadowSwitchGame = class extends eventemitter3_default {
  canvas;
  renderer;
  composer;
  bloomPass;
  scene;
  camera;
  timer = new THREE2.Timer();
  assets;
  audio;
  save;
  worldRoot = new THREE2.Group();
  skyMesh = null;
  dirLight;
  hemiLight;
  ambientMotes = null;
  // Player & Shadow
  playerMesh = null;
  shadowMesh = null;
  playerPos = new THREE2.Vector3(0, 0, 10);
  playerVel = new THREE2.Vector3();
  playerYaw = 0;
  playerOnGround = true;
  coyoteTimer = 0;
  jumpBuffer = 0;
  shadowPos = new THREE2.Vector3(0, 0, 10);
  shadowVel = new THREE2.Vector3();
  shadowYaw = 0;
  shadowDetached = false;
  shadowAnchored = false;
  controlling = "player";
  stretchedTimer = 0;
  tetherLine = null;
  tetherMat;
  // Strike VFX
  strikeArcMesh = null;
  strikeArcTimer = 0;
  strikeCooldown = 0;
  dashTimer = 0;
  dashDir = new THREE2.Vector3();
  // Level state
  level = LEVELS[0];
  platforms = [];
  switches = [];
  collectibles = [];
  checkpoints = [];
  enemies = [];
  boss = null;
  portalGroup = null;
  portalLight = null;
  portalUnlocked = false;
  particles = [];
  // Gameplay stats
  screen = "title";
  health = 100;
  maxHealth = 100;
  lives = 3;
  keysInLevel = 0;
  score = 0;
  respawnPos = new THREE2.Vector3();
  invulnTimer = 0;
  stepTimer = 0;
  elapsed = 0;
  tutorialHintShown = /* @__PURE__ */ new Set();
  // Camera orbit
  camYaw = 0;
  camPitch = 0.42;
  camDist = 11.5;
  camFocus = new THREE2.Vector3();
  camShake = 0;
  isDragging = false;
  dragMoved = false;
  lastPointerX = 0;
  lastPointerY = 0;
  // Input state
  keysDown = /* @__PURE__ */ new Set();
  rafId = 0;
  hudEmitAccum = 0;
  resizeHandler;
  // Shared geometries for particles
  partGeo = new THREE2.OctahedronGeometry(0.14, 0);
  constructor(canvas, assets, audio, save) {
    super();
    this.canvas = canvas;
    this.assets = assets;
    this.audio = audio;
    this.save = save;
    this.renderer = new THREE2.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE2.SRGBColorSpace;
    this.renderer.toneMapping = THREE2.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE2.PCFShadowMap;
    this.scene = new THREE2.Scene();
    this.scene.add(this.worldRoot);
    this.camera = new THREE2.PerspectiveCamera(56, 16 / 9, 0.2, 260);
    this.hemiLight = new THREE2.HemisphereLight(10348255, 2374444, 1.5);
    this.scene.add(this.hemiLight);
    this.dirLight = new THREE2.DirectionalLight(16771514, 2.5);
    this.dirLight.position.set(18, 32, 16);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.set(1024, 1024);
    this.dirLight.shadow.camera.near = 2;
    this.dirLight.shadow.camera.far = 90;
    const d = 26;
    this.dirLight.shadow.camera.left = -d;
    this.dirLight.shadow.camera.right = d;
    this.dirLight.shadow.camera.top = d;
    this.dirLight.shadow.camera.bottom = -d;
    this.dirLight.shadow.bias = -8e-4;
    this.scene.add(this.dirLight);
    this.scene.add(this.dirLight.target);
    this.tetherMat = new THREE2.MeshStandardMaterial({
      color: 6088959,
      emissive: 6088959,
      emissiveIntensity: 2.2,
      roughness: 0.2,
      transparent: true,
      opacity: 0.9
    });
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(new THREE2.Vector2(1280, 720), 0.36, 0.45, 0.8);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());
    this.resizeHandler = () => this.handleResize();
    window.addEventListener("resize", this.resizeHandler);
    this.canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    this.bindInput();
    this.handleResize();
    this.loadLevel(0, false);
    this.registerWindowHandle();
  }
  handleResize() {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.bloomPass.resolution.set(w, h);
  }
  startLoop() {
    const tick = (time) => {
      this.rafId = requestAnimationFrame(tick);
      this.timer.update(time);
      const dt = Math.min(0.05, Math.max(1e-3, this.timer.getDelta()));
      this.step(dt);
      this.composer.render();
    };
    this.rafId = requestAnimationFrame(tick);
  }
  getMaxTether() {
    return BASE_TETHER + this.save.runestones * TETHER_PER_RUNESTONE;
  }
  startWorld(index) {
    const clamped = Math.max(0, Math.min(LEVELS.length - 1, index));
    this.audio.unlock();
    this.loadLevel(clamped, true);
    this.screen = "playing";
    this.syncTouchControls();
    this.emitHud();
    if (this.level.tutorialHints && this.level.tutorialHints.length > 0) {
      this.emit("toast", this.level.tutorialHints[0]);
    } else {
      this.emit("toast", `${this.level.subtitle}: ${this.level.name}`);
    }
  }
  pause() {
    if (this.screen !== "playing") return;
    this.screen = "paused";
    this.keysDown.clear();
    this.syncTouchControls();
    this.emitHud();
  }
  resume() {
    if (this.screen !== "paused") return;
    this.screen = "playing";
    this.syncTouchControls();
    this.emitHud();
  }
  returnToTitle() {
    this.screen = "title";
    this.keysDown.clear();
    this.syncTouchControls();
    this.emitHud();
  }
  restartCurrentWorld() {
    this.startWorld(this.level.index);
  }
  syncTouchControls() {
    const active = this.screen === "playing";
    setTouchGamepad(active, (dx, dy) => {
      const sens = 45e-4 * this.save.settings.cameraSensitivity;
      this.camYaw -= dx * sens;
      this.camPitch = Math.max(0.18, Math.min(1.18, this.camPitch + dy * sens));
    });
  }
  clearWorld() {
    while (this.worldRoot.children.length > 0) {
      const child = this.worldRoot.children[0];
      this.worldRoot.remove(child);
    }
    this.platforms = [];
    this.switches = [];
    this.collectibles = [];
    this.checkpoints = [];
    this.enemies = [];
    this.boss = null;
    this.particles = [];
    this.portalGroup = null;
    this.portalLight = null;
    this.tetherLine = null;
    this.strikeArcMesh = null;
    this.ambientMotes = null;
    this.skyMesh = null;
  }
  buildSkyDome(topHex, bottomHex) {
    const geo = new THREE2.SphereGeometry(180, 24, 16);
    const mat = new THREE2.ShaderMaterial({
      side: THREE2.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE2.Color(topHex) },
        bottomColor: { value: new THREE2.Color(bottomHex) }
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 bottomColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          float t = clamp(h * 0.85 + 0.25, 0.0, 1.0);
          gl_FragColor = vec4(mix(bottomColor, topColor, pow(t, 0.75)), 1.0);
        }
      `
    });
    return new THREE2.Mesh(geo, mat);
  }
  buildAmbientMotes(colorHex) {
    const count = 140;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 58;
      pos[i * 3 + 1] = 0.6 + Math.random() * 14;
      pos[i * 3 + 2] = -50 + Math.random() * 78;
    }
    const geo = new THREE2.BufferGeometry();
    geo.setAttribute("position", new THREE2.BufferAttribute(pos, 3));
    const c = document.createElement("canvas");
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(16, 16, 1, 16, 16, 15);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.45, "rgba(255,255,255,0.65)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);
    }
    const spriteTex = new THREE2.CanvasTexture(c);
    const mat = new THREE2.PointsMaterial({
      color: colorHex,
      map: spriteTex,
      size: 0.42,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE2.AdditiveBlending
    });
    return new THREE2.Points(geo, mat);
  }
  loadLevel(index, resetHealth) {
    this.clearWorld();
    this.level = LEVELS[index];
    this.tutorialHintShown.clear();
    this.keysInLevel = 0;
    this.portalUnlocked = false;
    this.shadowDetached = false;
    this.shadowAnchored = false;
    this.controlling = "player";
    this.stretchedTimer = 0;
    this.strikeCooldown = 0;
    this.dashTimer = 0;
    if (resetHealth) {
      this.health = this.maxHealth;
      this.lives = 3;
    }
    this.scene.fog = new THREE2.Fog(this.level.fogColor, this.level.fogNear, this.level.fogFar);
    this.hemiLight.color.setHex(this.level.hemiSky);
    this.hemiLight.groundColor.setHex(this.level.hemiGround);
    this.hemiLight.intensity = this.level.hemiIntensity;
    this.dirLight.color.setHex(this.level.dirColor);
    this.dirLight.intensity = this.level.dirIntensity;
    this.skyMesh = this.buildSkyDome(this.level.skyTop, this.level.skyBottom);
    this.worldRoot.add(this.skyMesh);
    const moteColor = this.level.theme === "forest" || this.level.theme === "tutorial" ? 8323014 : this.level.theme === "castle" ? 16754268 : this.level.theme === "underground" ? 6088959 : this.level.theme === "shadow" ? 11893503 : 16770713;
    this.ambientMotes = this.buildAmbientMotes(moteColor);
    this.worldRoot.add(this.ambientMotes);
    for (const p of this.level.platforms) {
      const obj = this.createPlatformMesh(p);
      this.worldRoot.add(obj);
      this.platforms.push({
        def: p,
        mesh: obj,
        openProgress: 0,
        baseY: p.y,
        isOpen: false
      });
    }
    for (const s of this.level.switches) {
      const { group, orb, light } = this.createSwitchMesh(s);
      this.worldRoot.add(group);
      this.switches.push({ def: s, mesh: group, orbMesh: orb, light, beamMesh: null, active: false, timer: 0 });
    }
    for (const c of this.level.collectibles) {
      const mesh = this.createCollectibleMesh(c.kind);
      mesh.position.set(c.x, c.y, c.z);
      this.worldRoot.add(mesh);
      this.collectibles.push({
        id: c.id,
        kind: c.kind,
        pos: new THREE2.Vector3(c.x, c.y, c.z),
        mesh,
        collected: false
      });
    }
    for (const cp of this.level.checkpoints) {
      const mesh = this.assets.cloneModel("checkpoint", 1);
      mesh.position.set(cp.x, cp.y, cp.z);
      const light = new THREE2.PointLight(5173921, 1.5, 9);
      light.position.set(0, 2, 0);
      mesh.add(light);
      this.worldRoot.add(mesh);
      this.checkpoints.push({
        id: cp.id,
        pos: new THREE2.Vector3(cp.x, cp.y, cp.z),
        mesh,
        light,
        activated: false
      });
    }
    for (const e of this.level.enemies) {
      const mesh = this.assets.cloneModel("specter", e.kind === "stalker" ? 1.12 : 1);
      mesh.position.set(e.x, e.y, e.z);
      const glow = new THREE2.PointLight(e.kind === "stalker" ? 11885823 : 16732728, 2.2, 8);
      glow.position.set(0, 1.3, 0);
      mesh.add(glow);
      this.worldRoot.add(mesh);
      this.enemies.push({
        id: e.id,
        kind: e.kind,
        pos: new THREE2.Vector3(e.x, e.y, e.z),
        vel: new THREE2.Vector3(),
        patrol: e.patrol.map((pt) => new THREE2.Vector3(pt.x, pt.y, pt.z)),
        patrolIdx: 0,
        speed: e.speed,
        hp: e.hp,
        maxHp: e.hp,
        mesh,
        aggroShadow: false,
        hitFlash: 0,
        attackCd: 0,
        alive: true
      });
    }
    if (this.level.boss) {
      const b = this.level.boss;
      const modelKey = b.modelKey ?? "boss_sovereign";
      const mesh = this.assets.cloneModel(modelKey, 1.25);
      mesh.position.set(b.x, b.y, b.z);
      const weaponPivot = mesh.getObjectByName("WeaponPivot") || null;
      const corePivot = mesh.getObjectByName("BossCorePivot") || mesh.getObjectByName("BossCore") || null;
      const bossLight = new THREE2.PointLight(b.color, 4.2, 16);
      bossLight.position.set(0, 2.6, 0);
      mesh.add(bossLight);
      const coreLight = new THREE2.PointLight(16760386, b.hasShieldMechanic ? 1.2 : 3.2, 14);
      coreLight.position.set(0, 1.75, 0.55);
      mesh.add(coreLight);
      let shieldGroup = null;
      let shieldShellMat = null;
      let shieldWireMat = null;
      if (b.hasShieldMechanic) {
        shieldGroup = new THREE2.Group();
        shieldGroup.position.set(0, 1.75, 0);
        shieldShellMat = new THREE2.MeshStandardMaterial({
          color: 2822748,
          emissive: 7153881,
          emissiveIntensity: 0.9,
          roughness: 0.22,
          metalness: 0.2,
          transparent: true,
          opacity: 0.18,
          side: THREE2.DoubleSide,
          depthWrite: false
        });
        const shell = new THREE2.Mesh(new THREE2.IcosahedronGeometry(1.95, 1), shieldShellMat);
        shieldGroup.add(shell);
        shieldWireMat = new THREE2.MeshBasicMaterial({
          color: 12027135,
          wireframe: true,
          transparent: true,
          opacity: 0.55
        });
        const wire = new THREE2.Mesh(new THREE2.IcosahedronGeometry(2.02, 1), shieldWireMat);
        shieldGroup.add(wire);
        mesh.add(shieldGroup);
      }
      this.worldRoot.add(mesh);
      const ringGeo = new THREE2.RingGeometry(0.4, 0.75, 32);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE2.MeshBasicMaterial({
        color: b.color,
        transparent: true,
        opacity: 0,
        side: THREE2.DoubleSide
      });
      const ringMesh = new THREE2.Mesh(ringGeo, ringMat);
      ringMesh.position.set(b.x, b.y + 0.08, b.z);
      this.worldRoot.add(ringMesh);
      this.boss = {
        def: b,
        homePos: new THREE2.Vector3(b.x, b.y, b.z),
        pos: new THREE2.Vector3(b.x, b.y, b.z),
        hp: b.hp,
        maxHp: b.hp,
        mesh,
        weaponPivot,
        corePivot,
        coreLight,
        shieldGroup,
        shieldShellMat,
        shieldWireMat,
        ringMesh,
        state: "idle",
        stateTimer: 1.5,
        phase: 1,
        shieldUp: Boolean(b.hasShieldMechanic),
        sigilsRequired: b.hasShieldMechanic ? b.sigilsPerPhase?.[0] ?? 2 : 0,
        vulnerableTimer: 0,
        summonCooldown: 7.5,
        shieldFlash: 0,
        shieldToastCd: 0,
        hitFlash: 0,
        alive: true,
        active: false
      };
    }
    for (const pr of this.level.props) {
      const obj = this.createPropMesh(pr.kind, pr.scale ?? 1);
      obj.position.set(pr.x, pr.y, pr.z);
      if (pr.rotY) obj.rotation.y = pr.rotY;
      this.worldRoot.add(obj);
    }
    this.createPortalMesh(this.level.portal);
    this.playerMesh = this.assets.cloneModel("wanderer", 1);
    this.playerPos.set(this.level.spawn.x, this.level.spawn.y, this.level.spawn.z);
    this.respawnPos.copy(this.playerPos);
    this.playerVel.set(0, 0, 0);
    this.playerYaw = 0;
    this.playerMesh.position.copy(this.playerPos);
    const pLight = new THREE2.PointLight(7202559, 1.8, 7.5);
    pLight.position.set(0, 1.5, 0);
    this.playerMesh.add(pLight);
    this.worldRoot.add(this.playerMesh);
    this.shadowMesh = this.assets.cloneModel("shadow_form", 1);
    this.shadowPos.copy(this.playerPos);
    this.shadowVel.set(0, 0, 0);
    this.shadowYaw = 0;
    this.shadowMesh.visible = false;
    const sLight = new THREE2.PointLight(11037695, 2.8, 9.5);
    sLight.position.set(0, 1.4, 0);
    this.shadowMesh.add(sLight);
    this.worldRoot.add(this.shadowMesh);
    const arcGeo = new THREE2.RingGeometry(0.9, 2.2, 18, 1, -Math.PI * 0.4, Math.PI * 0.8);
    arcGeo.rotateX(-Math.PI / 2);
    const arcMat = new THREE2.MeshBasicMaterial({
      color: 12748287,
      transparent: true,
      opacity: 0.85,
      side: THREE2.DoubleSide
    });
    this.strikeArcMesh = new THREE2.Mesh(arcGeo, arcMat);
    this.strikeArcMesh.visible = false;
    this.worldRoot.add(this.strikeArcMesh);
    this.camYaw = 0;
    this.camPitch = 0.38;
    this.camFocus.copy(this.playerPos).add(new THREE2.Vector3(0, 1.4, 0));
    this.updateCamera(1);
    this.emitHud();
  }
  createPlatformMesh(p) {
    if (p.kind === "shadowGate") {
      const group = new THREE2.Group();
      group.position.set(p.x, p.y, p.z);
      const frameMat = new THREE2.MeshStandardMaterial({
        color: 3880276,
        roughness: 0.35,
        metalness: 0.8,
        emissive: 2758736,
        emissiveIntensity: 0.45
      });
      const glowMat = new THREE2.MeshStandardMaterial({
        color: 10184447,
        emissive: 10184447,
        emissiveIntensity: 1.8,
        transparent: true,
        opacity: 0.22
      });
      const railGeo = new THREE2.BoxGeometry(p.w, 0.24, p.d);
      const topRail = new THREE2.Mesh(railGeo, frameMat);
      topRail.position.y = p.h * 0.5 - 0.12;
      const botRail = new THREE2.Mesh(railGeo, frameMat);
      botRail.position.y = -p.h * 0.5 + 0.12;
      group.add(topRail, botRail);
      const bars = Math.max(4, Math.floor(Math.max(p.w, p.d) / 0.85));
      const barGeo = new THREE2.CylinderGeometry(0.06, 0.06, p.h, 8);
      for (let i = 0; i < bars; i++) {
        const t = bars === 1 ? 0 : i / (bars - 1) - 0.5;
        const bar = new THREE2.Mesh(barGeo, frameMat);
        if (p.d >= p.w) bar.position.z = t * (p.d - 0.3);
        else bar.position.x = t * (p.w - 0.3);
        bar.castShadow = true;
        group.add(bar);
      }
      const veil = new THREE2.Mesh(new THREE2.BoxGeometry(p.w * 0.4, p.h - 0.3, p.d - 0.2), glowMat);
      group.add(veil);
      return group;
    }
    if (p.kind === "lockedDoor") {
      const group = new THREE2.Group();
      group.position.set(p.x, p.y, p.z);
      const tex2 = this.assets.getTexture("castle", Math.max(1, p.w / 3), Math.max(1, p.h / 3));
      const mat2 = new THREE2.MeshStandardMaterial({
        map: tex2 || void 0,
        color: 5655659,
        roughness: 0.5,
        metalness: 0.4
      });
      const slab = new THREE2.Mesh(new THREE2.BoxGeometry(p.w, p.h, p.d), mat2);
      slab.castShadow = true;
      slab.receiveShadow = true;
      group.add(slab);
      const seal = new THREE2.Mesh(
        new THREE2.OctahedronGeometry(0.55, 0),
        new THREE2.MeshStandardMaterial({
          color: 16762980,
          emissive: 16751416,
          emissiveIntensity: 2.2,
          roughness: 0.2
        })
      );
      seal.position.z = p.d * 0.5 + 0.12;
      group.add(seal);
      return group;
    }
    const repX = Math.max(1, Math.round(p.w / 4));
    const repZ = Math.max(1, Math.round(p.d / 4));
    const texKey = p.kind === "wall" ? "castle" : this.level.groundTexture;
    const tex = this.assets.getTexture(texKey, repX, repZ);
    const mat = new THREE2.MeshStandardMaterial({
      map: tex || void 0,
      color: p.color ?? (p.kind === "bridge" ? 13620968 : 16777215),
      roughness: p.kind === "bridge" ? 0.45 : 0.78,
      metalness: p.kind === "bridge" ? 0.25 : 0.08
    });
    const mesh = new THREE2.Mesh(new THREE2.BoxGeometry(p.w, p.h, p.d), mat);
    mesh.position.set(p.x, p.y, p.z);
    mesh.receiveShadow = true;
    mesh.castShadow = p.kind === "wall" || p.kind === "pillar";
    return mesh;
  }
  createSwitchMesh(s) {
    const group = new THREE2.Group();
    group.position.set(s.x, s.y, s.z);
    if (s.kind === "bossSigil") {
      const base2 = new THREE2.Mesh(
        new THREE2.CylinderGeometry(1, 1.24, 0.34, 8),
        new THREE2.MeshStandardMaterial({ color: 2498872, roughness: 0.45, metalness: 0.55 })
      );
      base2.position.y = 0.17;
      base2.receiveShadow = true;
      group.add(base2);
      const runeRing = new THREE2.Mesh(
        new THREE2.TorusGeometry(1.18, 0.055, 8, 24),
        new THREE2.MeshStandardMaterial({
          color: 11037695,
          emissive: 9127423,
          emissiveIntensity: 2,
          roughness: 0.25
        })
      );
      runeRing.rotation.x = Math.PI / 2;
      runeRing.position.y = 0.1;
      group.add(runeRing);
      const orb2 = new THREE2.Mesh(
        new THREE2.OctahedronGeometry(0.46, 0),
        new THREE2.MeshStandardMaterial({
          color: 12749567,
          emissive: 10179327,
          emissiveIntensity: 2.4,
          roughness: 0.18,
          metalness: 0.2
        })
      );
      orb2.position.y = 1.35;
      group.add(orb2);
      const pl2 = new THREE2.PointLight(11037695, 2.8, 10);
      pl2.position.y = 1.5;
      group.add(pl2);
      return { group, orb: orb2, light: pl2 };
    }
    const base = new THREE2.Mesh(
      new THREE2.CylinderGeometry(0.95, 1.1, 0.22, 12),
      new THREE2.MeshStandardMaterial({ color: 3882834, roughness: 0.5, metalness: 0.4 })
    );
    base.position.y = 0.11;
    base.receiveShadow = true;
    group.add(base);
    const isCrystal = s.kind === "crystal";
    const orbGeo = isCrystal ? new THREE2.OctahedronGeometry(0.45, 0) : new THREE2.CylinderGeometry(0.68, 0.72, 0.14, 12);
    const orbMat = new THREE2.MeshStandardMaterial({
      color: isCrystal ? 6088959 : 16757575,
      emissive: isCrystal ? 3127551 : 16747563,
      emissiveIntensity: 1.8,
      roughness: 0.2
    });
    const orb = new THREE2.Mesh(orbGeo, orbMat);
    orb.position.y = isCrystal ? 1.15 : 0.26;
    group.add(orb);
    const pl = new THREE2.PointLight(isCrystal ? 6088959 : 16754253, 1.8, 7);
    pl.position.y = 1.2;
    group.add(pl);
    return { group, orb, light: pl };
  }
  createCollectibleMesh(kind) {
    if (kind === "runestone") {
      const m = this.assets.cloneModel("runestone", 1);
      const l = new THREE2.PointLight(6088959, 3, 9);
      l.position.y = 1.2;
      m.add(l);
      return m;
    }
    const g = new THREE2.Group();
    if (kind === "coin") {
      const disc = new THREE2.Mesh(
        new THREE2.CylinderGeometry(0.32, 0.32, 0.09, 14),
        new THREE2.MeshStandardMaterial({
          color: 16766287,
          emissive: 16752640,
          emissiveIntensity: 0.75,
          roughness: 0.22,
          metalness: 0.85
        })
      );
      disc.rotation.x = Math.PI / 2;
      g.add(disc);
    } else if (kind === "key") {
      const mat = new THREE2.MeshStandardMaterial({
        color: 16769126,
        emissive: 16758528,
        emissiveIntensity: 1.4,
        roughness: 0.2,
        metalness: 0.9
      });
      const ring = new THREE2.Mesh(new THREE2.TorusGeometry(0.24, 0.06, 8, 16), mat);
      ring.position.y = 0.28;
      const shaft = new THREE2.Mesh(new THREE2.BoxGeometry(0.09, 0.56, 0.09), mat);
      shaft.position.y = -0.1;
      const tooth = new THREE2.Mesh(new THREE2.BoxGeometry(0.22, 0.09, 0.09), mat);
      tooth.position.set(0.12, -0.28, 0);
      g.add(ring, shaft, tooth);
      const l = new THREE2.PointLight(16765517, 2.2, 7);
      g.add(l);
    } else {
      const chest = new THREE2.Mesh(
        new THREE2.BoxGeometry(0.85, 0.58, 0.58),
        new THREE2.MeshStandardMaterial({ color: 7225890, roughness: 0.55, metalness: 0.25 })
      );
      const band = new THREE2.Mesh(
        new THREE2.BoxGeometry(0.9, 0.14, 0.62),
        new THREE2.MeshStandardMaterial({
          color: 15778383,
          emissive: 12091932,
          emissiveIntensity: 0.5,
          metalness: 0.85,
          roughness: 0.25
        })
      );
      band.position.y = 0.06;
      g.add(chest, band);
    }
    return g;
  }
  createPropMesh(kind, scale) {
    if (kind === "tree") {
      return this.assets.cloneModel("tree_ancient", scale);
    }
    const g = new THREE2.Group();
    if (kind === "torch") {
      const post = new THREE2.Mesh(
        new THREE2.CylinderGeometry(0.14, 0.2, 2.2, 8),
        new THREE2.MeshStandardMaterial({ color: 3881028, roughness: 0.7, metalness: 0.3 })
      );
      post.position.y = 1.1;
      const flame = new THREE2.Mesh(
        new THREE2.OctahedronGeometry(0.26, 0),
        new THREE2.MeshStandardMaterial({
          color: 16754235,
          emissive: 16738842,
          emissiveIntensity: 3.5
        })
      );
      flame.position.y = 2.45;
      const l = new THREE2.PointLight(16748092, 3.2, 13);
      l.position.y = 2.6;
      g.add(post, flame, l);
    } else if (kind === "crystal") {
      const mat = new THREE2.MeshStandardMaterial({
        color: 6416639,
        emissive: 2865407,
        emissiveIntensity: 2.2,
        roughness: 0.18
      });
      const c1 = new THREE2.Mesh(new THREE2.ConeGeometry(0.45, 2.4, 6), mat);
      c1.position.y = 1.2;
      const c2 = new THREE2.Mesh(new THREE2.ConeGeometry(0.28, 1.5, 6), mat);
      c2.position.set(0.35, 0.7, 0.2);
      c2.rotation.z = -0.35;
      const l = new THREE2.PointLight(6088959, 2.4, 11);
      l.position.y = 1.6;
      g.add(c1, c2, l);
    } else {
      const col = new THREE2.Mesh(
        new THREE2.CylinderGeometry(0.55, 0.65, 5.2, 10),
        new THREE2.MeshStandardMaterial({
          map: this.assets.getTexture("castle", 1, 2) || void 0,
          color: 12368076,
          roughness: 0.65
        })
      );
      col.position.y = 2.6;
      col.castShadow = true;
      col.receiveShadow = true;
      g.add(col);
    }
    g.scale.setScalar(scale);
    return g;
  }
  createPortalMesh(pos) {
    const g = new THREE2.Group();
    g.position.set(pos.x, pos.y, pos.z);
    const archMat = new THREE2.MeshStandardMaterial({ color: 4538460, roughness: 0.45, metalness: 0.5 });
    const ring = new THREE2.Mesh(new THREE2.TorusGeometry(2.1, 0.26, 10, 28, Math.PI), archMat);
    ring.position.y = 2;
    const pL = new THREE2.Mesh(new THREE2.BoxGeometry(0.55, 2.2, 0.55), archMat);
    pL.position.set(-2.1, 1.1, 0);
    const pR = new THREE2.Mesh(new THREE2.BoxGeometry(0.55, 2.2, 0.55), archMat);
    pR.position.set(2.1, 1.1, 0);
    const core = new THREE2.Mesh(
      new THREE2.CircleGeometry(1.85, 24),
      new THREE2.MeshStandardMaterial({
        color: 5173921,
        emissive: 2807429,
        emissiveIntensity: 2.2,
        transparent: true,
        opacity: 0.72,
        side: THREE2.DoubleSide
      })
    );
    core.name = "PortalCore";
    core.position.y = 2;
    const light = new THREE2.PointLight(5173921, 3.8, 15);
    light.position.y = 2.2;
    g.add(ring, pL, pR, core, light);
    this.worldRoot.add(g);
    this.portalGroup = g;
    this.portalLight = light;
  }
  spawnParticles(pos, colorHex, count = 12, speed = 4.2) {
    const mat = new THREE2.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 1 });
    for (let i = 0; i < count; i++) {
      const m = new THREE2.Mesh(this.partGeo, mat.clone());
      m.position.copy(pos);
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.85) * speed;
      const vel = new THREE2.Vector3(Math.cos(ang) * spd, 1.5 + Math.random() * speed * 0.7, Math.sin(ang) * spd);
      this.worldRoot.add(m);
      this.particles.push({ mesh: m, vel, life: 0.55 + Math.random() * 0.35, maxLife: 0.9 });
    }
  }
  // =========================================================================
  // ABILITIES
  // =========================================================================
  triggerShadowSwitch() {
    if (this.screen !== "playing") return;
    this.audio.unlock();
    if (!this.shadowDetached) {
      this.shadowDetached = true;
      this.shadowAnchored = false;
      this.controlling = "shadow";
      const fwdX = -Math.sin(this.playerYaw);
      const fwdZ = -Math.cos(this.playerYaw);
      this.shadowPos.set(
        this.playerPos.x + fwdX * 1.4,
        this.playerPos.y,
        this.playerPos.z + fwdZ * 1.4
      );
      this.shadowYaw = this.playerYaw;
      if (this.shadowMesh) this.shadowMesh.visible = true;
      this.audio.play("shadow_switch", 0.9);
      this.spawnParticles(this.shadowPos.clone().add(new THREE2.Vector3(0, 1, 0)), 11037695, 16, 4.5);
    } else {
      this.controlling = this.controlling === "player" ? "shadow" : "player";
      this.audio.play("shadow_switch", 0.7);
    }
    this.emitHud();
  }
  triggerShadowRecall() {
    if (this.screen !== "playing" || !this.shadowDetached) return;
    this.audio.unlock();
    this.spawnParticles(this.shadowPos.clone().add(new THREE2.Vector3(0, 1, 0)), 6088959, 14, 4);
    this.shadowDetached = false;
    this.shadowAnchored = false;
    this.controlling = "player";
    this.stretchedTimer = 0;
    this.shadowPos.copy(this.playerPos);
    if (this.shadowMesh) this.shadowMesh.visible = false;
    if (this.tetherLine) this.tetherLine.visible = false;
    for (const e of this.enemies) e.aggroShadow = false;
    this.audio.play("recall", 0.85);
    this.emitHud();
  }
  triggerShadowAnchor() {
    if (this.screen !== "playing") return;
    if (!this.save.anchorUnlocked && this.level.index < 2) {
      this.emit("toast", "Find a glowing Runestone to unlock Shadow Anchor!");
      return;
    }
    if (!this.shadowDetached) {
      this.triggerShadowSwitch();
    }
    this.shadowAnchored = !this.shadowAnchored;
    if (this.shadowAnchored) {
      this.controlling = "player";
      this.emit("toast", "Shadow Anchored! Control returned to Wanderer.");
    } else {
      this.emit("toast", "Shadow Anchor released.");
    }
    this.audio.play("switch", 0.75);
    this.emitHud();
  }
  triggerShadowStrike() {
    if (this.screen !== "playing" || this.strikeCooldown > 0) return;
    this.audio.unlock();
    this.strikeCooldown = 0.62;
    this.dashTimer = 0.18;
    const pos = this.controlling === "shadow" ? this.shadowPos : this.playerPos;
    const yaw = this.controlling === "shadow" ? this.shadowYaw : this.playerYaw;
    this.dashDir.set(-Math.sin(yaw), 0, -Math.cos(yaw)).normalize();
    this.audio.play("dash", 0.9);
    if (this.strikeArcMesh) {
      this.strikeArcMesh.position.set(pos.x + this.dashDir.x * 1.1, pos.y + 1, pos.z + this.dashDir.z * 1.1);
      this.strikeArcMesh.rotation.y = yaw;
      this.strikeArcMesh.visible = true;
      this.strikeArcTimer = 0.22;
    }
    this.spawnParticles(pos.clone().add(new THREE2.Vector3(this.dashDir.x * 1.3, 1, this.dashDir.z * 1.3)), 12025087, 12, 5.2);
    const strikeCenter = pos.clone().addScaledVector(this.dashDir, 1.6);
    const dmg = this.controlling === "shadow" ? 35 : 24;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      if (e.pos.distanceTo(strikeCenter) < 3.4) {
        e.hp -= dmg;
        e.hitFlash = 0.22;
        this.audio.play("hit", 0.85);
        this.spawnParticles(e.pos.clone().add(new THREE2.Vector3(0, 1.1, 0)), 16739154, 12, 4.5);
        if (e.hp <= 0) {
          e.alive = false;
          e.mesh.visible = false;
          this.score += e.isBossMinion ? 100 : 150;
          if (e.isBossMinion) {
            this.health = Math.min(this.maxHealth, this.health + 10);
            this.spawnParticles(e.pos.clone().add(new THREE2.Vector3(0, 1.1, 0)), 5173921, 18, 5.5);
          } else {
            this.spawnParticles(e.pos.clone().add(new THREE2.Vector3(0, 1.1, 0)), 16755302, 22, 6);
          }
        }
      }
    }
    if (this.boss && this.boss.alive) {
      if (this.boss.pos.distanceTo(strikeCenter) < 4.4) {
        if (this.boss.shieldUp) {
          this.boss.shieldFlash = 0.3;
          this.audio.play("shield_block", 0.95);
          this.camShake = Math.max(this.camShake, 0.14);
          this.spawnParticles(this.boss.pos.clone().add(new THREE2.Vector3(0, 1.8, 0)), 11827967, 16, 5.8);
          if (this.boss.shieldToastCd <= 0) {
            this.boss.shieldToastCd = 2.8;
            const lit = this.getLitBossSigils();
            this.emit(
              "toast",
              `Dark barrier deflects your strike! Activate arena Shadow Sigils (${lit}/${this.boss.sigilsRequired}) with your Shadow (F)!`
            );
          }
        } else {
          const coreDmg = this.boss.def.hasShieldMechanic ? this.controlling === "shadow" ? 42 : 30 : Math.round(dmg * (this.boss.state === "recover" ? 1.45 : 1));
          this.boss.hp = Math.max(0, this.boss.hp - coreDmg);
          this.boss.hitFlash = 0.25;
          this.audio.play("hit", 1);
          this.camShake = Math.max(this.camShake, 0.28);
          this.spawnParticles(
            this.boss.pos.clone().add(new THREE2.Vector3(0, 1.8, 0)),
            this.boss.def.hasShieldMechanic ? 16765517 : this.boss.def.color,
            22,
            6.5
          );
          if (this.boss.hp <= 0) {
            this.boss.alive = false;
            this.boss.mesh.visible = false;
            this.boss.ringMesh.visible = false;
            if (this.boss.shieldGroup) this.boss.shieldGroup.visible = false;
            this.resetBossSigils();
            this.clearBossMinions();
            this.health = Math.min(this.maxHealth, this.health + 30);
            this.score += 1e3;
            this.audio.play("victory", 1);
            this.spawnParticles(this.boss.pos.clone().add(new THREE2.Vector3(0, 2, 0)), 16769658, 46, 8.5);
            this.emit("toast", `${this.boss.def.name} vanquished! The Realm Portal is now unlocked!`);
          } else if (this.boss.def.hasShieldMechanic && this.boss.phase === 1 && this.boss.hp <= this.boss.maxHp * 0.55) {
            this.boss.phase = 2;
            this.boss.sigilsRequired = this.boss.def.sigilsPerPhase?.[1] ?? 3;
            this.reformBossShield(true);
          }
        }
      }
    }
    for (const sw of this.switches) {
      if (sw.active) continue;
      if (sw.def.kind === "crystal" || sw.def.kind === "bossSigil") {
        if (sw.def.kind === "bossSigil") {
          if (!this.boss || !this.boss.alive || !this.boss.shieldUp) continue;
          if (sw.def.shadowOnly && this.controlling !== "shadow") continue;
        }
        const swPos = new THREE2.Vector3(sw.def.x, sw.def.y, sw.def.z);
        if (swPos.distanceTo(strikeCenter) < 3.6) {
          this.activateSwitch(sw);
        }
      }
    }
    this.emitHud();
  }
  getLitBossSigils() {
    let count = 0;
    for (const sw of this.switches) {
      if (sw.def.kind === "bossSigil" && sw.active) count++;
    }
    return count;
  }
  resetBossSigils() {
    for (const sw of this.switches) {
      if (sw.def.kind !== "bossSigil") continue;
      sw.active = false;
      const mat = sw.orbMesh.material;
      mat.color.setHex(12749567);
      mat.emissive.setHex(10179327);
      mat.emissiveIntensity = 2.4;
      sw.light.color.setHex(11037695);
      sw.light.intensity = 2.8;
      if (sw.beamMesh) {
        this.worldRoot.remove(sw.beamMesh);
        sw.beamMesh.geometry.dispose();
        sw.beamMesh.material.dispose();
        sw.beamMesh = null;
      }
    }
  }
  shatterBossShield() {
    const b = this.boss;
    if (!b || !b.alive) return;
    b.shieldUp = false;
    b.state = "vulnerable";
    b.vulnerableTimer = b.phase === 2 ? 7.5 : 8.5;
    b.stateTimer = b.vulnerableTimer;
    if (b.shieldGroup) b.shieldGroup.visible = false;
    this.resetBossSigils();
    this.audio.play("shield_break", 1);
    this.camShake = Math.max(this.camShake, 0.42);
    this.spawnParticles(b.pos.clone().add(new THREE2.Vector3(0, 1.9, 0)), 11827967, 28, 7.8);
    this.spawnParticles(b.pos.clone().add(new THREE2.Vector3(0, 1.9, 0)), 16765517, 22, 6.2);
    this.emit("toast", `${b.def.name}'s barrier shattered! Strike its glowing core (J / Click)!`);
    this.emitHud();
  }
  reformBossShield(enteringPhase2) {
    const b = this.boss;
    if (!b || !b.alive) return;
    b.shieldUp = true;
    b.vulnerableTimer = 0;
    b.state = "chase";
    b.stateTimer = enteringPhase2 ? 1.8 : 2.2;
    b.summonCooldown = enteringPhase2 ? 11 : 9;
    if (b.shieldGroup) b.shieldGroup.visible = true;
    this.resetBossSigils();
    this.audio.play("shield_block", 1);
    this.camShake = Math.max(this.camShake, 0.32);
    this.spawnParticles(b.pos.clone().add(new THREE2.Vector3(0, 1.8, 0)), 10179327, 26, 7);
    if (enteringPhase2) {
      if (b.def.summonsMinions) {
        this.summonBossMinions(2);
      }
      this.emit(
        "toast",
        `Phase II! ${b.def.name} reinforces its barrier (${b.sigilsRequired} sigils) and summons Shadow Minions!`
      );
    } else {
      this.emit("toast", `${b.def.name} reforms its dark barrier! Re-attune the arena Shadow Sigils!`);
    }
    this.emitHud();
  }
  summonBossMinions(count) {
    const b = this.boss;
    if (!b || !b.alive) return;
    const maxMinions = b.phase === 2 ? 3 : 2;
    const currentAlive = this.enemies.filter((e) => e.alive && e.isBossMinion).length;
    const toSpawn = Math.min(count, Math.max(0, maxMinions - currentAlive));
    if (toSpawn <= 0) return;
    this.audio.play("minion_summon", 0.92);
    for (let i = 0; i < toSpawn; i++) {
      const ang = Math.PI * 0.35 + i * Math.PI * 0.9 + Math.random() * 0.5;
      const rad = 5.2 + Math.random() * 2.2;
      const sx = THREE2.MathUtils.clamp(b.homePos.x + Math.cos(ang) * rad, b.homePos.x - 10, b.homePos.x + 10);
      const sz = THREE2.MathUtils.clamp(b.homePos.z + Math.sin(ang) * rad, b.homePos.z - 9, b.homePos.z + 9);
      const spawnPos = new THREE2.Vector3(sx, 0, sz);
      const mesh = this.assets.cloneModel("specter", 0.86);
      mesh.position.copy(spawnPos);
      const glow = new THREE2.PointLight(12078591, 2.4, 8);
      glow.position.set(0, 1.2, 0);
      mesh.add(glow);
      this.worldRoot.add(mesh);
      const patrolA = new THREE2.Vector3(
        THREE2.MathUtils.clamp(sx - 3.5, b.homePos.x - 10, b.homePos.x + 10),
        0,
        THREE2.MathUtils.clamp(sz + 3, b.homePos.z - 9, b.homePos.z + 9)
      );
      const patrolB = new THREE2.Vector3(
        THREE2.MathUtils.clamp(sx + 3.5, b.homePos.x - 10, b.homePos.x + 10),
        0,
        THREE2.MathUtils.clamp(sz - 3, b.homePos.z - 9, b.homePos.z + 9)
      );
      this.enemies.push({
        id: `minion_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        kind: "minion",
        pos: spawnPos,
        vel: new THREE2.Vector3(),
        patrol: [patrolA, patrolB],
        patrolIdx: 0,
        speed: b.phase === 2 ? 4.4 : 3.7,
        hp: 35,
        maxHp: 35,
        mesh,
        aggroShadow: false,
        hitFlash: 0,
        attackCd: 0.6,
        alive: true,
        isBossMinion: true
      });
      this.spawnParticles(spawnPos.clone().add(new THREE2.Vector3(0, 1, 0)), 11827967, 16, 4.8);
    }
  }
  clearBossMinions() {
    for (const e of this.enemies) {
      if (e.isBossMinion && e.alive) {
        e.alive = false;
        e.mesh.visible = false;
        this.spawnParticles(e.pos.clone().add(new THREE2.Vector3(0, 1, 0)), 16769658, 16, 5);
      }
    }
  }
  activateSwitch(sw) {
    if (sw.active) return;
    sw.active = true;
    sw.timer = sw.def.duration ?? 0;
    const mat = sw.orbMesh.material;
    mat.color.setHex(5173921);
    mat.emissive.setHex(5173921);
    mat.emissiveIntensity = 3.2;
    sw.light.color.setHex(5173921);
    sw.light.intensity = 3.8;
    this.audio.play("switch", 0.9);
    this.score += 100;
    this.spawnParticles(new THREE2.Vector3(sw.def.x, sw.def.y + 0.9, sw.def.z), 5173921, 16, 4.5);
    if (sw.def.kind === "bossSigil" && this.boss && this.boss.alive && this.boss.shieldUp) {
      if (!this.boss.active) {
        this.boss.active = true;
      }
      const lit = this.getLitBossSigils();
      if (lit >= this.boss.sigilsRequired) {
        this.shatterBossShield();
      } else {
        this.emit("toast", `${sw.def.label ?? "Shadow Sigil"} attuned! (${lit}/${this.boss.sigilsRequired})`);
      }
      return;
    }
    this.emit("toast", `${sw.def.label ?? "Switch"} activated!`);
  }
  // =========================================================================
  // SIMULATION STEP
  // =========================================================================
  step(dt) {
    this.elapsed += dt;
    this.updateAmbientVisuals(dt);
    if (this.screen === "title") {
      this.camYaw = Math.sin(this.elapsed * 0.22) * 0.55;
      this.camPitch = 0.32;
      this.camFocus.copy(this.playerPos).add(new THREE2.Vector3(0, 1.5, -2.5));
      this.updateCamera(dt);
      this.animateCharacters(dt, false, false);
      return;
    }
    if (this.screen !== "playing") return;
    this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    this.strikeCooldown = Math.max(0, this.strikeCooldown - dt);
    this.dashTimer = Math.max(0, this.dashTimer - dt);
    this.camShake = Math.max(0, this.camShake - dt * 1.4);
    if (this.strikeArcTimer > 0) {
      this.strikeArcTimer -= dt;
      if (this.strikeArcMesh) {
        const s = 1 + (0.22 - this.strikeArcTimer) * 3;
        this.strikeArcMesh.scale.set(s, 1, s);
        if (this.strikeArcTimer <= 0) this.strikeArcMesh.visible = false;
      }
    }
    const camSpeed = 1.9 * this.save.settings.cameraSensitivity;
    if (this.keysDown.has("KeyQ")) this.camYaw += camSpeed * dt;
    if (this.keysDown.has("KeyE")) this.camYaw -= camSpeed * dt;
    this.pollHardwareGamepad(dt);
    const { movedPlayer, movedShadow } = this.updateMovement(dt);
    this.updateTether(dt);
    this.updateSwitchesAndGates(dt);
    this.updateCollectiblesAndCheckpoints(dt);
    this.updateEnemies(dt);
    this.updateBoss(dt);
    this.updatePortal(dt);
    this.updateParticles(dt);
    this.animateCharacters(dt, movedPlayer, movedShadow);
    const targetPos = this.controlling === "shadow" && this.shadowDetached ? this.shadowPos : this.playerPos;
    this.camFocus.lerp(new THREE2.Vector3(targetPos.x, targetPos.y + 1.45, targetPos.z), Math.min(1, dt * 8.5));
    this.updateCamera(dt);
    this.dirLight.position.set(targetPos.x + 16, targetPos.y + 28, targetPos.z + 14);
    this.dirLight.target.position.copy(targetPos);
    if (this.level.index === 0 && this.level.tutorialHints) {
      if (!this.tutorialHintShown.has(1) && this.playerPos.z < -4) {
        this.tutorialHintShown.add(1);
        this.emit("toast", this.level.tutorialHints[1]);
      } else if (!this.tutorialHintShown.has(2) && this.playerPos.z < -8) {
        this.tutorialHintShown.add(2);
        this.emit("toast", this.level.tutorialHints[2]);
      }
    }
    this.hudEmitAccum += dt;
    if (this.hudEmitAccum >= 0.06) {
      this.hudEmitAccum = 0;
      this.emitHud();
    }
    this.syncWindowState();
  }
  updateMovement(dt) {
    let moveX = 0;
    let moveZ = 0;
    if (this.keysDown.has("KeyW") || this.keysDown.has("ArrowUp")) moveZ -= 1;
    if (this.keysDown.has("KeyS") || this.keysDown.has("ArrowDown")) moveZ += 1;
    if (this.keysDown.has("KeyA") || this.keysDown.has("ArrowLeft")) moveX -= 1;
    if (this.keysDown.has("KeyD") || this.keysDown.has("ArrowRight")) moveX += 1;
    const isRunning = this.keysDown.has("ShiftLeft") || this.keysDown.has("ShiftRight");
    const hasInput = moveX !== 0 || moveZ !== 0;
    const wish = new THREE2.Vector3();
    if (hasInput) {
      const len = Math.hypot(moveX, moveZ);
      const nx = moveX / len;
      const nz = moveZ / len;
      const sin = Math.sin(this.camYaw);
      const cos = Math.cos(this.camYaw);
      wish.set(nx * cos + nz * sin, 0, -nx * sin + nz * cos);
    }
    let movedPlayer = false;
    let movedShadow = false;
    if (this.controlling === "player" || !this.shadowDetached) {
      const speed = isRunning ? 9.8 : 6.8;
      if (this.dashTimer > 0) {
        this.playerVel.x = this.dashDir.x * 16.5;
        this.playerVel.z = this.dashDir.z * 16.5;
      } else {
        this.playerVel.x = THREE2.MathUtils.lerp(this.playerVel.x, wish.x * speed, Math.min(1, dt * 13));
        this.playerVel.z = THREE2.MathUtils.lerp(this.playerVel.z, wish.z * speed, Math.min(1, dt * 13));
      }
      if (hasInput) {
        const targetYaw = Math.atan2(-wish.x, -wish.z);
        this.playerYaw = this.lerpAngle(this.playerYaw, targetYaw, Math.min(1, dt * 12));
        movedPlayer = true;
      }
      this.coyoteTimer = this.playerOnGround ? 0.12 : Math.max(0, this.coyoteTimer - dt);
      this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
      if (this.jumpBuffer > 0 && this.coyoteTimer > 0) {
        this.playerVel.y = 10.6;
        this.playerOnGround = false;
        this.coyoteTimer = 0;
        this.jumpBuffer = 0;
        this.audio.play("jump", 0.78);
      }
      this.playerVel.y -= 26 * dt;
      this.playerOnGround = this.moveAndCollide(this.playerPos, this.playerVel, dt, false);
      if (movedPlayer && this.playerOnGround) {
        this.stepTimer -= dt * (isRunning ? 1.45 : 1);
        if (this.stepTimer <= 0) {
          this.stepTimer = 0.34;
          this.audio.play("step", 0.35, 0.14);
        }
      }
      if (this.playerPos.y < -12) {
        this.takeDamage(25, true);
      }
    } else {
      this.playerVel.x *= Math.max(0, 1 - dt * 10);
      this.playerVel.z *= Math.max(0, 1 - dt * 10);
      this.playerVel.y -= 26 * dt;
      this.playerOnGround = this.moveAndCollide(this.playerPos, this.playerVel, dt, false);
      if (!this.shadowAnchored) {
        const speed = isRunning ? 11.2 : 8.4;
        if (this.dashTimer > 0) {
          this.shadowVel.x = this.dashDir.x * 18;
          this.shadowVel.z = this.dashDir.z * 18;
        } else {
          this.shadowVel.x = THREE2.MathUtils.lerp(this.shadowVel.x, wish.x * speed, Math.min(1, dt * 14));
          this.shadowVel.z = THREE2.MathUtils.lerp(this.shadowVel.z, wish.z * speed, Math.min(1, dt * 14));
        }
        if (hasInput) {
          const targetYaw = Math.atan2(-wish.x, -wish.z);
          this.shadowYaw = this.lerpAngle(this.shadowYaw, targetYaw, Math.min(1, dt * 14));
          movedShadow = true;
        }
        const targetHoverY = Math.max(0.05, this.playerPos.y + 0.1);
        this.shadowVel.y = (targetHoverY - this.shadowPos.y) * 5;
        this.moveAndCollide(this.shadowPos, this.shadowVel, dt, true);
      }
    }
    return { movedPlayer, movedShadow };
  }
  moveAndCollide(pos, vel, dt, isShadow) {
    const radius = 0.42;
    const height = 1.7;
    let onGround = false;
    pos.x += vel.x * dt;
    for (const p of this.platforms) {
      if (p.isOpen) continue;
      if (isShadow && p.def.kind === "shadowGate") continue;
      if (this.intersectsPlatform(pos, radius, height, p)) {
        const top = p.baseY + p.def.h * 0.5;
        if (top - pos.y <= 0.42 && pos.y >= top - 0.5) {
          pos.y = top;
        } else {
          pos.x -= vel.x * dt;
          vel.x = 0;
        }
      }
    }
    pos.z += vel.z * dt;
    for (const p of this.platforms) {
      if (p.isOpen) continue;
      if (isShadow && p.def.kind === "shadowGate") continue;
      if (this.intersectsPlatform(pos, radius, height, p)) {
        const top = p.baseY + p.def.h * 0.5;
        if (top - pos.y <= 0.42 && pos.y >= top - 0.5) {
          pos.y = top;
        } else {
          pos.z -= vel.z * dt;
          vel.z = 0;
        }
      }
    }
    pos.y += vel.y * dt;
    for (const p of this.platforms) {
      if (p.isOpen) continue;
      if (isShadow && p.def.kind === "shadowGate") continue;
      if (this.intersectsPlatform(pos, radius, height, p)) {
        const top = p.baseY + p.def.h * 0.5;
        const bot = p.baseY - p.def.h * 0.5;
        if (vel.y <= 0 && pos.y >= top - 0.8) {
          pos.y = top;
          vel.y = 0;
          onGround = true;
        } else if (vel.y > 0 && pos.y + height <= bot + 0.6) {
          pos.y = bot - height;
          vel.y = 0;
        }
      }
    }
    return onGround;
  }
  intersectsPlatform(pos, r, h, p) {
    const hw = p.def.w * 0.5;
    const hh = p.def.h * 0.5;
    const hd = p.def.d * 0.5;
    const py = p.mesh.position.y;
    return pos.x + r > p.def.x - hw && pos.x - r < p.def.x + hw && pos.z + r > p.def.z - hd && pos.z - r < p.def.z + hd && pos.y + h > py - hh && pos.y < py + hh;
  }
  updateTether(dt) {
    const vignette = document.getElementById("tension-vignette");
    if (!this.shadowDetached) {
      if (this.tetherLine) this.tetherLine.visible = false;
      if (vignette) {
        vignette.style.opacity = "0";
        vignette.style.backdropFilter = "blur(0px)";
      }
      return;
    }
    const maxTether = this.getMaxTether();
    const diff = this.shadowPos.clone().sub(this.playerPos);
    let dist = diff.length();
    if (dist > maxTether) {
      diff.normalize();
      this.shadowPos.copy(this.playerPos).addScaledVector(diff, maxTether);
      dist = maxTether;
      this.shadowVel.addScaledVector(diff, -8.5 * dt);
    }
    const tension = Math.min(1, dist / maxTether);
    if (tension > 0.55) {
      this.stretchedTimer += dt;
    } else {
      this.stretchedTimer = Math.max(0, this.stretchedTimer - dt * 1.5);
    }
    if (tension > 0.72) {
      const stress = (tension - 0.72) / 0.28;
      this.camShake = Math.max(this.camShake, stress * 0.12);
      if (vignette) {
        vignette.style.opacity = (stress * 0.92).toFixed(2);
        vignette.style.backdropFilter = `blur(${(stress * 2.5).toFixed(1)}px)`;
      }
    } else if (vignette) {
      vignette.style.opacity = "0";
      vignette.style.backdropFilter = "blur(0px)";
    }
    const p0 = this.playerPos.clone().add(new THREE2.Vector3(0, 1.15, 0));
    const p2 = this.shadowPos.clone().add(new THREE2.Vector3(0, 1.05, 0));
    const mid = p0.clone().lerp(p2, 0.5);
    const sag = (1 - tension) * 0.75 + Math.sin(this.elapsed * 9) * tension * 0.14;
    mid.y += sag;
    const curve = new THREE2.QuadraticBezierCurve3(p0, mid, p2);
    const tubeGeo = new THREE2.TubeGeometry(curve, 16, 0.055 + tension * 0.035, 6, false);
    if (!this.tetherLine) {
      this.tetherLine = new THREE2.Mesh(tubeGeo, this.tetherMat);
      this.worldRoot.add(this.tetherLine);
    } else {
      this.tetherLine.geometry.dispose();
      this.tetherLine.geometry = tubeGeo;
      this.tetherLine.visible = true;
    }
    const col = new THREE2.Color();
    if (tension < 0.55) {
      col.setHex(6088959).lerp(new THREE2.Color(11037695), tension / 0.55);
    } else {
      col.setHex(11037695).lerp(new THREE2.Color(16728668), (tension - 0.55) / 0.45);
    }
    this.tetherMat.color.copy(col);
    this.tetherMat.emissive.copy(col);
    this.tetherMat.emissiveIntensity = 1.8 + tension * 2.2;
  }
  updateSwitchesAndGates(dt) {
    for (const sw of this.switches) {
      const swPos = new THREE2.Vector3(sw.def.x, sw.def.y, sw.def.z);
      const pDist = Math.hypot(this.playerPos.x - swPos.x, this.playerPos.z - swPos.z);
      const sDist = this.shadowDetached ? Math.hypot(this.shadowPos.x - swPos.x, this.shadowPos.z - swPos.z) : 999;
      if (sw.def.kind === "plate" && (pDist < 1.35 || sDist < 1.35)) {
        this.activateSwitch(sw);
      } else if (sw.def.kind === "crystal" && (pDist < 1.55 || sDist < 1.55)) {
        this.activateSwitch(sw);
      } else if (sw.def.kind === "bossSigil" && this.boss && this.boss.alive && this.boss.shieldUp) {
        const shadowHit = sDist < 1.7;
        const playerHit = !sw.def.shadowOnly && pDist < 1.65;
        if (shadowHit || playerHit) {
          this.activateSwitch(sw);
        }
      }
      if (sw.def.kind === "crystal" || sw.def.kind === "bossSigil") {
        sw.orbMesh.rotation.y += dt * (sw.active ? 3.8 : 2);
        const baseH = sw.def.kind === "bossSigil" ? 1.35 : 1.15;
        sw.orbMesh.position.y = baseH + Math.sin(this.elapsed * 3 + sw.def.x) * 0.14;
      }
      if (sw.def.kind === "bossSigil") {
        if (sw.active && this.boss && this.boss.alive && this.boss.shieldUp) {
          const p0 = new THREE2.Vector3(sw.def.x, sw.def.y + 1.4, sw.def.z);
          const p2 = this.boss.pos.clone().add(new THREE2.Vector3(0, 1.9, 0));
          const mid = p0.clone().lerp(p2, 0.5);
          mid.y += 1.4 + Math.sin(this.elapsed * 6 + sw.def.x) * 0.22;
          const curve = new THREE2.QuadraticBezierCurve3(p0, mid, p2);
          const geo = new THREE2.TubeGeometry(curve, 12, 0.065, 5, false);
          if (!sw.beamMesh) {
            const mat = new THREE2.MeshBasicMaterial({
              color: 5173921,
              transparent: true,
              opacity: 0.78
            });
            sw.beamMesh = new THREE2.Mesh(geo, mat);
            this.worldRoot.add(sw.beamMesh);
          } else {
            sw.beamMesh.geometry.dispose();
            sw.beamMesh.geometry = geo;
            sw.beamMesh.visible = true;
          }
        } else if (sw.beamMesh) {
          sw.beamMesh.visible = false;
        }
      }
    }
    for (const p of this.platforms) {
      if (p.def.kind !== "lockedDoor") continue;
      let shouldOpen = true;
      if (p.def.switchIds && p.def.switchIds.length > 0) {
        shouldOpen = p.def.switchIds.every((id) => this.switches.find((s) => s.def.id === id)?.active);
      }
      if (shouldOpen && !p.isOpen) {
        p.isOpen = true;
        this.audio.play("victory", 0.6);
        this.emit("toast", "The sealed gate rises open!");
      }
      if (p.isOpen && p.openProgress < 1) {
        p.openProgress = Math.min(1, p.openProgress + dt * 1.4);
        p.mesh.position.y = p.baseY + p.openProgress * (p.def.h + 1.2);
      }
    }
  }
  updateCollectiblesAndCheckpoints(dt) {
    for (const c of this.collectibles) {
      if (c.collected) continue;
      c.mesh.rotation.y += dt * (c.kind === "runestone" ? 1.2 : 2.3);
      if (c.kind !== "runestone") {
        c.mesh.position.y = c.pos.y + Math.sin(this.elapsed * 3.2 + c.pos.x) * 0.16;
      }
      const pDist = this.playerPos.distanceTo(c.pos);
      const sDist = this.shadowDetached ? this.shadowPos.distanceTo(c.pos) : 999;
      if (pDist < 1.65 || sDist < 1.65) {
        c.collected = true;
        c.mesh.visible = false;
        if (c.kind === "coin") {
          this.save.coins += 1;
          this.score += 50;
          this.audio.play("coin", 0.8);
          this.spawnParticles(c.pos, 16766287, 10, 3.8);
        } else if (c.kind === "treasure") {
          this.save.coins += 10;
          this.score += 250;
          this.audio.play("runestone", 0.85);
          this.spawnParticles(c.pos, 16762967, 18, 5);
          this.emit("toast", "Hidden Treasure discovered! +10 Coins");
        } else if (c.kind === "key") {
          this.keysInLevel += 1;
          this.score += 200;
          this.audio.play("runestone", 0.9);
          this.spawnParticles(c.pos, 16769126, 18, 4.8);
          this.emit("toast", "Golden Key acquired!");
        } else if (c.kind === "runestone") {
          this.save.runestones += 1;
          this.save.anchorUnlocked = true;
          this.score += 300;
          this.audio.play("runestone", 1);
          this.spawnParticles(c.pos.clone().add(new THREE2.Vector3(0, 1, 0)), 6088959, 26, 5.5);
          this.emit("toast", `Runestone absorbed! Max Tether +${TETHER_PER_RUNESTONE}m & Shadow Anchor unlocked!`);
        }
        persistSave(this.save);
        this.emitHud();
      }
    }
    for (const cp of this.checkpoints) {
      cp.mesh.rotation.y += dt * 0.4;
      if (!cp.activated && this.playerPos.distanceTo(cp.pos) < 2.2) {
        cp.activated = true;
        this.respawnPos.copy(cp.pos).add(new THREE2.Vector3(0, 0.2, 1.2));
        this.health = this.maxHealth;
        cp.light.intensity = 4.2;
        this.audio.play("runestone", 0.85);
        this.spawnParticles(cp.pos.clone().add(new THREE2.Vector3(0, 1.5, 0)), 5173921, 20, 4.5);
        this.emit("toast", "Checkpoint lit! Health restored.");
        persistSave(this.save);
        this.emitHud();
      }
    }
  }
  updateEnemies(dt) {
    for (const e of this.enemies) {
      if (!e.alive) continue;
      e.attackCd = Math.max(0, e.attackCd - dt);
      e.hitFlash = Math.max(0, e.hitFlash - dt);
      const isMinion = e.kind === "minion";
      const shadowDist = this.shadowDetached ? e.pos.distanceTo(this.shadowPos) : 999;
      const shadowClose = shadowDist < (isMinion ? 15 : 16);
      e.aggroShadow = shadowClose && (isMinion ? this.stretchedTimer > 0.7 || shadowDist < 9 : this.stretchedTimer > 2.2);
      const playerClose = e.pos.distanceTo(this.playerPos) < (isMinion ? 11.5 : 8.5);
      let target;
      let moveSpd = e.speed;
      if (e.aggroShadow) {
        target = this.shadowPos;
        moveSpd = e.speed * (isMinion ? 1.25 : 1.45);
      } else if (playerClose) {
        target = this.playerPos;
        moveSpd = e.speed * 1.1;
      } else {
        target = e.patrol[e.patrolIdx] ?? e.pos;
        if (e.pos.distanceTo(target) < 0.7 && e.patrol.length > 1) {
          e.patrolIdx = (e.patrolIdx + 1) % e.patrol.length;
          target = e.patrol[e.patrolIdx];
        }
      }
      const dir = target.clone().sub(e.pos);
      dir.y = 0;
      if (dir.lengthSq() > 0.04) {
        dir.normalize();
        e.pos.addScaledVector(dir, moveSpd * dt);
        if (isMinion && this.boss) {
          const maxR = this.boss.def.arenaRadius - 0.8;
          e.pos.x = THREE2.MathUtils.clamp(e.pos.x, this.boss.homePos.x - maxR, this.boss.homePos.x + maxR);
          e.pos.z = THREE2.MathUtils.clamp(e.pos.z, this.boss.homePos.z - maxR, this.boss.homePos.z + maxR);
        }
        e.mesh.rotation.y = Math.atan2(-dir.x, -dir.z);
      }
      e.mesh.position.set(e.pos.x, e.pos.y + Math.sin(this.elapsed * 3.5 + e.pos.x) * 0.18, e.pos.z);
      const baseScale = e.kind === "stalker" ? 1.12 : isMinion ? 0.86 : 1;
      e.mesh.scale.setScalar(e.hitFlash > 0 ? baseScale * 1.18 : baseScale);
      if (e.attackCd <= 0) {
        if (this.shadowDetached && e.pos.distanceTo(this.shadowPos) < 1.35) {
          e.attackCd = 1.25;
          this.takeDamage(isMinion ? 10 : 12, false);
          this.triggerShadowRecall();
          this.emit("toast", isMinion ? "A Shadow Minion disrupted your Shadow! Recall (R) or Strike (J)!" : "A Specter struck your stretched Shadow!");
        } else if (e.pos.distanceTo(this.playerPos) < 1.35) {
          e.attackCd = 1.15;
          this.takeDamage(isMinion ? 12 : 16, false);
        }
      }
    }
  }
  updateBoss(dt) {
    const b = this.boss;
    if (!b || !b.alive) return;
    const distToPlayer = b.pos.distanceTo(this.playerPos);
    if (!b.active && distToPlayer < 17.5) {
      b.active = true;
      if (b.def.hasShieldMechanic) {
        this.emit(
          "toast",
          `${b.def.name} awakens! Detach your Shadow (F) to activate ${b.sigilsRequired} arena Shadow Sigils!`
        );
      } else {
        this.emit("toast", `${b.def.name} awakens! Use Shadow Strike (J / Click)!`);
      }
      if (b.def.summonsMinions) {
        this.summonBossMinions(1);
      }
      this.emitHud();
    }
    if (!b.active) return;
    b.hitFlash = Math.max(0, b.hitFlash - dt);
    b.shieldFlash = Math.max(0, b.shieldFlash - dt);
    b.shieldToastCd = Math.max(0, b.shieldToastCd - dt);
    b.stateTimer -= dt;
    if (b.def.summonsMinions && b.shieldUp) {
      b.summonCooldown -= dt;
    }
    if (b.shieldGroup && b.shieldShellMat && b.shieldWireMat) {
      b.shieldGroup.visible = b.shieldUp;
      if (b.shieldUp) {
        b.shieldGroup.rotation.y += dt * (b.phase === 2 ? 0.95 : 0.55);
        b.shieldGroup.rotation.x = Math.sin(this.elapsed * 1.4) * 0.14;
        const lit = this.getLitBossSigils();
        const crackRatio = b.sigilsRequired > 0 ? lit / b.sigilsRequired : 0;
        b.shieldShellMat.emissiveIntensity = b.shieldFlash > 0 ? 3.5 : 0.85 + Math.sin(this.elapsed * 4) * 0.2 + crackRatio * 0.45;
        b.shieldShellMat.opacity = b.shieldFlash > 0 ? 0.45 : 0.19 - crackRatio * 0.04;
        b.shieldWireMat.color.setHex(b.shieldFlash > 0 ? 16769658 : crackRatio > 0 ? 6088959 : 12027135);
      }
    }
    if (b.corePivot) {
      if (!b.shieldUp && b.def.hasShieldMechanic) {
        const pulse = 1.28 + Math.sin(this.elapsed * 12) * 0.18;
        b.corePivot.scale.setScalar(pulse);
        b.corePivot.rotation.y += dt * 4.5;
        b.coreLight.intensity = 6.2 + Math.sin(this.elapsed * 12) * 1.8;
        b.coreLight.color.setHex(16765517);
      } else {
        b.corePivot.scale.setScalar(0.85);
        b.corePivot.rotation.y += dt * 0.8;
        b.coreLight.intensity = b.def.hasShieldMechanic ? 1.1 : 3.2;
        b.coreLight.color.setHex(b.def.hasShieldMechanic ? 10179327 : 16760386);
      }
    }
    const ringMat = b.ringMesh.material;
    if (b.state === "vulnerable") {
      b.vulnerableTimer = Math.max(0, b.vulnerableTimer - dt);
      ringMat.color.setHex(16765517);
      ringMat.opacity = 0.38 + Math.sin(this.elapsed * 9) * 0.2;
      const rad = 3.2 + Math.sin(this.elapsed * 7) * 0.25;
      b.ringMesh.scale.set(rad, rad, rad);
      b.ringMesh.position.set(b.pos.x, b.pos.y + 0.08, b.pos.z);
      if (b.weaponPivot) {
        b.weaponPivot.rotation.x = THREE2.MathUtils.lerp(b.weaponPivot.rotation.x, 0.85, dt * 5);
      }
      b.mesh.position.set(b.pos.x, b.pos.y - 0.14, b.pos.z);
      const scl2 = b.hitFlash > 0 ? 1.36 : 1.25;
      b.mesh.scale.setScalar(scl2);
      if (b.vulnerableTimer <= 0) {
        this.reformBossShield(false);
      }
      return;
    }
    const target = this.controlling === "shadow" && this.shadowDetached && b.pos.distanceTo(this.shadowPos) < 11 ? this.shadowPos : this.playerPos;
    const toTarget = target.clone().sub(b.pos);
    toTarget.y = 0;
    const dist = toTarget.length();
    if (dist > 0.1) {
      const desiredYaw = Math.atan2(-toTarget.x, -toTarget.z);
      b.mesh.rotation.y = this.lerpAngle(b.mesh.rotation.y, desiredYaw, Math.min(1, dt * 4.5));
    }
    const chaseSpeed = b.phase === 2 ? 4.3 : 3.4;
    if (b.state === "idle" || b.state === "chase") {
      ringMat.opacity = 0;
      if (dist > 3.4) {
        toTarget.normalize();
        b.pos.addScaledVector(toTarget, chaseSpeed * dt);
        const clampR = Math.max(4, b.def.arenaRadius - 2.6);
        b.pos.x = THREE2.MathUtils.clamp(b.pos.x, b.homePos.x - clampR, b.homePos.x + clampR);
        b.pos.z = THREE2.MathUtils.clamp(b.pos.z, b.homePos.z - clampR, b.homePos.z + clampR);
      }
      if (b.def.summonsMinions && b.summonCooldown <= 0) {
        const aliveMinions = this.enemies.filter((e) => e.alive && e.isBossMinion).length;
        const maxMinions = b.phase === 2 ? 3 : 2;
        if (aliveMinions < maxMinions) {
          b.state = "summon";
          b.stateTimer = 1.05;
          b.summonCooldown = b.phase === 2 ? 12 : 14.5;
        } else {
          b.summonCooldown = 6;
        }
      } else if (b.stateTimer <= 0) {
        b.state = "telegraph";
        b.stateTimer = b.phase === 2 ? 0.98 : 1.15;
      }
    } else if (b.state === "summon") {
      const prog = 1 - Math.max(0, b.stateTimer) / 1.05;
      ringMat.color.setHex(11827967);
      ringMat.opacity = 0.25 + prog * 0.55;
      const rad = 1.5 + prog * 4.2;
      b.ringMesh.scale.set(rad, rad, rad);
      b.ringMesh.position.set(b.pos.x, b.pos.y + 0.08, b.pos.z);
      if (b.weaponPivot) {
        b.weaponPivot.rotation.x = -prog * 1.1;
      }
      if (b.stateTimer <= 0) {
        this.summonBossMinions(b.phase === 2 ? 2 : 1);
        this.emit("toast", `${b.def.name} summons Shadow Minions!`);
        b.state = "chase";
        b.stateTimer = 2;
      }
    } else if (b.state === "telegraph") {
      const dur = b.phase === 2 ? 0.98 : 1.15;
      const prog = 1 - Math.max(0, b.stateTimer) / dur;
      ringMat.color.setHex(16735037);
      ringMat.opacity = 0.25 + prog * 0.55;
      const rad = 1 + prog * 6.5;
      b.ringMesh.scale.set(rad, rad, rad);
      b.ringMesh.position.set(b.pos.x, b.pos.y + 0.08, b.pos.z);
      if (b.weaponPivot) {
        b.weaponPivot.rotation.x = -prog * 1.4;
      }
      if (b.stateTimer <= 0) {
        b.state = "slam";
        b.stateTimer = 0.28;
        this.audio.play("hit", 1);
        this.camShake = Math.max(this.camShake, 0.32);
        this.spawnParticles(b.pos.clone().add(new THREE2.Vector3(0, 0.5, 0)), b.def.color, 26, 7.2);
        if (this.playerPos.distanceTo(b.pos) < 5.4) {
          this.takeDamage(b.phase === 2 ? 24 : 20, false);
        }
        if (this.shadowDetached && this.shadowPos.distanceTo(b.pos) < 5.4) {
          this.takeDamage(12, false);
        }
      }
    } else if (b.state === "slam") {
      if (b.weaponPivot) b.weaponPivot.rotation.x = 1.1;
      ringMat.opacity = Math.max(0, ringMat.opacity - dt * 3.5);
      if (b.stateTimer <= 0) {
        b.state = "recover";
        b.stateTimer = b.phase === 2 ? 1.25 : 1.5;
      }
    } else if (b.state === "recover") {
      ringMat.opacity = 0;
      if (b.weaponPivot) b.weaponPivot.rotation.x = THREE2.MathUtils.lerp(b.weaponPivot.rotation.x, 0, dt * 4);
      if (b.stateTimer <= 0) {
        b.state = "chase";
        b.stateTimer = b.phase === 2 ? 1.6 : 2.1;
      }
    }
    b.mesh.position.copy(b.pos);
    const scl = b.hitFlash > 0 ? 1.34 : 1.25;
    b.mesh.scale.setScalar(scl);
  }
  updatePortal(dt) {
    if (!this.portalGroup) return;
    const keyOk = !this.level.portalRequiresKey || this.keysInLevel > 0;
    const bossOk = !this.level.portalRequiresBoss || !this.boss || !this.boss.alive;
    this.portalUnlocked = keyOk && bossOk;
    const core = this.portalGroup.getObjectByName("PortalCore");
    if (core) {
      const mat = core.material;
      if (this.portalUnlocked) {
        mat.color.setHex(5173921);
        mat.emissive.setHex(3729562);
        mat.emissiveIntensity = 2.4 + Math.sin(this.elapsed * 4) * 0.5;
      } else {
        mat.color.setHex(5655925);
        mat.emissive.setHex(3877987);
        mat.emissiveIntensity = 0.6;
      }
      core.rotation.z += dt * 1.2;
    }
    const portalPos = new THREE2.Vector3(this.level.portal.x, this.level.portal.y, this.level.portal.z);
    if (this.playerPos.distanceTo(portalPos) < 2.4) {
      if (this.portalUnlocked) {
        this.completeWorld();
      } else {
        const msg = this.level.portalRequiresBoss ? `Defeat ${this.boss?.def.name ?? "the boss"} to unlock the portal!` : "Find the Golden Key to unlock this portal!";
        this.emit("toast", msg);
      }
    }
  }
  completeWorld() {
    this.audio.play("victory", 1);
    this.score += 500;
    if (!this.save.completedWorlds.includes(this.level.index)) {
      this.save.completedWorlds.push(this.level.index);
    }
    this.save.unlockedWorld = Math.max(this.save.unlockedWorld, Math.min(LEVELS.length - 1, this.level.index + 1));
    this.save.highScore = Math.max(this.save.highScore, this.score);
    persistSave(this.save);
    if (this.level.index < LEVELS.length - 1) {
      const nextIdx = this.level.index + 1;
      this.emit("toast", `${this.level.name} Cleared! Entering ${LEVELS[nextIdx].name}...`);
      this.startWorld(nextIdx);
    } else {
      this.screen = "victory";
      this.syncTouchControls();
      this.emitHud();
      this.emit("gameover", { victory: true, score: this.score, coins: this.save.coins, runestones: this.save.runestones });
    }
  }
  takeDamage(amount, fell) {
    if (this.invulnTimer > 0 && !fell) return;
    this.invulnTimer = 0.85;
    this.health = Math.max(0, this.health - amount);
    this.camShake = Math.max(this.camShake, 0.3);
    this.audio.play("hit", 0.9);
    if (fell) {
      this.playerPos.copy(this.respawnPos);
      this.playerVel.set(0, 0, 0);
      this.triggerShadowRecall();
    }
    if (this.health <= 0) {
      this.lives -= 1;
      if (this.lives > 0) {
        this.health = this.maxHealth;
        this.playerPos.copy(this.respawnPos);
        this.playerVel.set(0, 0, 0);
        this.triggerShadowRecall();
        this.emit("toast", "Returned to last Checkpoint!");
      } else {
        this.screen = "gameover";
        this.syncTouchControls();
        this.emit("gameover", { victory: false, score: this.score, coins: this.save.coins, runestones: this.save.runestones });
      }
    }
    this.emitHud();
  }
  updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        this.worldRoot.remove(pt.mesh);
        pt.mesh.material.dispose();
        this.particles.splice(i, 1);
        continue;
      }
      pt.vel.y -= 9.8 * dt;
      pt.mesh.position.addScaledVector(pt.vel, dt);
      pt.mesh.rotation.x += dt * 5;
      pt.mesh.rotation.y += dt * 4;
      const alpha = Math.max(0, pt.life / pt.maxLife);
      pt.mesh.material.opacity = alpha;
      pt.mesh.scale.setScalar(alpha);
    }
  }
  updateAmbientVisuals(dt) {
    if (this.ambientMotes) {
      this.ambientMotes.rotation.y += dt * 0.03;
      this.ambientMotes.position.y = Math.sin(this.elapsed * 0.7) * 0.4;
    }
  }
  animateCharacters(_dt, movedPlayer, movedShadow) {
    if (this.playerMesh) {
      this.playerMesh.position.copy(this.playerPos);
      this.playerMesh.rotation.y = this.playerYaw;
      const bob = movedPlayer ? Math.abs(Math.sin(this.elapsed * 11)) * 0.08 : Math.sin(this.elapsed * 2.2) * 0.025;
      this.playerMesh.position.y += bob;
      const cape = this.playerMesh.getObjectByName("CapePivot");
      if (cape) cape.rotation.x = movedPlayer ? 0.35 + Math.sin(this.elapsed * 12) * 0.12 : 0.08 + Math.sin(this.elapsed * 2.5) * 0.04;
      const armL = this.playerMesh.getObjectByName("LeftArmPivot");
      const armR = this.playerMesh.getObjectByName("RightArmPivot");
      if (armL && armR) {
        const swing = movedPlayer ? Math.sin(this.elapsed * 11) * 0.45 : 0;
        armL.rotation.x = swing;
        armR.rotation.x = -swing;
      }
    }
    if (this.shadowMesh && this.shadowDetached) {
      this.shadowMesh.position.copy(this.shadowPos);
      this.shadowMesh.position.y += 0.14 + Math.sin(this.elapsed * 4.2) * 0.12;
      this.shadowMesh.rotation.y = this.shadowYaw;
      const s = movedShadow ? 1.04 : 1;
      this.shadowMesh.scale.set(s, 1 + Math.sin(this.elapsed * 5) * 0.03, s);
    }
  }
  updateCamera(_dt) {
    const horiz = Math.cos(this.camPitch) * this.camDist;
    const vert = Math.sin(this.camPitch) * this.camDist;
    const shakeX = this.camShake > 0 ? (Math.random() - 0.5) * this.camShake : 0;
    const shakeY = this.camShake > 0 ? (Math.random() - 0.5) * this.camShake : 0;
    this.camera.position.set(
      this.camFocus.x + Math.sin(this.camYaw) * horiz + shakeX,
      this.camFocus.y + vert + shakeY,
      this.camFocus.z + Math.cos(this.camYaw) * horiz
    );
    this.camera.lookAt(this.camFocus);
  }
  pollHardwareGamepad(dt) {
    const pads = navigator.getGamepads?.();
    if (!pads) return;
    const gp = pads[0];
    if (!gp) return;
    const rx = Math.abs(gp.axes[2] ?? 0) > 0.18 ? gp.axes[2] : 0;
    const ry = Math.abs(gp.axes[3] ?? 0) > 0.18 ? gp.axes[3] : 0;
    this.camYaw -= rx * 2.2 * dt * this.save.settings.cameraSensitivity;
    this.camPitch = Math.max(0.18, Math.min(1.18, this.camPitch + ry * 1.4 * dt));
  }
  lerpAngle(a, b, t) {
    let diff = (b - a + Math.PI) % (Math.PI * 2) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return a + diff * t;
  }
  // =========================================================================
  // INPUT BINDINGS
  // =========================================================================
  bindInput() {
    window.addEventListener("keydown", (e) => {
      if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Tab"].includes(e.code)) {
        if (this.screen === "playing") e.preventDefault();
      }
      this.keysDown.add(e.code);
      if (e.code === "Escape" || e.code === "KeyP") {
        if (this.screen === "playing") this.pause();
        else if (this.screen === "paused") this.resume();
        return;
      }
      if (this.screen !== "playing") return;
      this.audio.unlock();
      if (e.code === "Space") this.jumpBuffer = 0.14;
      if (e.code === "KeyF" || e.code === "Tab") this.triggerShadowSwitch();
      if (e.code === "KeyR" || e.code === "Digit2") this.triggerShadowRecall();
      if (e.code === "KeyJ" || e.code === "Digit1") this.triggerShadowStrike();
      if (e.code === "KeyC" || e.code === "Digit3") this.triggerShadowAnchor();
    });
    window.addEventListener("keyup", (e) => {
      this.keysDown.delete(e.code);
    });
    this.canvas.addEventListener("pointerdown", (e) => {
      if (this.screen !== "playing") return;
      this.audio.unlock();
      this.isDragging = true;
      this.dragMoved = false;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
    });
    window.addEventListener("pointermove", (e) => {
      if (!this.isDragging || this.screen !== "playing") return;
      const dx = e.clientX - this.lastPointerX;
      const dy = e.clientY - this.lastPointerY;
      if (Math.hypot(dx, dy) > 4) this.dragMoved = true;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
      const sens = 55e-4 * this.save.settings.cameraSensitivity;
      this.camYaw -= dx * sens;
      this.camPitch = Math.max(0.16, Math.min(1.22, this.camPitch + dy * sens));
    });
    window.addEventListener("pointerup", (e) => {
      if (this.isDragging && !this.dragMoved && e.button === 0 && this.screen === "playing") {
        this.triggerShadowStrike();
      }
      this.isDragging = false;
    });
    this.canvas.addEventListener(
      "wheel",
      (e) => {
        if (this.screen !== "playing") return;
        this.camDist = Math.max(6.5, Math.min(18.5, this.camDist + e.deltaY * 8e-3));
      },
      { passive: true }
    );
  }
  getHudSnapshot() {
    const dist = this.shadowDetached ? this.shadowPos.distanceTo(this.playerPos) : 0;
    const maxT = this.getMaxTether();
    const litSigils = this.getLitBossSigils();
    let objective = this.level.objective;
    if (this.boss && this.boss.def.hasShieldMechanic) {
      if (!this.boss.alive) {
        objective = `${this.boss.def.name} vanquished! Enter the unlocked Realm Portal ahead`;
      } else if (this.boss.active) {
        if (this.boss.shieldUp) {
          objective = `Activate ${this.boss.sigilsRequired} Shadow Sigils (${litSigils}/${this.boss.sigilsRequired}) with your Shadow (F) to break the barrier`;
        } else {
          objective = `Vulnerable Core exposed! Strike the ${this.boss.def.name} now (J / Left Click)!`;
        }
      }
    }
    return {
      screen: this.screen,
      worldIndex: this.level.index,
      worldName: `${this.level.subtitle} \u2014 ${this.level.name}`,
      objective,
      health: Math.round(this.health),
      maxHealth: this.maxHealth,
      coins: this.save.coins,
      keys: this.keysInLevel,
      runestones: this.save.runestones,
      score: this.score,
      controlling: this.controlling,
      shadowDetached: this.shadowDetached,
      shadowAnchored: this.shadowAnchored,
      anchorUnlocked: this.save.anchorUnlocked || this.level.index >= 2,
      tetherDistance: dist,
      maxTether: maxT,
      tetherTension: Math.min(1, dist / maxT),
      strikeCooldown: this.strikeCooldown,
      boss: this.boss && this.boss.alive ? {
        name: this.boss.def.name,
        hp: this.boss.hp,
        maxHp: this.boss.maxHp,
        active: this.boss.active,
        phase: this.boss.phase,
        shieldUp: this.boss.shieldUp,
        sigilsLit: litSigils,
        sigilsRequired: this.boss.sigilsRequired,
        vulnerableTimer: this.boss.vulnerableTimer
      } : null
    };
  }
  emitHud() {
    this.emit("hud", this.getHudSnapshot());
  }
  syncWindowState() {
    if (!window.game) return;
    const dist = this.shadowDetached ? this.shadowPos.distanceTo(this.playerPos) : 0;
    const maxT = this.getMaxTether();
    window.game.state.screen = this.screen;
    window.game.state.score = this.score;
    window.game.state.lives = this.lives;
    window.game.state.worldIndex = this.level.index;
    window.game.state.worldName = this.level.name;
    window.game.state.health = Math.round(this.health);
    window.game.state.coins = this.save.coins;
    window.game.state.keys = this.keysInLevel;
    window.game.state.runestones = this.save.runestones;
    window.game.state.controlling = this.controlling;
    window.game.state.shadowDetached = this.shadowDetached;
    window.game.state.tetherTension = Math.min(1, dist / maxT);
    window.game.state.maxTether = maxT;
    window.game.state.player = {
      x: Math.round(this.playerPos.x * 100) / 100,
      y: Math.round(this.playerPos.y * 100) / 100,
      z: Math.round(this.playerPos.z * 100) / 100
    };
    window.game.state.shadow = {
      x: Math.round(this.shadowPos.x * 100) / 100,
      y: Math.round(this.shadowPos.y * 100) / 100,
      z: Math.round(this.shadowPos.z * 100) / 100
    };
    window.game.state.boss = this.boss ? {
      name: this.boss.def.name,
      hp: this.boss.hp,
      maxHp: this.boss.maxHp,
      alive: this.boss.alive,
      active: this.boss.active,
      phase: this.boss.phase,
      shieldUp: this.boss.shieldUp,
      sigilsLit: this.getLitBossSigils(),
      sigilsRequired: this.boss.sigilsRequired,
      vulnerableTimer: Math.round(this.boss.vulnerableTimer * 10) / 10,
      minionsAlive: this.enemies.filter((e) => e.alive && e.isBossMinion).length
    } : null;
  }
  registerWindowHandle() {
    window.game = {
      state: {
        screen: this.screen,
        score: this.score,
        lives: this.lives,
        worldIndex: this.level.index,
        worldName: this.level.name,
        health: this.health,
        coins: this.save.coins,
        keys: this.keysInLevel,
        runestones: this.save.runestones,
        controlling: this.controlling,
        shadowDetached: this.shadowDetached,
        tetherTension: 0,
        maxTether: this.getMaxTether(),
        player: { x: this.playerPos.x, y: this.playerPos.y, z: this.playerPos.z },
        shadow: { x: this.shadowPos.x, y: this.shadowPos.y, z: this.shadowPos.z },
        boss: null
      },
      sim: (seconds) => {
        const steps = Math.max(1, Math.round(seconds / (1 / 60)));
        for (let i = 0; i < steps; i++) {
          this.step(1 / 60);
        }
        this.composer.render();
      },
      pause: () => this.pause(),
      resume: () => this.resume(),
      startWorld: (index) => this.startWorld(index),
      teleportToPortal: () => {
        this.playerPos.set(this.level.portal.x, this.level.portal.y + 0.2, this.level.portal.z + 2.5);
        this.syncWindowState();
      },
      teleportToBoss: () => {
        if (!this.boss) return;
        this.playerPos.set(this.boss.homePos.x, 0.2, this.boss.homePos.z + 11.5);
        this.playerVel.set(0, 0, 0);
        this.camYaw = 0;
        this.camPitch = 0.36;
        this.camFocus.copy(this.playerPos).add(new THREE2.Vector3(0, 1.4, -3));
        this.syncWindowState();
      }
    };
  }
  dispose() {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener("resize", this.resizeHandler);
  }
};

// src/ui.ts
var UIController = class {
  game;
  audio;
  toastTimer = null;
  settingsReturnTo = "title";
  worldsReturnTo = "title";
  // Elements
  hud = document.getElementById("hud");
  titleOverlay = document.getElementById("title-overlay");
  worldsOverlay = document.getElementById("worlds-overlay");
  settingsOverlay = document.getElementById("settings-overlay");
  pauseOverlay = document.getElementById("pause-overlay");
  endOverlay = document.getElementById("end-overlay");
  toastBanner = document.getElementById("toast-banner");
  hpText = document.getElementById("hp-text");
  hpFill = document.getElementById("hp-fill");
  tetherText = document.getElementById("tether-text");
  tetherFill = document.getElementById("tether-fill");
  coinsVal = document.getElementById("coins-val");
  keysVal = document.getElementById("keys-val");
  runesVal = document.getElementById("runes-val");
  worldTitle = document.getElementById("world-title");
  objectiveText = document.getElementById("objective-text");
  bossBarWrap = document.getElementById("boss-bar-wrap");
  bossName = document.getElementById("boss-name");
  bossFill = document.getElementById("boss-fill");
  modeBadge = document.getElementById("mode-badge");
  abSwitch = document.getElementById("ab-switch");
  abStrike = document.getElementById("ab-strike");
  cdStrike = document.getElementById("cd-strike");
  abRecall = document.getElementById("ab-recall");
  abAnchor = document.getElementById("ab-anchor");
  btnMute = document.getElementById("btn-mute");
  setMusic = document.getElementById("set-music");
  setSfx = document.getElementById("set-sfx");
  setSens = document.getElementById("set-sens");
  constructor(game, audio) {
    this.game = game;
    this.audio = audio;
    this.syncSettingsSliders();
    this.bindButtons();
    this.bindGameEvents();
    this.renderWorldGrid();
    this.updateHud(this.game.getHudSnapshot());
  }
  syncSettingsSliders() {
    const s = this.game.save.settings;
    this.setMusic.value = String(Math.round(s.musicVolume * 100));
    this.setSfx.value = String(Math.round(s.sfxVolume * 100));
    this.setSens.value = String(Math.round(s.cameraSensitivity * 100));
    this.btnMute.textContent = s.muted ? "Muted" : "SFX";
  }
  bindButtons() {
    document.getElementById("btn-play").addEventListener("click", () => {
      this.audio.unlock();
      this.hideAllModals();
      this.game.startWorld(0);
    });
    document.getElementById("btn-worlds").addEventListener("click", () => {
      this.worldsReturnTo = "title";
      this.renderWorldGrid();
      this.titleOverlay.classList.add("hidden");
      this.worldsOverlay.classList.remove("hidden");
    });
    document.getElementById("btn-settings").addEventListener("click", () => {
      this.settingsReturnTo = "title";
      this.syncSettingsSliders();
      this.titleOverlay.classList.add("hidden");
      this.settingsOverlay.classList.remove("hidden");
    });
    document.getElementById("btn-worlds-back").addEventListener("click", () => {
      this.worldsOverlay.classList.add("hidden");
      if (this.worldsReturnTo === "pause") {
        this.pauseOverlay.classList.remove("hidden");
      } else {
        this.titleOverlay.classList.remove("hidden");
      }
    });
    const applySettings = () => {
      const s = this.game.save.settings;
      s.musicVolume = Number(this.setMusic.value) / 100;
      s.sfxVolume = Number(this.setSfx.value) / 100;
      s.cameraSensitivity = Number(this.setSens.value) / 100;
      this.audio.setSettings(s.musicVolume, s.sfxVolume, s.muted);
      persistSave(this.game.save);
    };
    this.setMusic.addEventListener("input", applySettings);
    this.setSfx.addEventListener("input", applySettings);
    this.setSens.addEventListener("input", applySettings);
    document.getElementById("btn-reset-save").addEventListener("click", () => {
      Object.assign(this.game.save, structuredClone(DEFAULT_SAVE));
      persistSave(this.game.save);
      this.syncSettingsSliders();
      this.renderWorldGrid();
      this.showToast("Progress reset to Awakening Glade.");
    });
    document.getElementById("btn-settings-close").addEventListener("click", () => {
      this.settingsOverlay.classList.add("hidden");
      if (this.settingsReturnTo === "pause") {
        this.pauseOverlay.classList.remove("hidden");
      } else {
        this.titleOverlay.classList.remove("hidden");
      }
    });
    document.getElementById("btn-pause").addEventListener("click", () => this.game.pause());
    this.btnMute.addEventListener("click", () => {
      this.audio.unlock();
      const s = this.game.save.settings;
      s.muted = !s.muted;
      this.audio.setSettings(s.musicVolume, s.sfxVolume, s.muted);
      this.btnMute.textContent = s.muted ? "Muted" : "SFX";
      persistSave(this.game.save);
    });
    this.abSwitch.addEventListener("click", () => this.game.triggerShadowSwitch());
    this.abStrike.addEventListener("click", () => this.game.triggerShadowStrike());
    this.abRecall.addEventListener("click", () => this.game.triggerShadowRecall());
    this.abAnchor.addEventListener("click", () => this.game.triggerShadowAnchor());
    const anchorKeyEl = this.abAnchor.querySelector(".ability-key");
    if (anchorKeyEl) anchorKeyEl.textContent = "C / 3";
    document.getElementById("btn-resume").addEventListener("click", () => this.game.resume());
    document.getElementById("btn-restart-world").addEventListener("click", () => {
      this.hideAllModals();
      this.game.restartCurrentWorld();
    });
    document.getElementById("btn-pause-worlds").addEventListener("click", () => {
      this.worldsReturnTo = "pause";
      this.renderWorldGrid();
      this.pauseOverlay.classList.add("hidden");
      this.worldsOverlay.classList.remove("hidden");
    });
    document.getElementById("btn-pause-settings").addEventListener("click", () => {
      this.settingsReturnTo = "pause";
      this.syncSettingsSliders();
      this.pauseOverlay.classList.add("hidden");
      this.settingsOverlay.classList.remove("hidden");
    });
    document.getElementById("btn-main-menu").addEventListener("click", () => {
      this.hideAllModals();
      this.game.returnToTitle();
    });
    document.getElementById("btn-end-primary").addEventListener("click", () => {
      this.hideAllModals();
      if (this.game.screen === "victory") {
        this.game.startWorld(0);
      } else {
        this.game.restartCurrentWorld();
      }
    });
    document.getElementById("btn-end-menu").addEventListener("click", () => {
      this.hideAllModals();
      this.game.returnToTitle();
    });
  }
  bindGameEvents() {
    this.game.on("hud", (snap) => this.updateHud(snap));
    this.game.on("toast", (msg) => this.showToast(msg));
    this.game.on("gameover", (info) => {
      const title = document.getElementById("end-title");
      const desc = document.getElementById("end-desc");
      const stats = document.getElementById("end-stats");
      const primary = document.getElementById("btn-end-primary");
      if (info.victory) {
        title.textContent = "Realm Restored!";
        desc.textContent = "You vanquished the Eclipse Sovereign and reunited light and shadow across all five worlds.";
        primary.textContent = "Play Again";
      } else {
        title.textContent = "Fallen in Shadow";
        desc.textContent = "Your shadow faded into the abyss, yet the tether endures. Rise again at the start of this realm.";
        primary.textContent = "Retry Realm";
      }
      stats.innerHTML = `<span class="stat-chip">Score: ${info.score}</span><span class="stat-chip">Coins: ${info.coins}</span><span class="stat-chip">Runes: ${info.runestones}</span>`;
      this.endOverlay.classList.remove("hidden");
    });
  }
  renderWorldGrid() {
    const grid = document.getElementById("world-grid");
    grid.innerHTML = "";
    for (const lvl of LEVELS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "world-card";
      const unlocked = lvl.index <= Math.max(1, this.game.save.unlockedWorld);
      const cleared = this.game.save.completedWorlds.includes(lvl.index);
      btn.innerHTML = `
        <span class="world-card-num">${lvl.subtitle}${cleared ? " \xB7 Cleared" : ""}</span>
        <span class="world-card-name">${lvl.name}</span>
        <span class="world-card-desc">${lvl.description}</span>
      `;
      if (!unlocked) {
        btn.innerHTML += `<span class="world-card-num" style="color:#a89ec0;margin-top:4px;">Unlock by clearing prior realm (or click to explore)</span>`;
      }
      btn.addEventListener("click", () => {
        this.hideAllModals();
        this.game.startWorld(lvl.index);
      });
      grid.appendChild(btn);
    }
  }
  hideAllModals() {
    this.titleOverlay.classList.add("hidden");
    this.worldsOverlay.classList.add("hidden");
    this.settingsOverlay.classList.add("hidden");
    this.pauseOverlay.classList.add("hidden");
    this.endOverlay.classList.add("hidden");
  }
  updateHud(snap) {
    if (snap.screen === "title") {
      this.hud.classList.add("hidden");
      if (this.worldsOverlay.classList.contains("hidden") && this.settingsOverlay.classList.contains("hidden")) {
        this.titleOverlay.classList.remove("hidden");
      }
      this.pauseOverlay.classList.add("hidden");
      this.endOverlay.classList.add("hidden");
      return;
    }
    this.titleOverlay.classList.add("hidden");
    this.hud.classList.remove("hidden");
    if (snap.screen === "paused") {
      if (this.worldsOverlay.classList.contains("hidden") && this.settingsOverlay.classList.contains("hidden")) {
        this.pauseOverlay.classList.remove("hidden");
      }
    } else {
      this.pauseOverlay.classList.add("hidden");
    }
    this.hpText.textContent = `${snap.health} / ${snap.maxHealth}`;
    this.hpFill.style.width = `${Math.max(0, Math.min(100, snap.health / snap.maxHealth * 100))}%`;
    this.tetherText.textContent = `${snap.tetherDistance.toFixed(1)} / ${snap.maxTether.toFixed(1)}m`;
    this.tetherFill.style.width = `${Math.round(snap.tetherTension * 100)}%`;
    this.tetherFill.style.background = snap.tetherTension > 0.75 ? "linear-gradient(90deg, #ff5b6e, #ffb347)" : "linear-gradient(90deg, #3fd9ff, #a86bff)";
    this.coinsVal.textContent = String(snap.coins);
    this.keysVal.textContent = String(snap.keys);
    this.runesVal.textContent = String(snap.runestones);
    this.worldTitle.textContent = snap.worldName;
    this.objectiveText.textContent = snap.objective;
    if (snap.boss && snap.boss.active) {
      this.bossBarWrap.classList.remove("hidden");
      const phaseNum = snap.boss.phase === 2 ? "II" : "I";
      this.bossName.textContent = `${snap.boss.name} \xB7 Phase ${phaseNum}`;
      this.bossFill.style.width = `${Math.max(0, snap.boss.hp / snap.boss.maxHp * 100)}%`;
      const statusEl = document.getElementById("boss-status");
      if (snap.boss.sigilsRequired > 0) {
        if (snap.boss.shieldUp) {
          this.bossFill.classList.remove("vulnerable");
          if (statusEl) {
            statusEl.classList.remove("hidden", "vulnerable");
            statusEl.textContent = `Shielded \xB7 Sigils ${snap.boss.sigilsLit}/${snap.boss.sigilsRequired}`;
          }
        } else {
          this.bossFill.classList.add("vulnerable");
          if (statusEl) {
            statusEl.classList.remove("hidden");
            statusEl.classList.add("vulnerable");
            statusEl.textContent = `Core Exposed \xB7 ${snap.boss.vulnerableTimer.toFixed(1)}s`;
          }
        }
      } else {
        this.bossFill.classList.add("vulnerable");
        if (statusEl) statusEl.classList.add("hidden");
      }
    } else {
      this.bossBarWrap.classList.add("hidden");
    }
    if (snap.controlling === "shadow" && snap.shadowDetached) {
      this.modeBadge.textContent = "Shadow Form";
      this.modeBadge.classList.add("shadow-mode");
      this.abSwitch.classList.add("active");
    } else {
      this.modeBadge.textContent = snap.shadowAnchored ? "Wanderer (Anchored)" : "Wanderer";
      this.modeBadge.classList.remove("shadow-mode");
      this.abSwitch.classList.remove("active");
    }
    if (snap.strikeCooldown > 0.05) {
      this.cdStrike.textContent = snap.strikeCooldown.toFixed(1);
      this.cdStrike.classList.remove("hidden");
    } else {
      this.cdStrike.classList.add("hidden");
    }
    if (snap.anchorUnlocked) {
      this.abAnchor.classList.remove("locked");
      this.abAnchor.classList.toggle("active", snap.shadowAnchored);
    } else {
      this.abAnchor.classList.add("locked");
    }
  }
  showToast(msg) {
    this.toastBanner.textContent = msg;
    this.toastBanner.classList.add("visible");
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.classList.remove("visible");
    }, 3600);
  }
};

// src/main.ts
async function bootstrap() {
  const canvas = document.getElementById("game-canvas");
  if (!canvas) throw new Error("Missing #game-canvas");
  const [save, assets] = await Promise.all([
    loadSave(),
    (async () => {
      const bank = new AssetBank();
      await bank.loadAll(4);
      return bank;
    })()
  ]);
  const audio = new AudioEngine();
  audio.setSettings(save.settings.musicVolume, save.settings.sfxVolume, save.settings.muted);
  const game = new ShadowSwitchGame(canvas, assets, audio, save);
  new UIController(game, audio);
  registerAutoSave(() => game.save);
  game.startLoop();
}
bootstrap().catch((err) => {
  console.error("Shadow Switch bootstrap failed:", err);
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4LmpzIiwgIi4uL3NyYy9hc3NldHMudHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9nYW1lLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL2xldmVscy50cyIsICIuLi9zcmMvcGxhdGZvcm0udHMiLCAiLi4vc3JjL3VpLnRzIiwgIi4uL3NyYy9tYWluLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0ICogYXMgVEhSRUUgZnJvbSAndGhyZWUnO1xuaW1wb3J0IHsgR0xURkxvYWRlciB9IGZyb20gJ3RocmVlL2FkZG9ucy9sb2FkZXJzL0dMVEZMb2FkZXIuanMnO1xuXG5leHBvcnQgdHlwZSBNb2RlbEtleSA9XG4gIHwgJ3dhbmRlcmVyJ1xuICB8ICdzaGFkb3dfZm9ybSdcbiAgfCAnc3BlY3RlcidcbiAgfCAnYm9zc19zb3ZlcmVpZ24nXG4gIHwgJ2Jvc3Nfb2JzaWRpYW5fd2FyZGVuJ1xuICB8ICdydW5lc3RvbmUnXG4gIHwgJ2NoZWNrcG9pbnQnXG4gIHwgJ3RyZWVfYW5jaWVudCc7XG5cbmV4cG9ydCB0eXBlIFRleHR1cmVLZXkgPSAnZm9yZXN0JyB8ICdjYXN0bGUnIHwgJ3NoYWRvdycgfCAnY2l0YWRlbCc7XG5cbmNvbnN0IE1PREVMX1BBVEhTOiBSZWNvcmQ8TW9kZWxLZXksIHN0cmluZz4gPSB7XG4gIHdhbmRlcmVyOiAnYXNzZXRzL21vZGVscy93YW5kZXJlci5nbGInLFxuICBzaGFkb3dfZm9ybTogJ2Fzc2V0cy9tb2RlbHMvc2hhZG93X2Zvcm0uZ2xiJyxcbiAgc3BlY3RlcjogJ2Fzc2V0cy9tb2RlbHMvc3BlY3Rlci5nbGInLFxuICBib3NzX3NvdmVyZWlnbjogJ2Fzc2V0cy9tb2RlbHMvYm9zc19zb3ZlcmVpZ24uZ2xiJyxcbiAgYm9zc19vYnNpZGlhbl93YXJkZW46ICdhc3NldHMvbW9kZWxzL2Jvc3Nfb2JzaWRpYW5fd2FyZGVuLmdsYicsXG4gIHJ1bmVzdG9uZTogJ2Fzc2V0cy9tb2RlbHMvcnVuZXN0b25lLmdsYicsXG4gIGNoZWNrcG9pbnQ6ICdhc3NldHMvbW9kZWxzL2NoZWNrcG9pbnQuZ2xiJyxcbiAgdHJlZV9hbmNpZW50OiAnYXNzZXRzL21vZGVscy90cmVlX2FuY2llbnQuZ2xiJyxcbn07XG5cbmNvbnN0IFRFWFRVUkVfUEFUSFM6IFJlY29yZDxUZXh0dXJlS2V5LCBzdHJpbmc+ID0ge1xuICBmb3Jlc3Q6ICdhc3NldHMvdGV4dHVyZXMvZm9yZXN0X2dyb3VuZC5wbmcnLFxuICBjYXN0bGU6ICdhc3NldHMvdGV4dHVyZXMvY2FzdGxlX3N0b25lLnBuZycsXG4gIHNoYWRvdzogJ2Fzc2V0cy90ZXh0dXJlcy9zaGFkb3dfc3RvbmUucG5nJyxcbiAgY2l0YWRlbDogJ2Fzc2V0cy90ZXh0dXJlcy9jaXRhZGVsX21hcmJsZS5wbmcnLFxufTtcblxuZXhwb3J0IGNsYXNzIEFzc2V0QmFuayB7XG4gIHByaXZhdGUgbW9kZWxzID0gbmV3IE1hcDxNb2RlbEtleSwgVEhSRUUuR3JvdXA+KCk7XG4gIHByaXZhdGUgdGV4dHVyZXMgPSBuZXcgTWFwPFRleHR1cmVLZXksIFRIUkVFLlRleHR1cmU+KCk7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG5cbiAgYXN5bmMgbG9hZEFsbChtYXhBbmlzb3Ryb3B5ID0gNCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGdsdGZMb2FkZXIgPSBuZXcgR0xURkxvYWRlcigpO1xuICAgIGNvbnN0IHRleExvYWRlciA9IG5ldyBUSFJFRS5UZXh0dXJlTG9hZGVyKCk7XG5cbiAgICBjb25zdCBtb2RlbFByb21pc2VzID0gKE9iamVjdC5lbnRyaWVzKE1PREVMX1BBVEhTKSBhcyBbTW9kZWxLZXksIHN0cmluZ11bXSkubWFwKFxuICAgICAgYXN5bmMgKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBnbHRmID0gYXdhaXQgZ2x0ZkxvYWRlci5sb2FkQXN5bmModXJsKTtcbiAgICAgICAgICBjb25zdCByb290ID0gZ2x0Zi5zY2VuZTtcbiAgICAgICAgICByb290LnRyYXZlcnNlKChvYmopID0+IHtcbiAgICAgICAgICAgIGlmICgob2JqIGFzIFRIUkVFLk1lc2gpLmlzTWVzaCkge1xuICAgICAgICAgICAgICBjb25zdCBtZXNoID0gb2JqIGFzIFRIUkVFLk1lc2g7XG4gICAgICAgICAgICAgIG1lc2guY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICAgICAgICAgIG1lc2gucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgLy8gTm9ybWFsaXplIGdyb3VuZGVkIHk9MCB2aWEgQm94M1xuICAgICAgICAgIGNvbnN0IGJveCA9IG5ldyBUSFJFRS5Cb3gzKCkuc2V0RnJvbU9iamVjdChyb290KTtcbiAgICAgICAgICBpZiAoTnVtYmVyLmlzRmluaXRlKGJveC5taW4ueSkpIHtcbiAgICAgICAgICAgIHJvb3QucG9zaXRpb24ueSAtPSBib3gubWluLnk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IHdyYXBwZXIgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICAgICAgICB3cmFwcGVyLmFkZChyb290KTtcbiAgICAgICAgICB0aGlzLm1vZGVscy5zZXQoa2V5LCB3cmFwcGVyKTtcbiAgICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgY29uc29sZS53YXJuKGBGYWlsZWQgdG8gbG9hZCBtb2RlbCAke2tleX06YCwgZXJyKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICk7XG5cbiAgICBjb25zdCB0ZXhQcm9taXNlcyA9IChPYmplY3QuZW50cmllcyhURVhUVVJFX1BBVEhTKSBhcyBbVGV4dHVyZUtleSwgc3RyaW5nXVtdKS5tYXAoXG4gICAgICBhc3luYyAoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IHRleCA9IGF3YWl0IHRleExvYWRlci5sb2FkQXN5bmModXJsKTtcbiAgICAgICAgICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgICAgICAgIHRleC53cmFwUyA9IFRIUkVFLlJlcGVhdFdyYXBwaW5nO1xuICAgICAgICAgIHRleC53cmFwVCA9IFRIUkVFLlJlcGVhdFdyYXBwaW5nO1xuICAgICAgICAgIHRleC5hbmlzb3Ryb3B5ID0gbWF4QW5pc290cm9weTtcbiAgICAgICAgICB0aGlzLnRleHR1cmVzLnNldChrZXksIHRleCk7XG4gICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgIGNvbnNvbGUud2FybihgRmFpbGVkIHRvIGxvYWQgdGV4dHVyZSAke2tleX06YCwgZXJyKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICk7XG5cbiAgICBhd2FpdCBQcm9taXNlLmFsbChbLi4ubW9kZWxQcm9taXNlcywgLi4udGV4UHJvbWlzZXNdKTtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gIH1cblxuICBjbG9uZU1vZGVsKGtleTogTW9kZWxLZXksIHNjYWxlID0gMSk6IFRIUkVFLkdyb3VwIHtcbiAgICBjb25zdCBzcmMgPSB0aGlzLm1vZGVscy5nZXQoa2V5KTtcbiAgICBpZiAoIXNyYykge1xuICAgICAgLy8gU2FmZSBmYWxsYmFjayBncm91cFxuICAgICAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICAgICAgY29uc3QgbSA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuQ2Fwc3VsZUdlb21ldHJ5KDAuMzUsIDEuMCwgNiwgMTIpLFxuICAgICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHg2YjdjZmYsIHJvdWdobmVzczogMC41IH0pXG4gICAgICApO1xuICAgICAgbS5wb3NpdGlvbi55ID0gMC44NTtcbiAgICAgIG0uY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICBnLmFkZChtKTtcbiAgICAgIGcuc2NhbGUuc2V0U2NhbGFyKHNjYWxlKTtcbiAgICAgIHJldHVybiBnO1xuICAgIH1cbiAgICBjb25zdCBjbG9uZSA9IHNyYy5jbG9uZSh0cnVlKTtcbiAgICAvLyBEZWVwLWNsb25lIG1hdGVyaWFscyBzbyBwZXItaW5zdGFuY2UgaGl0IGZsYXNoZXMgLyB0aW50cyBkb24ndCBsZWFrXG4gICAgY2xvbmUudHJhdmVyc2UoKG9iaikgPT4ge1xuICAgICAgaWYgKChvYmogYXMgVEhSRUUuTWVzaCkuaXNNZXNoKSB7XG4gICAgICAgIGNvbnN0IG1lc2ggPSBvYmogYXMgVEhSRUUuTWVzaDtcbiAgICAgICAgaWYgKEFycmF5LmlzQXJyYXkobWVzaC5tYXRlcmlhbCkpIHtcbiAgICAgICAgICBtZXNoLm1hdGVyaWFsID0gbWVzaC5tYXRlcmlhbC5tYXAoKG0pID0+IG0uY2xvbmUoKSk7XG4gICAgICAgIH0gZWxzZSBpZiAobWVzaC5tYXRlcmlhbCkge1xuICAgICAgICAgIG1lc2gubWF0ZXJpYWwgPSBtZXNoLm1hdGVyaWFsLmNsb25lKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcbiAgICBjbG9uZS5zY2FsZS5zZXRTY2FsYXIoc2NhbGUpO1xuICAgIHJldHVybiBjbG9uZTtcbiAgfVxuXG4gIGdldFRleHR1cmUoa2V5OiBUZXh0dXJlS2V5LCByZXBlYXRYID0gMSwgcmVwZWF0WSA9IDEpOiBUSFJFRS5UZXh0dXJlIHwgbnVsbCB7XG4gICAgY29uc3QgYmFzZSA9IHRoaXMudGV4dHVyZXMuZ2V0KGtleSk7XG4gICAgaWYgKCFiYXNlKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCB0ID0gYmFzZS5jbG9uZSgpO1xuICAgIHQubmVlZHNVcGRhdGUgPSB0cnVlO1xuICAgIHQucmVwZWF0LnNldChyZXBlYXRYLCByZXBlYXRZKTtcbiAgICB0LndyYXBTID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgdC53cmFwVCA9IFRIUkVFLlJlcGVhdFdyYXBwaW5nO1xuICAgIHQuY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHJldHVybiB0O1xuICB9XG59XG4iLCAiZXhwb3J0IHR5cGUgU2Z4TmFtZSA9XG4gIHwgJ3N0ZXAnXG4gIHwgJ2p1bXAnXG4gIHwgJ3NoYWRvd19zd2l0Y2gnXG4gIHwgJ3JlY2FsbCdcbiAgfCAnZGFzaCdcbiAgfCAnc3dpdGNoJ1xuICB8ICdjb2luJ1xuICB8ICdydW5lc3RvbmUnXG4gIHwgJ2hpdCdcbiAgfCAndmljdG9yeSdcbiAgfCAnc2hpZWxkX2JyZWFrJ1xuICB8ICdzaGllbGRfYmxvY2snXG4gIHwgJ21pbmlvbl9zdW1tb24nO1xuXG5jb25zdCBTRlhfRklMRVM6IFJlY29yZDxTZnhOYW1lLCBzdHJpbmc+ID0ge1xuICBzdGVwOiAnYXNzZXRzL2F1ZGlvL3NmeF9zdGVwLndhdicsXG4gIGp1bXA6ICdhc3NldHMvYXVkaW8vc2Z4X2p1bXAud2F2JyxcbiAgc2hhZG93X3N3aXRjaDogJ2Fzc2V0cy9hdWRpby9zZnhfc2hhZG93X3N3aXRjaC53YXYnLFxuICByZWNhbGw6ICdhc3NldHMvYXVkaW8vc2Z4X3JlY2FsbC53YXYnLFxuICBkYXNoOiAnYXNzZXRzL2F1ZGlvL3NmeF9kYXNoLndhdicsXG4gIHN3aXRjaDogJ2Fzc2V0cy9hdWRpby9zZnhfc3dpdGNoLndhdicsXG4gIGNvaW46ICdhc3NldHMvYXVkaW8vc2Z4X2NvaW4ud2F2JyxcbiAgcnVuZXN0b25lOiAnYXNzZXRzL2F1ZGlvL3NmeF9ydW5lc3RvbmUud2F2JyxcbiAgaGl0OiAnYXNzZXRzL2F1ZGlvL3NmeF9oaXQud2F2JyxcbiAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby9zZnhfdmljdG9yeS53YXYnLFxuICBzaGllbGRfYnJlYWs6ICdhc3NldHMvYXVkaW8vc2Z4X3NoaWVsZF9icmVhay53YXYnLFxuICBzaGllbGRfYmxvY2s6ICdhc3NldHMvYXVkaW8vc2Z4X3NoaWVsZF9ibG9jay53YXYnLFxuICBtaW5pb25fc3VtbW9uOiAnYXNzZXRzL2F1ZGlvL3NmeF9taW5pb25fc3VtbW9uLndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgQXVkaW9FbmdpbmUge1xuICBwcml2YXRlIGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBidWZmZXJzID0gbmV3IE1hcDxTZnhOYW1lLCBBdWRpb0J1ZmZlcj4oKTtcbiAgcHJpdmF0ZSBiZ21FbDogSFRNTEF1ZGlvRWxlbWVudCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHVubG9ja2VkID0gZmFsc2U7XG4gIHByaXZhdGUgbG9hZGluZ1N0YXJ0ZWQgPSBmYWxzZTtcblxuICBtdXNpY1ZvbHVtZSA9IDAuNTU7XG4gIHNmeFZvbHVtZSA9IDAuODtcbiAgbXV0ZWQgPSBmYWxzZTtcblxuICB1bmxvY2soKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCkge1xuICAgICAgY29uc3QgQUMgPSB3aW5kb3cuQXVkaW9Db250ZXh0IHx8ICh3aW5kb3cgYXMgdW5rbm93biBhcyB7IHdlYmtpdEF1ZGlvQ29udGV4dDogdHlwZW9mIEF1ZGlvQ29udGV4dCB9KS53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICBpZiAoQUMpIHtcbiAgICAgICAgdGhpcy5jdHggPSBuZXcgQUMoKTtcbiAgICAgICAgdGhpcy5zZnhHYWluID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgICAgICB0aGlzLnNmeEdhaW4uY29ubmVjdCh0aGlzLmN0eC5kZXN0aW5hdGlvbik7XG4gICAgICAgIHRoaXMuYXBwbHlWb2x1bWVzKCk7XG4gICAgICB9XG4gICAgfVxuICAgIGlmICh0aGlzLmN0eCAmJiB0aGlzLmN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRoaXMuY3R4LnJlc3VtZSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLmJnbUVsKSB7XG4gICAgICB0aGlzLmJnbUVsID0gbmV3IEF1ZGlvKCdhc3NldHMvYXVkaW8vYmdtX2FkdmVudHVyZS5tcDMnKTtcbiAgICAgIHRoaXMuYmdtRWwubG9vcCA9IHRydWU7XG4gICAgICB0aGlzLmJnbUVsLnByZWxvYWQgPSAnYXV0byc7XG4gICAgICB0aGlzLmFwcGx5Vm9sdW1lcygpO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudW5sb2NrZWQpIHtcbiAgICAgIHRoaXMudW5sb2NrZWQgPSB0cnVlO1xuICAgICAgdGhpcy5iZ21FbC5wbGF5KCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH1cbiAgICBpZiAoIXRoaXMubG9hZGluZ1N0YXJ0ZWQgJiYgdGhpcy5jdHgpIHtcbiAgICAgIHRoaXMubG9hZGluZ1N0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5wcmVsb2FkU2Z4KCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBwcmVsb2FkU2Z4KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICghdGhpcy5jdHgpIHJldHVybjtcbiAgICBjb25zdCBlbnRyaWVzID0gT2JqZWN0LmVudHJpZXMoU0ZYX0ZJTEVTKSBhcyBbU2Z4TmFtZSwgc3RyaW5nXVtdO1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgZW50cmllcy5tYXAoYXN5bmMgKFtuYW1lLCB1cmxdKSA9PiB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgcmVzcCA9IGF3YWl0IGZldGNoKHVybCk7XG4gICAgICAgICAgaWYgKCFyZXNwLm9rKSByZXR1cm47XG4gICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgcmVzcC5hcnJheUJ1ZmZlcigpO1xuICAgICAgICAgIGlmICh0aGlzLmN0eCkge1xuICAgICAgICAgICAgY29uc3QgZGVjb2RlZCA9IGF3YWl0IHRoaXMuY3R4LmRlY29kZUF1ZGlvRGF0YShidWYpO1xuICAgICAgICAgICAgdGhpcy5idWZmZXJzLnNldChuYW1lLCBkZWNvZGVkKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIElnbm9yZSBhdWRpbyBkZWNvZGUgZmFpbHVyZSBpbiBoZWFkbGVzcyBlbnZpcm9ubWVudHNcbiAgICAgICAgfVxuICAgICAgfSlcbiAgICApO1xuICB9XG5cbiAgYXBwbHlWb2x1bWVzKCk6IHZvaWQge1xuICAgIGNvbnN0IG1Wb2wgPSB0aGlzLm11dGVkID8gMCA6IHRoaXMubXVzaWNWb2x1bWU7XG4gICAgY29uc3Qgc1ZvbCA9IHRoaXMubXV0ZWQgPyAwIDogdGhpcy5zZnhWb2x1bWU7XG4gICAgaWYgKHRoaXMuYmdtRWwpIHtcbiAgICAgIHRoaXMuYmdtRWwudm9sdW1lID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgbVZvbCAqIDAuNjUpKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc2Z4R2FpbiAmJiB0aGlzLmN0eCkge1xuICAgICAgdGhpcy5zZnhHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoc1ZvbCwgdGhpcy5jdHguY3VycmVudFRpbWUpO1xuICAgIH1cbiAgfVxuXG4gIHNldFNldHRpbmdzKG11c2ljVm9sdW1lOiBudW1iZXIsIHNmeFZvbHVtZTogbnVtYmVyLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMubXVzaWNWb2x1bWUgPSBtdXNpY1ZvbHVtZTtcbiAgICB0aGlzLnNmeFZvbHVtZSA9IHNmeFZvbHVtZTtcbiAgICB0aGlzLm11dGVkID0gbXV0ZWQ7XG4gICAgdGhpcy5hcHBseVZvbHVtZXMoKTtcbiAgfVxuXG4gIHBsYXkobmFtZTogU2Z4TmFtZSwgdm9sdW1lID0gMS4wLCBwaXRjaEppdHRlciA9IDAuMDYpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5tdXRlZCB8fCAhdGhpcy5jdHggfHwgIXRoaXMuc2Z4R2FpbikgcmV0dXJuO1xuICAgIGNvbnN0IGJ1ZiA9IHRoaXMuYnVmZmVycy5nZXQobmFtZSk7XG4gICAgaWYgKCFidWYpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgc3JjID0gdGhpcy5jdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBzcmMuYnVmZmVyID0gYnVmO1xuICAgICAgc3JjLnBsYXliYWNrUmF0ZS52YWx1ZSA9IDEgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIHBpdGNoSml0dGVyO1xuICAgICAgY29uc3QgZyA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGcuZ2Fpbi52YWx1ZSA9IHZvbHVtZTtcbiAgICAgIHNyYy5jb25uZWN0KGcpO1xuICAgICAgZy5jb25uZWN0KHRoaXMuc2Z4R2Fpbik7XG4gICAgICBzcmMuc3RhcnQoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNhZmUgbm8tb3BcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgeyBFZmZlY3RDb21wb3NlciB9IGZyb20gJ3RocmVlL2FkZG9ucy9wb3N0cHJvY2Vzc2luZy9FZmZlY3RDb21wb3Nlci5qcyc7XG5pbXBvcnQgeyBSZW5kZXJQYXNzIH0gZnJvbSAndGhyZWUvYWRkb25zL3Bvc3Rwcm9jZXNzaW5nL1JlbmRlclBhc3MuanMnO1xuaW1wb3J0IHsgVW5yZWFsQmxvb21QYXNzIH0gZnJvbSAndGhyZWUvYWRkb25zL3Bvc3Rwcm9jZXNzaW5nL1VucmVhbEJsb29tUGFzcy5qcyc7XG5pbXBvcnQgeyBPdXRwdXRQYXNzIH0gZnJvbSAndGhyZWUvYWRkb25zL3Bvc3Rwcm9jZXNzaW5nL091dHB1dFBhc3MuanMnO1xuaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IEFzc2V0QmFuayB9IGZyb20gJy4vYXNzZXRzJztcbmltcG9ydCB7IEF1ZGlvRW5naW5lIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBMRVZFTFMgfSBmcm9tICcuL2xldmVscyc7XG5pbXBvcnQge1xuICBCb3NzRGVmLFxuICBDb250cm9sVGFyZ2V0LFxuICBIdWRTbmFwc2hvdCxcbiAgTGV2ZWxEZWYsXG4gIFBsYXRmb3JtRGVmLFxuICBTYXZlRGF0YSxcbiAgU2NyZWVuU3RhdGUsXG4gIFN3aXRjaERlZixcbiAgVmVjMyxcbn0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBwZXJzaXN0U2F2ZSwgc2V0VG91Y2hHYW1lcGFkIH0gZnJvbSAnLi9wbGF0Zm9ybSc7XG5cbmludGVyZmFjZSBSdW50aW1lUGxhdGZvcm0ge1xuICBkZWY6IFBsYXRmb3JtRGVmO1xuICBtZXNoOiBUSFJFRS5PYmplY3QzRDtcbiAgb3BlblByb2dyZXNzOiBudW1iZXI7XG4gIGJhc2VZOiBudW1iZXI7XG4gIGlzT3BlbjogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIFJ1bnRpbWVTd2l0Y2gge1xuICBkZWY6IFN3aXRjaERlZjtcbiAgbWVzaDogVEhSRUUuR3JvdXA7XG4gIG9yYk1lc2g6IFRIUkVFLk1lc2g7XG4gIGxpZ2h0OiBUSFJFRS5Qb2ludExpZ2h0O1xuICBiZWFtTWVzaDogVEhSRUUuTWVzaCB8IG51bGw7XG4gIGFjdGl2ZTogYm9vbGVhbjtcbiAgdGltZXI6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFJ1bnRpbWVDb2xsZWN0aWJsZSB7XG4gIGlkOiBzdHJpbmc7XG4gIGtpbmQ6ICdjb2luJyB8ICdrZXknIHwgJ3RyZWFzdXJlJyB8ICdydW5lc3RvbmUnO1xuICBwb3M6IFRIUkVFLlZlY3RvcjM7XG4gIG1lc2g6IFRIUkVFLk9iamVjdDNEO1xuICBjb2xsZWN0ZWQ6IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBSdW50aW1lQ2hlY2twb2ludCB7XG4gIGlkOiBzdHJpbmc7XG4gIHBvczogVEhSRUUuVmVjdG9yMztcbiAgbWVzaDogVEhSRUUuR3JvdXA7XG4gIGxpZ2h0OiBUSFJFRS5Qb2ludExpZ2h0O1xuICBhY3RpdmF0ZWQ6IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBSdW50aW1lRW5lbXkge1xuICBpZDogc3RyaW5nO1xuICBraW5kOiAnc3BlY3RlcicgfCAnc3RhbGtlcicgfCAnbWluaW9uJztcbiAgcG9zOiBUSFJFRS5WZWN0b3IzO1xuICB2ZWw6IFRIUkVFLlZlY3RvcjM7XG4gIHBhdHJvbDogVEhSRUUuVmVjdG9yM1tdO1xuICBwYXRyb2xJZHg6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbiAgaHA6IG51bWJlcjtcbiAgbWF4SHA6IG51bWJlcjtcbiAgbWVzaDogVEhSRUUuR3JvdXA7XG4gIGFnZ3JvU2hhZG93OiBib29sZWFuO1xuICBoaXRGbGFzaDogbnVtYmVyO1xuICBhdHRhY2tDZDogbnVtYmVyO1xuICBhbGl2ZTogYm9vbGVhbjtcbiAgaXNCb3NzTWluaW9uPzogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIFJ1bnRpbWVCb3NzIHtcbiAgZGVmOiBCb3NzRGVmO1xuICBob21lUG9zOiBUSFJFRS5WZWN0b3IzO1xuICBwb3M6IFRIUkVFLlZlY3RvcjM7XG4gIGhwOiBudW1iZXI7XG4gIG1heEhwOiBudW1iZXI7XG4gIG1lc2g6IFRIUkVFLkdyb3VwO1xuICB3ZWFwb25QaXZvdDogVEhSRUUuT2JqZWN0M0QgfCBudWxsO1xuICBjb3JlUGl2b3Q6IFRIUkVFLk9iamVjdDNEIHwgbnVsbDtcbiAgY29yZUxpZ2h0OiBUSFJFRS5Qb2ludExpZ2h0O1xuICBzaGllbGRHcm91cDogVEhSRUUuR3JvdXAgfCBudWxsO1xuICBzaGllbGRTaGVsbE1hdDogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwgfCBudWxsO1xuICBzaGllbGRXaXJlTWF0OiBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCB8IG51bGw7XG4gIHJpbmdNZXNoOiBUSFJFRS5NZXNoO1xuICBzdGF0ZTogJ2lkbGUnIHwgJ2NoYXNlJyB8ICd0ZWxlZ3JhcGgnIHwgJ3NsYW0nIHwgJ3JlY292ZXInIHwgJ3Z1bG5lcmFibGUnIHwgJ3N1bW1vbic7XG4gIHN0YXRlVGltZXI6IG51bWJlcjtcbiAgcGhhc2U6IDEgfCAyO1xuICBzaGllbGRVcDogYm9vbGVhbjtcbiAgc2lnaWxzUmVxdWlyZWQ6IG51bWJlcjtcbiAgdnVsbmVyYWJsZVRpbWVyOiBudW1iZXI7XG4gIHN1bW1vbkNvb2xkb3duOiBudW1iZXI7XG4gIHNoaWVsZEZsYXNoOiBudW1iZXI7XG4gIHNoaWVsZFRvYXN0Q2Q6IG51bWJlcjtcbiAgaGl0Rmxhc2g6IG51bWJlcjtcbiAgYWxpdmU6IGJvb2xlYW47XG4gIGFjdGl2ZTogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIEJ1cnN0UGFydGljbGUge1xuICBtZXNoOiBUSFJFRS5NZXNoO1xuICB2ZWw6IFRIUkVFLlZlY3RvcjM7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xufVxuXG5jb25zdCBCQVNFX1RFVEhFUiA9IDEyLjA7XG5jb25zdCBURVRIRVJfUEVSX1JVTkVTVE9ORSA9IDMuNTtcblxuZXhwb3J0IGNsYXNzIFNoYWRvd1N3aXRjaEdhbWUgZXh0ZW5kcyBFdmVudEVtaXR0ZXIge1xuICBwcml2YXRlIGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQ7XG4gIHByaXZhdGUgcmVuZGVyZXI6IFRIUkVFLldlYkdMUmVuZGVyZXI7XG4gIHByaXZhdGUgY29tcG9zZXI6IEVmZmVjdENvbXBvc2VyO1xuICBwcml2YXRlIGJsb29tUGFzczogVW5yZWFsQmxvb21QYXNzO1xuICBwcml2YXRlIHNjZW5lOiBUSFJFRS5TY2VuZTtcbiAgcHJpdmF0ZSBjYW1lcmE6IFRIUkVFLlBlcnNwZWN0aXZlQ2FtZXJhO1xuICBwcml2YXRlIHRpbWVyID0gbmV3IFRIUkVFLlRpbWVyKCk7XG5cbiAgcHJpdmF0ZSBhc3NldHM6IEFzc2V0QmFuaztcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9FbmdpbmU7XG4gIHB1YmxpYyBzYXZlOiBTYXZlRGF0YTtcblxuICBwcml2YXRlIHdvcmxkUm9vdCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwcml2YXRlIHNreU1lc2g6IFRIUkVFLk1lc2ggfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBkaXJMaWdodDogVEhSRUUuRGlyZWN0aW9uYWxMaWdodDtcbiAgcHJpdmF0ZSBoZW1pTGlnaHQ6IFRIUkVFLkhlbWlzcGhlcmVMaWdodDtcbiAgcHJpdmF0ZSBhbWJpZW50TW90ZXM6IFRIUkVFLlBvaW50cyB8IG51bGwgPSBudWxsO1xuXG4gIC8vIFBsYXllciAmIFNoYWRvd1xuICBwcml2YXRlIHBsYXllck1lc2g6IFRIUkVFLkdyb3VwIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc2hhZG93TWVzaDogVEhSRUUuR3JvdXAgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwbGF5ZXJQb3MgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCAwLCAxMCk7XG4gIHByaXZhdGUgcGxheWVyVmVsID0gbmV3IFRIUkVFLlZlY3RvcjMoKTtcbiAgcHJpdmF0ZSBwbGF5ZXJZYXcgPSAwO1xuICBwcml2YXRlIHBsYXllck9uR3JvdW5kID0gdHJ1ZTtcbiAgcHJpdmF0ZSBjb3lvdGVUaW1lciA9IDA7XG4gIHByaXZhdGUganVtcEJ1ZmZlciA9IDA7XG5cbiAgcHJpdmF0ZSBzaGFkb3dQb3MgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCAwLCAxMCk7XG4gIHByaXZhdGUgc2hhZG93VmVsID0gbmV3IFRIUkVFLlZlY3RvcjMoKTtcbiAgcHJpdmF0ZSBzaGFkb3dZYXcgPSAwO1xuICBwcml2YXRlIHNoYWRvd0RldGFjaGVkID0gZmFsc2U7XG4gIHByaXZhdGUgc2hhZG93QW5jaG9yZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBjb250cm9sbGluZzogQ29udHJvbFRhcmdldCA9ICdwbGF5ZXInO1xuICBwcml2YXRlIHN0cmV0Y2hlZFRpbWVyID0gMDtcbiAgcHJpdmF0ZSB0ZXRoZXJMaW5lOiBUSFJFRS5NZXNoIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdGV0aGVyTWF0OiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcblxuICAvLyBTdHJpa2UgVkZYXG4gIHByaXZhdGUgc3RyaWtlQXJjTWVzaDogVEhSRUUuTWVzaCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHN0cmlrZUFyY1RpbWVyID0gMDtcbiAgcHJpdmF0ZSBzdHJpa2VDb29sZG93biA9IDA7XG4gIHByaXZhdGUgZGFzaFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBkYXNoRGlyID0gbmV3IFRIUkVFLlZlY3RvcjMoKTtcblxuICAvLyBMZXZlbCBzdGF0ZVxuICBwcml2YXRlIGxldmVsOiBMZXZlbERlZiA9IExFVkVMU1swXTtcbiAgcHJpdmF0ZSBwbGF0Zm9ybXM6IFJ1bnRpbWVQbGF0Zm9ybVtdID0gW107XG4gIHByaXZhdGUgc3dpdGNoZXM6IFJ1bnRpbWVTd2l0Y2hbXSA9IFtdO1xuICBwcml2YXRlIGNvbGxlY3RpYmxlczogUnVudGltZUNvbGxlY3RpYmxlW10gPSBbXTtcbiAgcHJpdmF0ZSBjaGVja3BvaW50czogUnVudGltZUNoZWNrcG9pbnRbXSA9IFtdO1xuICBwcml2YXRlIGVuZW1pZXM6IFJ1bnRpbWVFbmVteVtdID0gW107XG4gIHByaXZhdGUgYm9zczogUnVudGltZUJvc3MgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwb3J0YWxHcm91cDogVEhSRUUuR3JvdXAgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwb3J0YWxMaWdodDogVEhSRUUuUG9pbnRMaWdodCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBvcnRhbFVubG9ja2VkID0gZmFsc2U7XG4gIHByaXZhdGUgcGFydGljbGVzOiBCdXJzdFBhcnRpY2xlW10gPSBbXTtcblxuICAvLyBHYW1lcGxheSBzdGF0c1xuICBwdWJsaWMgc2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gIHByaXZhdGUgaGVhbHRoID0gMTAwO1xuICBwcml2YXRlIG1heEhlYWx0aCA9IDEwMDtcbiAgcHJpdmF0ZSBsaXZlcyA9IDM7XG4gIHByaXZhdGUga2V5c0luTGV2ZWwgPSAwO1xuICBwcml2YXRlIHNjb3JlID0gMDtcbiAgcHJpdmF0ZSByZXNwYXduUG9zID0gbmV3IFRIUkVFLlZlY3RvcjMoKTtcbiAgcHJpdmF0ZSBpbnZ1bG5UaW1lciA9IDA7XG4gIHByaXZhdGUgc3RlcFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBlbGFwc2VkID0gMDtcbiAgcHJpdmF0ZSB0dXRvcmlhbEhpbnRTaG93biA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuXG4gIC8vIENhbWVyYSBvcmJpdFxuICBwcml2YXRlIGNhbVlhdyA9IDA7XG4gIHByaXZhdGUgY2FtUGl0Y2ggPSAwLjQyO1xuICBwcml2YXRlIGNhbURpc3QgPSAxMS41O1xuICBwcml2YXRlIGNhbUZvY3VzID0gbmV3IFRIUkVFLlZlY3RvcjMoKTtcbiAgcHJpdmF0ZSBjYW1TaGFrZSA9IDA7XG4gIHByaXZhdGUgaXNEcmFnZ2luZyA9IGZhbHNlO1xuICBwcml2YXRlIGRyYWdNb3ZlZCA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RQb2ludGVyWCA9IDA7XG4gIHByaXZhdGUgbGFzdFBvaW50ZXJZID0gMDtcblxuICAvLyBJbnB1dCBzdGF0ZVxuICBwcml2YXRlIGtleXNEb3duID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIHByaXZhdGUgcmFmSWQgPSAwO1xuICBwcml2YXRlIGh1ZEVtaXRBY2N1bSA9IDA7XG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcjogKCkgPT4gdm9pZDtcblxuICAvLyBTaGFyZWQgZ2VvbWV0cmllcyBmb3IgcGFydGljbGVzXG4gIHByaXZhdGUgcGFydEdlbyA9IG5ldyBUSFJFRS5PY3RhaGVkcm9uR2VvbWV0cnkoMC4xNCwgMCk7XG5cbiAgY29uc3RydWN0b3IoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCwgYXNzZXRzOiBBc3NldEJhbmssIGF1ZGlvOiBBdWRpb0VuZ2luZSwgc2F2ZTogU2F2ZURhdGEpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuY2FudmFzID0gY2FudmFzO1xuICAgIHRoaXMuYXNzZXRzID0gYXNzZXRzO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgICB0aGlzLnNhdmUgPSBzYXZlO1xuXG4gICAgdGhpcy5yZW5kZXJlciA9IG5ldyBUSFJFRS5XZWJHTFJlbmRlcmVyKHsgY2FudmFzLCBhbnRpYWxpYXM6IHRydWUsIHBvd2VyUHJlZmVyZW5jZTogJ2hpZ2gtcGVyZm9ybWFuY2UnIH0pO1xuICAgIHRoaXMucmVuZGVyZXIuc2V0UGl4ZWxSYXRpbyhNYXRoLm1pbih3aW5kb3cuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxLCAyKSk7XG4gICAgdGhpcy5yZW5kZXJlci5vdXRwdXRDb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gICAgdGhpcy5yZW5kZXJlci50b25lTWFwcGluZyA9IFRIUkVFLkFDRVNGaWxtaWNUb25lTWFwcGluZztcbiAgICB0aGlzLnJlbmRlcmVyLnRvbmVNYXBwaW5nRXhwb3N1cmUgPSAxLjEyO1xuICAgIHRoaXMucmVuZGVyZXIuc2hhZG93TWFwLmVuYWJsZWQgPSB0cnVlO1xuICAgIHRoaXMucmVuZGVyZXIuc2hhZG93TWFwLnR5cGUgPSBUSFJFRS5QQ0ZTaGFkb3dNYXA7XG5cbiAgICB0aGlzLnNjZW5lID0gbmV3IFRIUkVFLlNjZW5lKCk7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy53b3JsZFJvb3QpO1xuXG4gICAgdGhpcy5jYW1lcmEgPSBuZXcgVEhSRUUuUGVyc3BlY3RpdmVDYW1lcmEoNTYsIDE2IC8gOSwgMC4yLCAyNjApO1xuXG4gICAgdGhpcy5oZW1pTGlnaHQgPSBuZXcgVEhSRUUuSGVtaXNwaGVyZUxpZ2h0KDB4OWRlNmRmLCAweDI0M2IyYywgMS41KTtcbiAgICB0aGlzLnNjZW5lLmFkZCh0aGlzLmhlbWlMaWdodCk7XG5cbiAgICB0aGlzLmRpckxpZ2h0ID0gbmV3IFRIUkVFLkRpcmVjdGlvbmFsTGlnaHQoMHhmZmU5YmEsIDIuNSk7XG4gICAgdGhpcy5kaXJMaWdodC5wb3NpdGlvbi5zZXQoMTgsIDMyLCAxNik7XG4gICAgdGhpcy5kaXJMaWdodC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICB0aGlzLmRpckxpZ2h0LnNoYWRvdy5tYXBTaXplLnNldCgxMDI0LCAxMDI0KTtcbiAgICB0aGlzLmRpckxpZ2h0LnNoYWRvdy5jYW1lcmEubmVhciA9IDI7XG4gICAgdGhpcy5kaXJMaWdodC5zaGFkb3cuY2FtZXJhLmZhciA9IDkwO1xuICAgIGNvbnN0IGQgPSAyNjtcbiAgICB0aGlzLmRpckxpZ2h0LnNoYWRvdy5jYW1lcmEubGVmdCA9IC1kO1xuICAgIHRoaXMuZGlyTGlnaHQuc2hhZG93LmNhbWVyYS5yaWdodCA9IGQ7XG4gICAgdGhpcy5kaXJMaWdodC5zaGFkb3cuY2FtZXJhLnRvcCA9IGQ7XG4gICAgdGhpcy5kaXJMaWdodC5zaGFkb3cuY2FtZXJhLmJvdHRvbSA9IC1kO1xuICAgIHRoaXMuZGlyTGlnaHQuc2hhZG93LmJpYXMgPSAtMC4wMDA4O1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMuZGlyTGlnaHQpO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMuZGlyTGlnaHQudGFyZ2V0KTtcblxuICAgIHRoaXMudGV0aGVyTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweDVjZThmZixcbiAgICAgIGVtaXNzaXZlOiAweDVjZThmZixcbiAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAyLjIsXG4gICAgICByb3VnaG5lc3M6IDAuMixcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgb3BhY2l0eTogMC45LFxuICAgIH0pO1xuXG4gICAgLy8gUG9zdC1wcm9jZXNzaW5nIGNvbXBvc2VyIChzaW5nbGUgY29uc2lzdGVudCBwaXBlbGluZSlcbiAgICB0aGlzLmNvbXBvc2VyID0gbmV3IEVmZmVjdENvbXBvc2VyKHRoaXMucmVuZGVyZXIpO1xuICAgIHRoaXMuY29tcG9zZXIuYWRkUGFzcyhuZXcgUmVuZGVyUGFzcyh0aGlzLnNjZW5lLCB0aGlzLmNhbWVyYSkpO1xuICAgIHRoaXMuYmxvb21QYXNzID0gbmV3IFVucmVhbEJsb29tUGFzcyhuZXcgVEhSRUUuVmVjdG9yMigxMjgwLCA3MjApLCAwLjM2LCAwLjQ1LCAwLjgpO1xuICAgIHRoaXMuY29tcG9zZXIuYWRkUGFzcyh0aGlzLmJsb29tUGFzcyk7XG4gICAgdGhpcy5jb21wb3Nlci5hZGRQYXNzKG5ldyBPdXRwdXRQYXNzKCkpO1xuXG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKCkgPT4gdGhpcy5oYW5kbGVSZXNpemUoKTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICB0aGlzLmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYmluZElucHV0KCk7XG4gICAgdGhpcy5oYW5kbGVSZXNpemUoKTtcbiAgICB0aGlzLmxvYWRMZXZlbCgwLCBmYWxzZSk7XG4gICAgdGhpcy5yZWdpc3RlcldpbmRvd0hhbmRsZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVSZXNpemUoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IE1hdGgubWF4KDEsIHdpbmRvdy5pbm5lcldpZHRoKTtcbiAgICBjb25zdCBoID0gTWF0aC5tYXgoMSwgd2luZG93LmlubmVySGVpZ2h0KTtcbiAgICB0aGlzLmNhbWVyYS5hc3BlY3QgPSB3IC8gaDtcbiAgICB0aGlzLmNhbWVyYS51cGRhdGVQcm9qZWN0aW9uTWF0cml4KCk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRTaXplKHcsIGgsIGZhbHNlKTtcbiAgICB0aGlzLmNvbXBvc2VyLnNldFNpemUodywgaCk7XG4gICAgdGhpcy5ibG9vbVBhc3MucmVzb2x1dGlvbi5zZXQodywgaCk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRMb29wKCk6IHZvaWQge1xuICAgIGNvbnN0IHRpY2sgPSAodGltZTogbnVtYmVyKSA9PiB7XG4gICAgICB0aGlzLnJhZklkID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xuICAgICAgdGhpcy50aW1lci51cGRhdGUodGltZSk7XG4gICAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDUsIE1hdGgubWF4KDAuMDAxLCB0aGlzLnRpbWVyLmdldERlbHRhKCkpKTtcbiAgICAgIHRoaXMuc3RlcChkdCk7XG4gICAgICB0aGlzLmNvbXBvc2VyLnJlbmRlcigpO1xuICAgIH07XG4gICAgdGhpcy5yYWZJZCA9IHJlcXVlc3RBbmltYXRpb25GcmFtZSh0aWNrKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRNYXhUZXRoZXIoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gQkFTRV9URVRIRVIgKyB0aGlzLnNhdmUucnVuZXN0b25lcyAqIFRFVEhFUl9QRVJfUlVORVNUT05FO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0V29ybGQoaW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNsYW1wZWQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbihMRVZFTFMubGVuZ3RoIC0gMSwgaW5kZXgpKTtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIHRoaXMubG9hZExldmVsKGNsYW1wZWQsIHRydWUpO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuc3luY1RvdWNoQ29udHJvbHMoKTtcbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgICBpZiAodGhpcy5sZXZlbC50dXRvcmlhbEhpbnRzICYmIHRoaXMubGV2ZWwudHV0b3JpYWxIaW50cy5sZW5ndGggPiAwKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgdGhpcy5sZXZlbC50dXRvcmlhbEhpbnRzWzBdKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke3RoaXMubGV2ZWwuc3VidGl0bGV9OiAke3RoaXMubGV2ZWwubmFtZX1gKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGF1c2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnNjcmVlbiA9ICdwYXVzZWQnO1xuICAgIHRoaXMua2V5c0Rvd24uY2xlYXIoKTtcbiAgICB0aGlzLnN5bmNUb3VjaENvbnRyb2xzKCk7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwdWJsaWMgcmVzdW1lKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BhdXNlZCcpIHJldHVybjtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnN5bmNUb3VjaENvbnRyb2xzKCk7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwdWJsaWMgcmV0dXJuVG9UaXRsZSgpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICd0aXRsZSc7XG4gICAgdGhpcy5rZXlzRG93bi5jbGVhcigpO1xuICAgIHRoaXMuc3luY1RvdWNoQ29udHJvbHMoKTtcbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHB1YmxpYyByZXN0YXJ0Q3VycmVudFdvcmxkKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhcnRXb3JsZCh0aGlzLmxldmVsLmluZGV4KTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY1RvdWNoQ29udHJvbHMoKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlID0gdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICBzZXRUb3VjaEdhbWVwYWQoYWN0aXZlLCAoZHgsIGR5KSA9PiB7XG4gICAgICBjb25zdCBzZW5zID0gMC4wMDQ1ICogdGhpcy5zYXZlLnNldHRpbmdzLmNhbWVyYVNlbnNpdGl2aXR5O1xuICAgICAgdGhpcy5jYW1ZYXcgLT0gZHggKiBzZW5zO1xuICAgICAgdGhpcy5jYW1QaXRjaCA9IE1hdGgubWF4KDAuMTgsIE1hdGgubWluKDEuMTgsIHRoaXMuY2FtUGl0Y2ggKyBkeSAqIHNlbnMpKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY2xlYXJXb3JsZCgpOiB2b2lkIHtcbiAgICB3aGlsZSAodGhpcy53b3JsZFJvb3QuY2hpbGRyZW4ubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgY2hpbGQgPSB0aGlzLndvcmxkUm9vdC5jaGlsZHJlblswXTtcbiAgICAgIHRoaXMud29ybGRSb290LnJlbW92ZShjaGlsZCk7XG4gICAgfVxuICAgIHRoaXMucGxhdGZvcm1zID0gW107XG4gICAgdGhpcy5zd2l0Y2hlcyA9IFtdO1xuICAgIHRoaXMuY29sbGVjdGlibGVzID0gW107XG4gICAgdGhpcy5jaGVja3BvaW50cyA9IFtdO1xuICAgIHRoaXMuZW5lbWllcyA9IFtdO1xuICAgIHRoaXMuYm9zcyA9IG51bGw7XG4gICAgdGhpcy5wYXJ0aWNsZXMgPSBbXTtcbiAgICB0aGlzLnBvcnRhbEdyb3VwID0gbnVsbDtcbiAgICB0aGlzLnBvcnRhbExpZ2h0ID0gbnVsbDtcbiAgICB0aGlzLnRldGhlckxpbmUgPSBudWxsO1xuICAgIHRoaXMuc3RyaWtlQXJjTWVzaCA9IG51bGw7XG4gICAgdGhpcy5hbWJpZW50TW90ZXMgPSBudWxsO1xuICAgIHRoaXMuc2t5TWVzaCA9IG51bGw7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkU2t5RG9tZSh0b3BIZXg6IG51bWJlciwgYm90dG9tSGV4OiBudW1iZXIpOiBUSFJFRS5NZXNoIHtcbiAgICBjb25zdCBnZW8gPSBuZXcgVEhSRUUuU3BoZXJlR2VvbWV0cnkoMTgwLCAyNCwgMTYpO1xuICAgIGNvbnN0IG1hdCA9IG5ldyBUSFJFRS5TaGFkZXJNYXRlcmlhbCh7XG4gICAgICBzaWRlOiBUSFJFRS5CYWNrU2lkZSxcbiAgICAgIGRlcHRoV3JpdGU6IGZhbHNlLFxuICAgICAgdW5pZm9ybXM6IHtcbiAgICAgICAgdG9wQ29sb3I6IHsgdmFsdWU6IG5ldyBUSFJFRS5Db2xvcih0b3BIZXgpIH0sXG4gICAgICAgIGJvdHRvbUNvbG9yOiB7IHZhbHVlOiBuZXcgVEhSRUUuQ29sb3IoYm90dG9tSGV4KSB9LFxuICAgICAgfSxcbiAgICAgIHZlcnRleFNoYWRlcjogYFxuICAgICAgICB2YXJ5aW5nIHZlYzMgdldvcmxkUG9zO1xuICAgICAgICB2b2lkIG1haW4oKSB7XG4gICAgICAgICAgdmVjNCB3cCA9IG1vZGVsTWF0cml4ICogdmVjNChwb3NpdGlvbiwgMS4wKTtcbiAgICAgICAgICB2V29ybGRQb3MgPSB3cC54eXo7XG4gICAgICAgICAgZ2xfUG9zaXRpb24gPSBwcm9qZWN0aW9uTWF0cml4ICogdmlld01hdHJpeCAqIHdwO1xuICAgICAgICB9XG4gICAgICBgLFxuICAgICAgZnJhZ21lbnRTaGFkZXI6IGBcbiAgICAgICAgdW5pZm9ybSB2ZWMzIHRvcENvbG9yO1xuICAgICAgICB1bmlmb3JtIHZlYzMgYm90dG9tQ29sb3I7XG4gICAgICAgIHZhcnlpbmcgdmVjMyB2V29ybGRQb3M7XG4gICAgICAgIHZvaWQgbWFpbigpIHtcbiAgICAgICAgICBmbG9hdCBoID0gbm9ybWFsaXplKHZXb3JsZFBvcykueTtcbiAgICAgICAgICBmbG9hdCB0ID0gY2xhbXAoaCAqIDAuODUgKyAwLjI1LCAwLjAsIDEuMCk7XG4gICAgICAgICAgZ2xfRnJhZ0NvbG9yID0gdmVjNChtaXgoYm90dG9tQ29sb3IsIHRvcENvbG9yLCBwb3codCwgMC43NSkpLCAxLjApO1xuICAgICAgICB9XG4gICAgICBgLFxuICAgIH0pO1xuICAgIHJldHVybiBuZXcgVEhSRUUuTWVzaChnZW8sIG1hdCk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkQW1iaWVudE1vdGVzKGNvbG9ySGV4OiBudW1iZXIpOiBUSFJFRS5Qb2ludHMge1xuICAgIGNvbnN0IGNvdW50ID0gMTQwO1xuICAgIGNvbnN0IHBvcyA9IG5ldyBGbG9hdDMyQXJyYXkoY291bnQgKiAzKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIHBvc1tpICogM10gPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA1ODtcbiAgICAgIHBvc1tpICogMyArIDFdID0gMC42ICsgTWF0aC5yYW5kb20oKSAqIDE0O1xuICAgICAgcG9zW2kgKiAzICsgMl0gPSAtNTAgKyBNYXRoLnJhbmRvbSgpICogNzg7XG4gICAgfVxuICAgIGNvbnN0IGdlbyA9IG5ldyBUSFJFRS5CdWZmZXJHZW9tZXRyeSgpO1xuICAgIGdlby5zZXRBdHRyaWJ1dGUoJ3Bvc2l0aW9uJywgbmV3IFRIUkVFLkJ1ZmZlckF0dHJpYnV0ZShwb3MsIDMpKTtcblxuICAgIGNvbnN0IGMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdjYW52YXMnKTtcbiAgICBjLndpZHRoID0gMzI7XG4gICAgYy5oZWlnaHQgPSAzMjtcbiAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoJzJkJyk7XG4gICAgaWYgKGN0eCkge1xuICAgICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCgxNiwgMTYsIDEsIDE2LCAxNiwgMTUpO1xuICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjU1LDI1NSwyNTUsMSknKTtcbiAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAuNDUsICdyZ2JhKDI1NSwyNTUsMjU1LDAuNjUpJyk7XG4gICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgyNTUsMjU1LDI1NSwwKScpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IGdyYWQ7XG4gICAgICBjdHguZmlsbFJlY3QoMCwgMCwgMzIsIDMyKTtcbiAgICB9XG4gICAgY29uc3Qgc3ByaXRlVGV4ID0gbmV3IFRIUkVFLkNhbnZhc1RleHR1cmUoYyk7XG5cbiAgICBjb25zdCBtYXQgPSBuZXcgVEhSRUUuUG9pbnRzTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IGNvbG9ySGV4LFxuICAgICAgbWFwOiBzcHJpdGVUZXgsXG4gICAgICBzaXplOiAwLjQyLFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjg1LFxuICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgICBibGVuZGluZzogVEhSRUUuQWRkaXRpdmVCbGVuZGluZyxcbiAgICB9KTtcbiAgICByZXR1cm4gbmV3IFRIUkVFLlBvaW50cyhnZW8sIG1hdCk7XG4gIH1cblxuICBwcml2YXRlIGxvYWRMZXZlbChpbmRleDogbnVtYmVyLCByZXNldEhlYWx0aDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuY2xlYXJXb3JsZCgpO1xuICAgIHRoaXMubGV2ZWwgPSBMRVZFTFNbaW5kZXhdO1xuICAgIHRoaXMudHV0b3JpYWxIaW50U2hvd24uY2xlYXIoKTtcbiAgICB0aGlzLmtleXNJbkxldmVsID0gMDtcbiAgICB0aGlzLnBvcnRhbFVubG9ja2VkID0gZmFsc2U7XG4gICAgdGhpcy5zaGFkb3dEZXRhY2hlZCA9IGZhbHNlO1xuICAgIHRoaXMuc2hhZG93QW5jaG9yZWQgPSBmYWxzZTtcbiAgICB0aGlzLmNvbnRyb2xsaW5nID0gJ3BsYXllcic7XG4gICAgdGhpcy5zdHJldGNoZWRUaW1lciA9IDA7XG4gICAgdGhpcy5zdHJpa2VDb29sZG93biA9IDA7XG4gICAgdGhpcy5kYXNoVGltZXIgPSAwO1xuICAgIGlmIChyZXNldEhlYWx0aCkge1xuICAgICAgdGhpcy5oZWFsdGggPSB0aGlzLm1heEhlYWx0aDtcbiAgICAgIHRoaXMubGl2ZXMgPSAzO1xuICAgIH1cblxuICAgIC8vIExpZ2h0aW5nICYgQXRtb3NwaGVyZVxuICAgIHRoaXMuc2NlbmUuZm9nID0gbmV3IFRIUkVFLkZvZyh0aGlzLmxldmVsLmZvZ0NvbG9yLCB0aGlzLmxldmVsLmZvZ05lYXIsIHRoaXMubGV2ZWwuZm9nRmFyKTtcbiAgICB0aGlzLmhlbWlMaWdodC5jb2xvci5zZXRIZXgodGhpcy5sZXZlbC5oZW1pU2t5KTtcbiAgICB0aGlzLmhlbWlMaWdodC5ncm91bmRDb2xvci5zZXRIZXgodGhpcy5sZXZlbC5oZW1pR3JvdW5kKTtcbiAgICB0aGlzLmhlbWlMaWdodC5pbnRlbnNpdHkgPSB0aGlzLmxldmVsLmhlbWlJbnRlbnNpdHk7XG4gICAgdGhpcy5kaXJMaWdodC5jb2xvci5zZXRIZXgodGhpcy5sZXZlbC5kaXJDb2xvcik7XG4gICAgdGhpcy5kaXJMaWdodC5pbnRlbnNpdHkgPSB0aGlzLmxldmVsLmRpckludGVuc2l0eTtcblxuICAgIHRoaXMuc2t5TWVzaCA9IHRoaXMuYnVpbGRTa3lEb21lKHRoaXMubGV2ZWwuc2t5VG9wLCB0aGlzLmxldmVsLnNreUJvdHRvbSk7XG4gICAgdGhpcy53b3JsZFJvb3QuYWRkKHRoaXMuc2t5TWVzaCk7XG5cbiAgICBjb25zdCBtb3RlQ29sb3IgPVxuICAgICAgdGhpcy5sZXZlbC50aGVtZSA9PT0gJ2ZvcmVzdCcgfHwgdGhpcy5sZXZlbC50aGVtZSA9PT0gJ3R1dG9yaWFsJ1xuICAgICAgICA/IDB4N2VmZmM2XG4gICAgICAgIDogdGhpcy5sZXZlbC50aGVtZSA9PT0gJ2Nhc3RsZSdcbiAgICAgICAgPyAweGZmYTY1Y1xuICAgICAgICA6IHRoaXMubGV2ZWwudGhlbWUgPT09ICd1bmRlcmdyb3VuZCdcbiAgICAgICAgPyAweDVjZThmZlxuICAgICAgICA6IHRoaXMubGV2ZWwudGhlbWUgPT09ICdzaGFkb3cnXG4gICAgICAgID8gMHhiNTdhZmZcbiAgICAgICAgOiAweGZmZTY5OTtcbiAgICB0aGlzLmFtYmllbnRNb3RlcyA9IHRoaXMuYnVpbGRBbWJpZW50TW90ZXMobW90ZUNvbG9yKTtcbiAgICB0aGlzLndvcmxkUm9vdC5hZGQodGhpcy5hbWJpZW50TW90ZXMpO1xuXG4gICAgLy8gUGxhdGZvcm1zLCBXYWxscywgU2hhZG93IEdhdGVzLCBMb2NrZWQgRG9vcnNcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5sZXZlbC5wbGF0Zm9ybXMpIHtcbiAgICAgIGNvbnN0IG9iaiA9IHRoaXMuY3JlYXRlUGxhdGZvcm1NZXNoKHApO1xuICAgICAgdGhpcy53b3JsZFJvb3QuYWRkKG9iaik7XG4gICAgICB0aGlzLnBsYXRmb3Jtcy5wdXNoKHtcbiAgICAgICAgZGVmOiBwLFxuICAgICAgICBtZXNoOiBvYmosXG4gICAgICAgIG9wZW5Qcm9ncmVzczogMCxcbiAgICAgICAgYmFzZVk6IHAueSxcbiAgICAgICAgaXNPcGVuOiBmYWxzZSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIFN3aXRjaGVzXG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMubGV2ZWwuc3dpdGNoZXMpIHtcbiAgICAgIGNvbnN0IHsgZ3JvdXAsIG9yYiwgbGlnaHQgfSA9IHRoaXMuY3JlYXRlU3dpdGNoTWVzaChzKTtcbiAgICAgIHRoaXMud29ybGRSb290LmFkZChncm91cCk7XG4gICAgICB0aGlzLnN3aXRjaGVzLnB1c2goeyBkZWY6IHMsIG1lc2g6IGdyb3VwLCBvcmJNZXNoOiBvcmIsIGxpZ2h0LCBiZWFtTWVzaDogbnVsbCwgYWN0aXZlOiBmYWxzZSwgdGltZXI6IDAgfSk7XG4gICAgfVxuXG4gICAgLy8gQ29sbGVjdGlibGVzXG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMubGV2ZWwuY29sbGVjdGlibGVzKSB7XG4gICAgICBjb25zdCBtZXNoID0gdGhpcy5jcmVhdGVDb2xsZWN0aWJsZU1lc2goYy5raW5kKTtcbiAgICAgIG1lc2gucG9zaXRpb24uc2V0KGMueCwgYy55LCBjLnopO1xuICAgICAgdGhpcy53b3JsZFJvb3QuYWRkKG1lc2gpO1xuICAgICAgdGhpcy5jb2xsZWN0aWJsZXMucHVzaCh7XG4gICAgICAgIGlkOiBjLmlkLFxuICAgICAgICBraW5kOiBjLmtpbmQsXG4gICAgICAgIHBvczogbmV3IFRIUkVFLlZlY3RvcjMoYy54LCBjLnksIGMueiksXG4gICAgICAgIG1lc2gsXG4gICAgICAgIGNvbGxlY3RlZDogZmFsc2UsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBDaGVja3BvaW50c1xuICAgIGZvciAoY29uc3QgY3Agb2YgdGhpcy5sZXZlbC5jaGVja3BvaW50cykge1xuICAgICAgY29uc3QgbWVzaCA9IHRoaXMuYXNzZXRzLmNsb25lTW9kZWwoJ2NoZWNrcG9pbnQnLCAxLjApO1xuICAgICAgbWVzaC5wb3NpdGlvbi5zZXQoY3AueCwgY3AueSwgY3Aueik7XG4gICAgICBjb25zdCBsaWdodCA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KDB4NGVmMmExLCAxLjUsIDkpO1xuICAgICAgbGlnaHQucG9zaXRpb24uc2V0KDAsIDIuMCwgMCk7XG4gICAgICBtZXNoLmFkZChsaWdodCk7XG4gICAgICB0aGlzLndvcmxkUm9vdC5hZGQobWVzaCk7XG4gICAgICB0aGlzLmNoZWNrcG9pbnRzLnB1c2goe1xuICAgICAgICBpZDogY3AuaWQsXG4gICAgICAgIHBvczogbmV3IFRIUkVFLlZlY3RvcjMoY3AueCwgY3AueSwgY3AueiksXG4gICAgICAgIG1lc2gsXG4gICAgICAgIGxpZ2h0LFxuICAgICAgICBhY3RpdmF0ZWQ6IGZhbHNlLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gRW5lbWllc1xuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmxldmVsLmVuZW1pZXMpIHtcbiAgICAgIGNvbnN0IG1lc2ggPSB0aGlzLmFzc2V0cy5jbG9uZU1vZGVsKCdzcGVjdGVyJywgZS5raW5kID09PSAnc3RhbGtlcicgPyAxLjEyIDogMS4wKTtcbiAgICAgIG1lc2gucG9zaXRpb24uc2V0KGUueCwgZS55LCBlLnopO1xuICAgICAgY29uc3QgZ2xvdyA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KGUua2luZCA9PT0gJ3N0YWxrZXInID8gMHhiNTVjZmYgOiAweGZmNTIzOCwgMi4yLCA4KTtcbiAgICAgIGdsb3cucG9zaXRpb24uc2V0KDAsIDEuMywgMCk7XG4gICAgICBtZXNoLmFkZChnbG93KTtcbiAgICAgIHRoaXMud29ybGRSb290LmFkZChtZXNoKTtcbiAgICAgIHRoaXMuZW5lbWllcy5wdXNoKHtcbiAgICAgICAgaWQ6IGUuaWQsXG4gICAgICAgIGtpbmQ6IGUua2luZCxcbiAgICAgICAgcG9zOiBuZXcgVEhSRUUuVmVjdG9yMyhlLngsIGUueSwgZS56KSxcbiAgICAgICAgdmVsOiBuZXcgVEhSRUUuVmVjdG9yMygpLFxuICAgICAgICBwYXRyb2w6IGUucGF0cm9sLm1hcCgocHQpID0+IG5ldyBUSFJFRS5WZWN0b3IzKHB0LngsIHB0LnksIHB0LnopKSxcbiAgICAgICAgcGF0cm9sSWR4OiAwLFxuICAgICAgICBzcGVlZDogZS5zcGVlZCxcbiAgICAgICAgaHA6IGUuaHAsXG4gICAgICAgIG1heEhwOiBlLmhwLFxuICAgICAgICBtZXNoLFxuICAgICAgICBhZ2dyb1NoYWRvdzogZmFsc2UsXG4gICAgICAgIGhpdEZsYXNoOiAwLFxuICAgICAgICBhdHRhY2tDZDogMCxcbiAgICAgICAgYWxpdmU6IHRydWUsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBCb3NzXG4gICAgaWYgKHRoaXMubGV2ZWwuYm9zcykge1xuICAgICAgY29uc3QgYiA9IHRoaXMubGV2ZWwuYm9zcztcbiAgICAgIGNvbnN0IG1vZGVsS2V5ID0gYi5tb2RlbEtleSA/PyAnYm9zc19zb3ZlcmVpZ24nO1xuICAgICAgY29uc3QgbWVzaCA9IHRoaXMuYXNzZXRzLmNsb25lTW9kZWwobW9kZWxLZXksIDEuMjUpO1xuICAgICAgbWVzaC5wb3NpdGlvbi5zZXQoYi54LCBiLnksIGIueik7XG4gICAgICBjb25zdCB3ZWFwb25QaXZvdCA9IG1lc2guZ2V0T2JqZWN0QnlOYW1lKCdXZWFwb25QaXZvdCcpIHx8IG51bGw7XG4gICAgICBjb25zdCBjb3JlUGl2b3QgPSBtZXNoLmdldE9iamVjdEJ5TmFtZSgnQm9zc0NvcmVQaXZvdCcpIHx8IG1lc2guZ2V0T2JqZWN0QnlOYW1lKCdCb3NzQ29yZScpIHx8IG51bGw7XG5cbiAgICAgIGNvbnN0IGJvc3NMaWdodCA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KGIuY29sb3IsIDQuMiwgMTYpO1xuICAgICAgYm9zc0xpZ2h0LnBvc2l0aW9uLnNldCgwLCAyLjYsIDApO1xuICAgICAgbWVzaC5hZGQoYm9zc0xpZ2h0KTtcblxuICAgICAgY29uc3QgY29yZUxpZ2h0ID0gbmV3IFRIUkVFLlBvaW50TGlnaHQoMHhmZmJlNDIsIGIuaGFzU2hpZWxkTWVjaGFuaWMgPyAxLjIgOiAzLjIsIDE0KTtcbiAgICAgIGNvcmVMaWdodC5wb3NpdGlvbi5zZXQoMCwgMS43NSwgMC41NSk7XG4gICAgICBtZXNoLmFkZChjb3JlTGlnaHQpO1xuXG4gICAgICAvLyBPcHRpb25hbCBEYXJrIEJhcnJpZXIgU2hpZWxkIERvbWUgZm9yIHNoaWVsZC1wdXp6bGUgYm9zc2VzXG4gICAgICBsZXQgc2hpZWxkR3JvdXA6IFRIUkVFLkdyb3VwIHwgbnVsbCA9IG51bGw7XG4gICAgICBsZXQgc2hpZWxkU2hlbGxNYXQ6IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsIHwgbnVsbCA9IG51bGw7XG4gICAgICBsZXQgc2hpZWxkV2lyZU1hdDogVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwgfCBudWxsID0gbnVsbDtcbiAgICAgIGlmIChiLmhhc1NoaWVsZE1lY2hhbmljKSB7XG4gICAgICAgIHNoaWVsZEdyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgICAgIHNoaWVsZEdyb3VwLnBvc2l0aW9uLnNldCgwLCAxLjc1LCAwKTtcblxuICAgICAgICBzaGllbGRTaGVsbE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICAgICAgY29sb3I6IDB4MmIxMjVjLFxuICAgICAgICAgIGVtaXNzaXZlOiAweDZkMjhkOSxcbiAgICAgICAgICBlbWlzc2l2ZUludGVuc2l0eTogMC45LFxuICAgICAgICAgIHJvdWdobmVzczogMC4yMixcbiAgICAgICAgICBtZXRhbG5lc3M6IDAuMixcbiAgICAgICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgICAgICBvcGFjaXR5OiAwLjE4LFxuICAgICAgICAgIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUsXG4gICAgICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgICAgIH0pO1xuICAgICAgICBjb25zdCBzaGVsbCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5JY29zYWhlZHJvbkdlb21ldHJ5KDEuOTUsIDEpLCBzaGllbGRTaGVsbE1hdCk7XG4gICAgICAgIHNoaWVsZEdyb3VwLmFkZChzaGVsbCk7XG5cbiAgICAgICAgc2hpZWxkV2lyZU1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICAgICAgY29sb3I6IDB4Yjc4NGZmLFxuICAgICAgICAgIHdpcmVmcmFtZTogdHJ1ZSxcbiAgICAgICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgICAgICBvcGFjaXR5OiAwLjU1LFxuICAgICAgICB9KTtcbiAgICAgICAgY29uc3Qgd2lyZSA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5JY29zYWhlZHJvbkdlb21ldHJ5KDIuMDIsIDEpLCBzaGllbGRXaXJlTWF0KTtcbiAgICAgICAgc2hpZWxkR3JvdXAuYWRkKHdpcmUpO1xuXG4gICAgICAgIG1lc2guYWRkKHNoaWVsZEdyb3VwKTtcbiAgICAgIH1cblxuICAgICAgdGhpcy53b3JsZFJvb3QuYWRkKG1lc2gpO1xuXG4gICAgICAvLyBUZWxlZ3JhcGhlZCBzaG9ja3dhdmUgLyB2dWxuZXJhYmxlIHRhcmdldCByaW5nXG4gICAgICBjb25zdCByaW5nR2VvID0gbmV3IFRIUkVFLlJpbmdHZW9tZXRyeSgwLjQsIDAuNzUsIDMyKTtcbiAgICAgIHJpbmdHZW8ucm90YXRlWCgtTWF0aC5QSSAvIDIpO1xuICAgICAgY29uc3QgcmluZ01hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICAgIGNvbG9yOiBiLmNvbG9yLFxuICAgICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgICAgb3BhY2l0eTogMC4wLFxuICAgICAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgICAgfSk7XG4gICAgICBjb25zdCByaW5nTWVzaCA9IG5ldyBUSFJFRS5NZXNoKHJpbmdHZW8sIHJpbmdNYXQpO1xuICAgICAgcmluZ01lc2gucG9zaXRpb24uc2V0KGIueCwgYi55ICsgMC4wOCwgYi56KTtcbiAgICAgIHRoaXMud29ybGRSb290LmFkZChyaW5nTWVzaCk7XG5cbiAgICAgIHRoaXMuYm9zcyA9IHtcbiAgICAgICAgZGVmOiBiLFxuICAgICAgICBob21lUG9zOiBuZXcgVEhSRUUuVmVjdG9yMyhiLngsIGIueSwgYi56KSxcbiAgICAgICAgcG9zOiBuZXcgVEhSRUUuVmVjdG9yMyhiLngsIGIueSwgYi56KSxcbiAgICAgICAgaHA6IGIuaHAsXG4gICAgICAgIG1heEhwOiBiLmhwLFxuICAgICAgICBtZXNoLFxuICAgICAgICB3ZWFwb25QaXZvdCxcbiAgICAgICAgY29yZVBpdm90LFxuICAgICAgICBjb3JlTGlnaHQsXG4gICAgICAgIHNoaWVsZEdyb3VwLFxuICAgICAgICBzaGllbGRTaGVsbE1hdCxcbiAgICAgICAgc2hpZWxkV2lyZU1hdCxcbiAgICAgICAgcmluZ01lc2gsXG4gICAgICAgIHN0YXRlOiAnaWRsZScsXG4gICAgICAgIHN0YXRlVGltZXI6IDEuNSxcbiAgICAgICAgcGhhc2U6IDEsXG4gICAgICAgIHNoaWVsZFVwOiBCb29sZWFuKGIuaGFzU2hpZWxkTWVjaGFuaWMpLFxuICAgICAgICBzaWdpbHNSZXF1aXJlZDogYi5oYXNTaGllbGRNZWNoYW5pYyA/IChiLnNpZ2lsc1BlclBoYXNlPy5bMF0gPz8gMikgOiAwLFxuICAgICAgICB2dWxuZXJhYmxlVGltZXI6IDAsXG4gICAgICAgIHN1bW1vbkNvb2xkb3duOiA3LjUsXG4gICAgICAgIHNoaWVsZEZsYXNoOiAwLFxuICAgICAgICBzaGllbGRUb2FzdENkOiAwLFxuICAgICAgICBoaXRGbGFzaDogMCxcbiAgICAgICAgYWxpdmU6IHRydWUsXG4gICAgICAgIGFjdGl2ZTogZmFsc2UsXG4gICAgICB9O1xuICAgIH1cblxuICAgIC8vIFByb3BzXG4gICAgZm9yIChjb25zdCBwciBvZiB0aGlzLmxldmVsLnByb3BzKSB7XG4gICAgICBjb25zdCBvYmogPSB0aGlzLmNyZWF0ZVByb3BNZXNoKHByLmtpbmQsIHByLnNjYWxlID8/IDEuMCk7XG4gICAgICBvYmoucG9zaXRpb24uc2V0KHByLngsIHByLnksIHByLnopO1xuICAgICAgaWYgKHByLnJvdFkpIG9iai5yb3RhdGlvbi55ID0gcHIucm90WTtcbiAgICAgIHRoaXMud29ybGRSb290LmFkZChvYmopO1xuICAgIH1cblxuICAgIC8vIEV4aXQgUG9ydGFsXG4gICAgdGhpcy5jcmVhdGVQb3J0YWxNZXNoKHRoaXMubGV2ZWwucG9ydGFsKTtcblxuICAgIC8vIFBsYXllciAmIFNoYWRvdyBNb2RlbHNcbiAgICB0aGlzLnBsYXllck1lc2ggPSB0aGlzLmFzc2V0cy5jbG9uZU1vZGVsKCd3YW5kZXJlcicsIDEuMCk7XG4gICAgdGhpcy5wbGF5ZXJQb3Muc2V0KHRoaXMubGV2ZWwuc3Bhd24ueCwgdGhpcy5sZXZlbC5zcGF3bi55LCB0aGlzLmxldmVsLnNwYXduLnopO1xuICAgIHRoaXMucmVzcGF3blBvcy5jb3B5KHRoaXMucGxheWVyUG9zKTtcbiAgICB0aGlzLnBsYXllclZlbC5zZXQoMCwgMCwgMCk7XG4gICAgdGhpcy5wbGF5ZXJZYXcgPSAwO1xuICAgIHRoaXMucGxheWVyTWVzaC5wb3NpdGlvbi5jb3B5KHRoaXMucGxheWVyUG9zKTtcbiAgICBjb25zdCBwTGlnaHQgPSBuZXcgVEhSRUUuUG9pbnRMaWdodCgweDZkZTZmZiwgMS44LCA3LjUpO1xuICAgIHBMaWdodC5wb3NpdGlvbi5zZXQoMCwgMS41LCAwKTtcbiAgICB0aGlzLnBsYXllck1lc2guYWRkKHBMaWdodCk7XG4gICAgdGhpcy53b3JsZFJvb3QuYWRkKHRoaXMucGxheWVyTWVzaCk7XG5cbiAgICB0aGlzLnNoYWRvd01lc2ggPSB0aGlzLmFzc2V0cy5jbG9uZU1vZGVsKCdzaGFkb3dfZm9ybScsIDEuMCk7XG4gICAgdGhpcy5zaGFkb3dQb3MuY29weSh0aGlzLnBsYXllclBvcyk7XG4gICAgdGhpcy5zaGFkb3dWZWwuc2V0KDAsIDAsIDApO1xuICAgIHRoaXMuc2hhZG93WWF3ID0gMDtcbiAgICB0aGlzLnNoYWRvd01lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgIGNvbnN0IHNMaWdodCA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KDB4YTg2YmZmLCAyLjgsIDkuNSk7XG4gICAgc0xpZ2h0LnBvc2l0aW9uLnNldCgwLCAxLjQsIDApO1xuICAgIHRoaXMuc2hhZG93TWVzaC5hZGQoc0xpZ2h0KTtcbiAgICB0aGlzLndvcmxkUm9vdC5hZGQodGhpcy5zaGFkb3dNZXNoKTtcblxuICAgIC8vIFN0cmlrZSBDcmVzY2VudCBWRlhcbiAgICBjb25zdCBhcmNHZW8gPSBuZXcgVEhSRUUuUmluZ0dlb21ldHJ5KDAuOSwgMi4yLCAxOCwgMSwgLU1hdGguUEkgKiAwLjQsIE1hdGguUEkgKiAwLjgpO1xuICAgIGFyY0dlby5yb3RhdGVYKC1NYXRoLlBJIC8gMik7XG4gICAgY29uc3QgYXJjTWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweGMyODVmZixcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgb3BhY2l0eTogMC44NSxcbiAgICAgIHNpZGU6IFRIUkVFLkRvdWJsZVNpZGUsXG4gICAgfSk7XG4gICAgdGhpcy5zdHJpa2VBcmNNZXNoID0gbmV3IFRIUkVFLk1lc2goYXJjR2VvLCBhcmNNYXQpO1xuICAgIHRoaXMuc3RyaWtlQXJjTWVzaC52aXNpYmxlID0gZmFsc2U7XG4gICAgdGhpcy53b3JsZFJvb3QuYWRkKHRoaXMuc3RyaWtlQXJjTWVzaCk7XG5cbiAgICAvLyBDYW1lcmEgcmVzZXQgZmFjaW5nIC1aIChjbGVhciBzaWdodGxpbmUgZG93biB0aGUgbGV2ZWwpXG4gICAgdGhpcy5jYW1ZYXcgPSAwO1xuICAgIHRoaXMuY2FtUGl0Y2ggPSAwLjM4O1xuICAgIHRoaXMuY2FtRm9jdXMuY29weSh0aGlzLnBsYXllclBvcykuYWRkKG5ldyBUSFJFRS5WZWN0b3IzKDAsIDEuNCwgMCkpO1xuICAgIHRoaXMudXBkYXRlQ2FtZXJhKDEuMCk7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVBsYXRmb3JtTWVzaChwOiBQbGF0Zm9ybURlZik6IFRIUkVFLk9iamVjdDNEIHtcbiAgICBpZiAocC5raW5kID09PSAnc2hhZG93R2F0ZScpIHtcbiAgICAgIC8vIE9ybmF0ZSBpcm9uIGJhciBwb3J0Y3VsbGlzIFx1MjAxNCBXYW5kZXJlciBpcyBibG9ja2VkLCBTaGFkb3cgc2xpcHMgcmlnaHQgdGhyb3VnaCFcbiAgICAgIGNvbnN0IGdyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgICBncm91cC5wb3NpdGlvbi5zZXQocC54LCBwLnksIHAueik7XG4gICAgICBjb25zdCBmcmFtZU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICAgIGNvbG9yOiAweDNiMzU1NCxcbiAgICAgICAgcm91Z2huZXNzOiAwLjM1LFxuICAgICAgICBtZXRhbG5lc3M6IDAuOCxcbiAgICAgICAgZW1pc3NpdmU6IDB4MmExODUwLFxuICAgICAgICBlbWlzc2l2ZUludGVuc2l0eTogMC40NSxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgZ2xvd01hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICAgIGNvbG9yOiAweDliNjZmZixcbiAgICAgICAgZW1pc3NpdmU6IDB4OWI2NmZmLFxuICAgICAgICBlbWlzc2l2ZUludGVuc2l0eTogMS44LFxuICAgICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgICAgb3BhY2l0eTogMC4yMixcbiAgICAgIH0pO1xuICAgICAgLy8gVG9wICYgYm90dG9tIHJhaWxzXG4gICAgICBjb25zdCByYWlsR2VvID0gbmV3IFRIUkVFLkJveEdlb21ldHJ5KHAudywgMC4yNCwgcC5kKTtcbiAgICAgIGNvbnN0IHRvcFJhaWwgPSBuZXcgVEhSRUUuTWVzaChyYWlsR2VvLCBmcmFtZU1hdCk7XG4gICAgICB0b3BSYWlsLnBvc2l0aW9uLnkgPSBwLmggKiAwLjUgLSAwLjEyO1xuICAgICAgY29uc3QgYm90UmFpbCA9IG5ldyBUSFJFRS5NZXNoKHJhaWxHZW8sIGZyYW1lTWF0KTtcbiAgICAgIGJvdFJhaWwucG9zaXRpb24ueSA9IC1wLmggKiAwLjUgKyAwLjEyO1xuICAgICAgZ3JvdXAuYWRkKHRvcFJhaWwsIGJvdFJhaWwpO1xuXG4gICAgICAvLyBWZXJ0aWNhbCBiYXJzXG4gICAgICBjb25zdCBiYXJzID0gTWF0aC5tYXgoNCwgTWF0aC5mbG9vcihNYXRoLm1heChwLncsIHAuZCkgLyAwLjg1KSk7XG4gICAgICBjb25zdCBiYXJHZW8gPSBuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgwLjA2LCAwLjA2LCBwLmgsIDgpO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBiYXJzOyBpKyspIHtcbiAgICAgICAgY29uc3QgdCA9IGJhcnMgPT09IDEgPyAwIDogaSAvIChiYXJzIC0gMSkgLSAwLjU7XG4gICAgICAgIGNvbnN0IGJhciA9IG5ldyBUSFJFRS5NZXNoKGJhckdlbywgZnJhbWVNYXQpO1xuICAgICAgICBpZiAocC5kID49IHAudykgYmFyLnBvc2l0aW9uLnogPSB0ICogKHAuZCAtIDAuMyk7XG4gICAgICAgIGVsc2UgYmFyLnBvc2l0aW9uLnggPSB0ICogKHAudyAtIDAuMyk7XG4gICAgICAgIGJhci5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICAgICAgZ3JvdXAuYWRkKGJhcik7XG4gICAgICB9XG4gICAgICAvLyBTdWJ0bGUgdHJhbnNsdWNlbnQgdmlvbGV0IHNoaW1tZXIgdmVpbCBzaWduYWxpbmcgXCJTaGFkb3cgUGFzc2FibGVcIlxuICAgICAgY29uc3QgdmVpbCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeShwLncgKiAwLjQsIHAuaCAtIDAuMywgcC5kIC0gMC4yKSwgZ2xvd01hdCk7XG4gICAgICBncm91cC5hZGQodmVpbCk7XG4gICAgICByZXR1cm4gZ3JvdXA7XG4gICAgfVxuXG4gICAgaWYgKHAua2luZCA9PT0gJ2xvY2tlZERvb3InKSB7XG4gICAgICBjb25zdCBncm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICAgICAgZ3JvdXAucG9zaXRpb24uc2V0KHAueCwgcC55LCBwLnopO1xuICAgICAgY29uc3QgdGV4ID0gdGhpcy5hc3NldHMuZ2V0VGV4dHVyZSgnY2FzdGxlJywgTWF0aC5tYXgoMSwgcC53IC8gMyksIE1hdGgubWF4KDEsIHAuaCAvIDMpKTtcbiAgICAgIGNvbnN0IG1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICAgIG1hcDogdGV4IHx8IHVuZGVmaW5lZCxcbiAgICAgICAgY29sb3I6IDB4NTY0YzZiLFxuICAgICAgICByb3VnaG5lc3M6IDAuNSxcbiAgICAgICAgbWV0YWxuZXNzOiAwLjQsXG4gICAgICB9KTtcbiAgICAgIGNvbnN0IHNsYWIgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkocC53LCBwLmgsIHAuZCksIG1hdCk7XG4gICAgICBzbGFiLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgICAgc2xhYi5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICAgIGdyb3VwLmFkZChzbGFiKTtcblxuICAgICAgLy8gR2xvd2luZyBzZWFsIGVtYmxlbVxuICAgICAgY29uc3Qgc2VhbCA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuT2N0YWhlZHJvbkdlb21ldHJ5KDAuNTUsIDApLFxuICAgICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgICAgIGNvbG9yOiAweGZmYzg2NCxcbiAgICAgICAgICBlbWlzc2l2ZTogMHhmZjliMzgsXG4gICAgICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDIuMixcbiAgICAgICAgICByb3VnaG5lc3M6IDAuMixcbiAgICAgICAgfSlcbiAgICAgICk7XG4gICAgICBzZWFsLnBvc2l0aW9uLnogPSBwLmQgKiAwLjUgKyAwLjEyO1xuICAgICAgZ3JvdXAuYWRkKHNlYWwpO1xuICAgICAgcmV0dXJuIGdyb3VwO1xuICAgIH1cblxuICAgIGNvbnN0IHJlcFggPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHAudyAvIDQpKTtcbiAgICBjb25zdCByZXBaID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChwLmQgLyA0KSk7XG4gICAgY29uc3QgdGV4S2V5ID0gcC5raW5kID09PSAnd2FsbCcgPyAnY2FzdGxlJyA6IHRoaXMubGV2ZWwuZ3JvdW5kVGV4dHVyZTtcbiAgICBjb25zdCB0ZXggPSB0aGlzLmFzc2V0cy5nZXRUZXh0dXJlKHRleEtleSwgcmVwWCwgcmVwWik7XG4gICAgY29uc3QgbWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIG1hcDogdGV4IHx8IHVuZGVmaW5lZCxcbiAgICAgIGNvbG9yOiBwLmNvbG9yID8/IChwLmtpbmQgPT09ICdicmlkZ2UnID8gMHhjZmQ2ZTggOiAweGZmZmZmZiksXG4gICAgICByb3VnaG5lc3M6IHAua2luZCA9PT0gJ2JyaWRnZScgPyAwLjQ1IDogMC43OCxcbiAgICAgIG1ldGFsbmVzczogcC5raW5kID09PSAnYnJpZGdlJyA/IDAuMjUgOiAwLjA4LFxuICAgIH0pO1xuICAgIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkocC53LCBwLmgsIHAuZCksIG1hdCk7XG4gICAgbWVzaC5wb3NpdGlvbi5zZXQocC54LCBwLnksIHAueik7XG4gICAgbWVzaC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICBtZXNoLmNhc3RTaGFkb3cgPSBwLmtpbmQgPT09ICd3YWxsJyB8fCBwLmtpbmQgPT09ICdwaWxsYXInO1xuICAgIHJldHVybiBtZXNoO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVTd2l0Y2hNZXNoKHM6IFN3aXRjaERlZik6IHsgZ3JvdXA6IFRIUkVFLkdyb3VwOyBvcmI6IFRIUkVFLk1lc2g7IGxpZ2h0OiBUSFJFRS5Qb2ludExpZ2h0IH0ge1xuICAgIGNvbnN0IGdyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgZ3JvdXAucG9zaXRpb24uc2V0KHMueCwgcy55LCBzLnopO1xuXG4gICAgaWYgKHMua2luZCA9PT0gJ2Jvc3NTaWdpbCcpIHtcbiAgICAgIGNvbnN0IGJhc2UgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMS4wLCAxLjI0LCAwLjM0LCA4KSxcbiAgICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4MjYyMTM4LCByb3VnaG5lc3M6IDAuNDUsIG1ldGFsbmVzczogMC41NSB9KVxuICAgICAgKTtcbiAgICAgIGJhc2UucG9zaXRpb24ueSA9IDAuMTc7XG4gICAgICBiYXNlLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgICAgZ3JvdXAuYWRkKGJhc2UpO1xuXG4gICAgICBjb25zdCBydW5lUmluZyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuVG9ydXNHZW9tZXRyeSgxLjE4LCAwLjA1NSwgOCwgMjQpLFxuICAgICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgICAgIGNvbG9yOiAweGE4NmJmZixcbiAgICAgICAgICBlbWlzc2l2ZTogMHg4YjQ1ZmYsXG4gICAgICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDIuMCxcbiAgICAgICAgICByb3VnaG5lc3M6IDAuMjUsXG4gICAgICAgIH0pXG4gICAgICApO1xuICAgICAgcnVuZVJpbmcucm90YXRpb24ueCA9IE1hdGguUEkgLyAyO1xuICAgICAgcnVuZVJpbmcucG9zaXRpb24ueSA9IDAuMTA7XG4gICAgICBncm91cC5hZGQocnVuZVJpbmcpO1xuXG4gICAgICBjb25zdCBvcmIgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLk9jdGFoZWRyb25HZW9tZXRyeSgwLjQ2LCAwKSxcbiAgICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgICAgICBjb2xvcjogMHhjMjhhZmYsXG4gICAgICAgICAgZW1pc3NpdmU6IDB4OWI1MmZmLFxuICAgICAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAyLjQsXG4gICAgICAgICAgcm91Z2huZXNzOiAwLjE4LFxuICAgICAgICAgIG1ldGFsbmVzczogMC4yLFxuICAgICAgICB9KVxuICAgICAgKTtcbiAgICAgIG9yYi5wb3NpdGlvbi55ID0gMS4zNTtcbiAgICAgIGdyb3VwLmFkZChvcmIpO1xuXG4gICAgICBjb25zdCBwbCA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KDB4YTg2YmZmLCAyLjgsIDEwKTtcbiAgICAgIHBsLnBvc2l0aW9uLnkgPSAxLjU7XG4gICAgICBncm91cC5hZGQocGwpO1xuXG4gICAgICByZXR1cm4geyBncm91cCwgb3JiLCBsaWdodDogcGwgfTtcbiAgICB9XG5cbiAgICBjb25zdCBiYXNlID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgwLjk1LCAxLjEsIDAuMjIsIDEyKSxcbiAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweDNiM2Y1Miwgcm91Z2huZXNzOiAwLjUsIG1ldGFsbmVzczogMC40IH0pXG4gICAgKTtcbiAgICBiYXNlLnBvc2l0aW9uLnkgPSAwLjExO1xuICAgIGJhc2UucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgZ3JvdXAuYWRkKGJhc2UpO1xuXG4gICAgY29uc3QgaXNDcnlzdGFsID0gcy5raW5kID09PSAnY3J5c3RhbCc7XG4gICAgY29uc3Qgb3JiR2VvID0gaXNDcnlzdGFsID8gbmV3IFRIUkVFLk9jdGFoZWRyb25HZW9tZXRyeSgwLjQ1LCAwKSA6IG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDAuNjgsIDAuNzIsIDAuMTQsIDEyKTtcbiAgICBjb25zdCBvcmJNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IGlzQ3J5c3RhbCA/IDB4NWNlOGZmIDogMHhmZmIzNDcsXG4gICAgICBlbWlzc2l2ZTogaXNDcnlzdGFsID8gMHgyZmI4ZmYgOiAweGZmOGMyYixcbiAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAxLjgsXG4gICAgICByb3VnaG5lc3M6IDAuMixcbiAgICB9KTtcbiAgICBjb25zdCBvcmIgPSBuZXcgVEhSRUUuTWVzaChvcmJHZW8sIG9yYk1hdCk7XG4gICAgb3JiLnBvc2l0aW9uLnkgPSBpc0NyeXN0YWwgPyAxLjE1IDogMC4yNjtcbiAgICBncm91cC5hZGQob3JiKTtcblxuICAgIGNvbnN0IHBsID0gbmV3IFRIUkVFLlBvaW50TGlnaHQoaXNDcnlzdGFsID8gMHg1Y2U4ZmYgOiAweGZmYTY0ZCwgMS44LCA3KTtcbiAgICBwbC5wb3NpdGlvbi55ID0gMS4yO1xuICAgIGdyb3VwLmFkZChwbCk7XG5cbiAgICByZXR1cm4geyBncm91cCwgb3JiLCBsaWdodDogcGwgfTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlQ29sbGVjdGlibGVNZXNoKGtpbmQ6ICdjb2luJyB8ICdrZXknIHwgJ3RyZWFzdXJlJyB8ICdydW5lc3RvbmUnKTogVEhSRUUuT2JqZWN0M0Qge1xuICAgIGlmIChraW5kID09PSAncnVuZXN0b25lJykge1xuICAgICAgY29uc3QgbSA9IHRoaXMuYXNzZXRzLmNsb25lTW9kZWwoJ3J1bmVzdG9uZScsIDEuMCk7XG4gICAgICBjb25zdCBsID0gbmV3IFRIUkVFLlBvaW50TGlnaHQoMHg1Y2U4ZmYsIDMuMCwgOSk7XG4gICAgICBsLnBvc2l0aW9uLnkgPSAxLjI7XG4gICAgICBtLmFkZChsKTtcbiAgICAgIHJldHVybiBtO1xuICAgIH1cbiAgICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgaWYgKGtpbmQgPT09ICdjb2luJykge1xuICAgICAgY29uc3QgZGlzYyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgwLjMyLCAwLjMyLCAwLjA5LCAxNCksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICAgICAgY29sb3I6IDB4ZmZkNTRmLFxuICAgICAgICAgIGVtaXNzaXZlOiAweGZmYTAwMCxcbiAgICAgICAgICBlbWlzc2l2ZUludGVuc2l0eTogMC43NSxcbiAgICAgICAgICByb3VnaG5lc3M6IDAuMjIsXG4gICAgICAgICAgbWV0YWxuZXNzOiAwLjg1LFxuICAgICAgICB9KVxuICAgICAgKTtcbiAgICAgIGRpc2Mucm90YXRpb24ueCA9IE1hdGguUEkgLyAyO1xuICAgICAgZy5hZGQoZGlzYyk7XG4gICAgfSBlbHNlIGlmIChraW5kID09PSAna2V5Jykge1xuICAgICAgY29uc3QgbWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgICAgY29sb3I6IDB4ZmZlMDY2LFxuICAgICAgICBlbWlzc2l2ZTogMHhmZmI3MDAsXG4gICAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAxLjQsXG4gICAgICAgIHJvdWdobmVzczogMC4yLFxuICAgICAgICBtZXRhbG5lc3M6IDAuOSxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgcmluZyA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Ub3J1c0dlb21ldHJ5KDAuMjQsIDAuMDYsIDgsIDE2KSwgbWF0KTtcbiAgICAgIHJpbmcucG9zaXRpb24ueSA9IDAuMjg7XG4gICAgICBjb25zdCBzaGFmdCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgwLjA5LCAwLjU2LCAwLjA5KSwgbWF0KTtcbiAgICAgIHNoYWZ0LnBvc2l0aW9uLnkgPSAtMC4xO1xuICAgICAgY29uc3QgdG9vdGggPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoMC4yMiwgMC4wOSwgMC4wOSksIG1hdCk7XG4gICAgICB0b290aC5wb3NpdGlvbi5zZXQoMC4xMiwgLTAuMjgsIDApO1xuICAgICAgZy5hZGQocmluZywgc2hhZnQsIHRvb3RoKTtcbiAgICAgIGNvbnN0IGwgPSBuZXcgVEhSRUUuUG9pbnRMaWdodCgweGZmZDI0ZCwgMi4yLCA3KTtcbiAgICAgIGcuYWRkKGwpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBUcmVhc3VyZSBjaGVzdFxuICAgICAgY29uc3QgY2hlc3QgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuODUsIDAuNTgsIDAuNTgpLFxuICAgICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHg2ZTQyMjIsIHJvdWdobmVzczogMC41NSwgbWV0YWxuZXNzOiAwLjI1IH0pXG4gICAgICApO1xuICAgICAgY29uc3QgYmFuZCA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMC45MCwgMC4xNCwgMC42MiksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICAgICAgY29sb3I6IDB4ZjBjMjRmLFxuICAgICAgICAgIGVtaXNzaXZlOiAweGI4ODIxYyxcbiAgICAgICAgICBlbWlzc2l2ZUludGVuc2l0eTogMC41LFxuICAgICAgICAgIG1ldGFsbmVzczogMC44NSxcbiAgICAgICAgICByb3VnaG5lc3M6IDAuMjUsXG4gICAgICAgIH0pXG4gICAgICApO1xuICAgICAgYmFuZC5wb3NpdGlvbi55ID0gMC4wNjtcbiAgICAgIGcuYWRkKGNoZXN0LCBiYW5kKTtcbiAgICB9XG4gICAgcmV0dXJuIGc7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVByb3BNZXNoKGtpbmQ6IHN0cmluZywgc2NhbGU6IG51bWJlcik6IFRIUkVFLk9iamVjdDNEIHtcbiAgICBpZiAoa2luZCA9PT0gJ3RyZWUnKSB7XG4gICAgICByZXR1cm4gdGhpcy5hc3NldHMuY2xvbmVNb2RlbCgndHJlZV9hbmNpZW50Jywgc2NhbGUpO1xuICAgIH1cbiAgICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgaWYgKGtpbmQgPT09ICd0b3JjaCcpIHtcbiAgICAgIGNvbnN0IHBvc3QgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMC4xNCwgMC4yLCAyLjIsIDgpLFxuICAgICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHgzYjM4NDQsIHJvdWdobmVzczogMC43LCBtZXRhbG5lc3M6IDAuMyB9KVxuICAgICAgKTtcbiAgICAgIHBvc3QucG9zaXRpb24ueSA9IDEuMTtcbiAgICAgIGNvbnN0IGZsYW1lID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICAgIG5ldyBUSFJFRS5PY3RhaGVkcm9uR2VvbWV0cnkoMC4yNiwgMCksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICAgICAgY29sb3I6IDB4ZmZhNjNiLFxuICAgICAgICAgIGVtaXNzaXZlOiAweGZmNmExYSxcbiAgICAgICAgICBlbWlzc2l2ZUludGVuc2l0eTogMy41LFxuICAgICAgICB9KVxuICAgICAgKTtcbiAgICAgIGZsYW1lLnBvc2l0aW9uLnkgPSAyLjQ1O1xuICAgICAgY29uc3QgbCA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KDB4ZmY4ZTNjLCAzLjIsIDEzKTtcbiAgICAgIGwucG9zaXRpb24ueSA9IDIuNjtcbiAgICAgIGcuYWRkKHBvc3QsIGZsYW1lLCBsKTtcbiAgICB9IGVsc2UgaWYgKGtpbmQgPT09ICdjcnlzdGFsJykge1xuICAgICAgY29uc3QgbWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgICAgY29sb3I6IDB4NjFlOGZmLFxuICAgICAgICBlbWlzc2l2ZTogMHgyYmI4ZmYsXG4gICAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAyLjIsXG4gICAgICAgIHJvdWdobmVzczogMC4xOCxcbiAgICAgIH0pO1xuICAgICAgY29uc3QgYzEgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQ29uZUdlb21ldHJ5KDAuNDUsIDIuNCwgNiksIG1hdCk7XG4gICAgICBjMS5wb3NpdGlvbi55ID0gMS4yO1xuICAgICAgY29uc3QgYzIgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQ29uZUdlb21ldHJ5KDAuMjgsIDEuNSwgNiksIG1hdCk7XG4gICAgICBjMi5wb3NpdGlvbi5zZXQoMC4zNSwgMC43LCAwLjIpO1xuICAgICAgYzIucm90YXRpb24ueiA9IC0wLjM1O1xuICAgICAgY29uc3QgbCA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KDB4NWNlOGZmLCAyLjQsIDExKTtcbiAgICAgIGwucG9zaXRpb24ueSA9IDEuNjtcbiAgICAgIGcuYWRkKGMxLCBjMiwgbCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFBpbGxhclxuICAgICAgY29uc3QgY29sID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICAgIG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDAuNTUsIDAuNjUsIDUuMiwgMTApLFxuICAgICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgICAgIG1hcDogdGhpcy5hc3NldHMuZ2V0VGV4dHVyZSgnY2FzdGxlJywgMSwgMikgfHwgdW5kZWZpbmVkLFxuICAgICAgICAgIGNvbG9yOiAweGJjYjhjYyxcbiAgICAgICAgICByb3VnaG5lc3M6IDAuNjUsXG4gICAgICAgIH0pXG4gICAgICApO1xuICAgICAgY29sLnBvc2l0aW9uLnkgPSAyLjY7XG4gICAgICBjb2wuY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICBjb2wucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgICBnLmFkZChjb2wpO1xuICAgIH1cbiAgICBnLnNjYWxlLnNldFNjYWxhcihzY2FsZSk7XG4gICAgcmV0dXJuIGc7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVBvcnRhbE1lc2gocG9zOiBWZWMzKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICAgIGcucG9zaXRpb24uc2V0KHBvcy54LCBwb3MueSwgcG9zLnopO1xuICAgIGNvbnN0IGFyY2hNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHg0NTQwNWMsIHJvdWdobmVzczogMC40NSwgbWV0YWxuZXNzOiAwLjUgfSk7XG4gICAgY29uc3QgcmluZyA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Ub3J1c0dlb21ldHJ5KDIuMSwgMC4yNiwgMTAsIDI4LCBNYXRoLlBJKSwgYXJjaE1hdCk7XG4gICAgcmluZy5wb3NpdGlvbi55ID0gMi4wO1xuICAgIGNvbnN0IHBMID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuNTUsIDIuMiwgMC41NSksIGFyY2hNYXQpO1xuICAgIHBMLnBvc2l0aW9uLnNldCgtMi4xLCAxLjEsIDApO1xuICAgIGNvbnN0IHBSID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuNTUsIDIuMiwgMC41NSksIGFyY2hNYXQpO1xuICAgIHBSLnBvc2l0aW9uLnNldCgyLjEsIDEuMSwgMCk7XG5cbiAgICBjb25zdCBjb3JlID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuQ2lyY2xlR2VvbWV0cnkoMS44NSwgMjQpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgICAgY29sb3I6IDB4NGVmMmExLFxuICAgICAgICBlbWlzc2l2ZTogMHgyYWQ2ODUsXG4gICAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAyLjIsXG4gICAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgICBvcGFjaXR5OiAwLjcyLFxuICAgICAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgICAgfSlcbiAgICApO1xuICAgIGNvcmUubmFtZSA9ICdQb3J0YWxDb3JlJztcbiAgICBjb3JlLnBvc2l0aW9uLnkgPSAyLjA7XG5cbiAgICBjb25zdCBsaWdodCA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KDB4NGVmMmExLCAzLjgsIDE1KTtcbiAgICBsaWdodC5wb3NpdGlvbi55ID0gMi4yO1xuICAgIGcuYWRkKHJpbmcsIHBMLCBwUiwgY29yZSwgbGlnaHQpO1xuICAgIHRoaXMud29ybGRSb290LmFkZChnKTtcbiAgICB0aGlzLnBvcnRhbEdyb3VwID0gZztcbiAgICB0aGlzLnBvcnRhbExpZ2h0ID0gbGlnaHQ7XG4gIH1cblxuICBwcml2YXRlIHNwYXduUGFydGljbGVzKHBvczogVEhSRUUuVmVjdG9yMywgY29sb3JIZXg6IG51bWJlciwgY291bnQgPSAxMiwgc3BlZWQgPSA0LjIpOiB2b2lkIHtcbiAgICBjb25zdCBtYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogY29sb3JIZXgsIHRyYW5zcGFyZW50OiB0cnVlLCBvcGFjaXR5OiAxIH0pO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgbSA9IG5ldyBUSFJFRS5NZXNoKHRoaXMucGFydEdlbywgbWF0LmNsb25lKCkpO1xuICAgICAgbS5wb3NpdGlvbi5jb3B5KHBvcyk7XG4gICAgICBjb25zdCBhbmcgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgICBjb25zdCBzcGQgPSAoMC4zNSArIE1hdGgucmFuZG9tKCkgKiAwLjg1KSAqIHNwZWVkO1xuICAgICAgY29uc3QgdmVsID0gbmV3IFRIUkVFLlZlY3RvcjMoTWF0aC5jb3MoYW5nKSAqIHNwZCwgMS41ICsgTWF0aC5yYW5kb20oKSAqIHNwZWVkICogMC43LCBNYXRoLnNpbihhbmcpICogc3BkKTtcbiAgICAgIHRoaXMud29ybGRSb290LmFkZChtKTtcbiAgICAgIHRoaXMucGFydGljbGVzLnB1c2goeyBtZXNoOiBtLCB2ZWwsIGxpZmU6IDAuNTUgKyBNYXRoLnJhbmRvbSgpICogMC4zNSwgbWF4TGlmZTogMC45IH0pO1xuICAgIH1cbiAgfVxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgLy8gQUJJTElUSUVTXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgcHVibGljIHRyaWdnZXJTaGFkb3dTd2l0Y2goKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5zaGFkb3dEZXRhY2hlZCkge1xuICAgICAgdGhpcy5zaGFkb3dEZXRhY2hlZCA9IHRydWU7XG4gICAgICB0aGlzLnNoYWRvd0FuY2hvcmVkID0gZmFsc2U7XG4gICAgICB0aGlzLmNvbnRyb2xsaW5nID0gJ3NoYWRvdyc7XG4gICAgICAvLyBTcGF3biBzaGFkb3cgc2xpZ2h0bHkgZm9yd2FyZCBmcm9tIHdhbmRlcmVyXG4gICAgICBjb25zdCBmd2RYID0gLU1hdGguc2luKHRoaXMucGxheWVyWWF3KTtcbiAgICAgIGNvbnN0IGZ3ZFogPSAtTWF0aC5jb3ModGhpcy5wbGF5ZXJZYXcpO1xuICAgICAgdGhpcy5zaGFkb3dQb3Muc2V0KFxuICAgICAgICB0aGlzLnBsYXllclBvcy54ICsgZndkWCAqIDEuNCxcbiAgICAgICAgdGhpcy5wbGF5ZXJQb3MueSxcbiAgICAgICAgdGhpcy5wbGF5ZXJQb3MueiArIGZ3ZFogKiAxLjRcbiAgICAgICk7XG4gICAgICB0aGlzLnNoYWRvd1lhdyA9IHRoaXMucGxheWVyWWF3O1xuICAgICAgaWYgKHRoaXMuc2hhZG93TWVzaCkgdGhpcy5zaGFkb3dNZXNoLnZpc2libGUgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdzaGFkb3dfc3dpdGNoJywgMC45KTtcbiAgICAgIHRoaXMuc3Bhd25QYXJ0aWNsZXModGhpcy5zaGFkb3dQb3MuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgMSwgMCkpLCAweGE4NmJmZiwgMTYsIDQuNSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY29udHJvbGxpbmcgPSB0aGlzLmNvbnRyb2xsaW5nID09PSAncGxheWVyJyA/ICdzaGFkb3cnIDogJ3BsYXllcic7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3NoYWRvd19zd2l0Y2gnLCAwLjcpO1xuICAgIH1cbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyU2hhZG93UmVjYWxsKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8ICF0aGlzLnNoYWRvd0RldGFjaGVkKSByZXR1cm47XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICB0aGlzLnNwYXduUGFydGljbGVzKHRoaXMuc2hhZG93UG9zLmNsb25lKCkuYWRkKG5ldyBUSFJFRS5WZWN0b3IzKDAsIDEsIDApKSwgMHg1Y2U4ZmYsIDE0LCA0LjApO1xuICAgIHRoaXMuc2hhZG93RGV0YWNoZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNoYWRvd0FuY2hvcmVkID0gZmFsc2U7XG4gICAgdGhpcy5jb250cm9sbGluZyA9ICdwbGF5ZXInO1xuICAgIHRoaXMuc3RyZXRjaGVkVGltZXIgPSAwO1xuICAgIHRoaXMuc2hhZG93UG9zLmNvcHkodGhpcy5wbGF5ZXJQb3MpO1xuICAgIGlmICh0aGlzLnNoYWRvd01lc2gpIHRoaXMuc2hhZG93TWVzaC52aXNpYmxlID0gZmFsc2U7XG4gICAgaWYgKHRoaXMudGV0aGVyTGluZSkgdGhpcy50ZXRoZXJMaW5lLnZpc2libGUgPSBmYWxzZTtcbiAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbmVtaWVzKSBlLmFnZ3JvU2hhZG93ID0gZmFsc2U7XG4gICAgdGhpcy5hdWRpby5wbGF5KCdyZWNhbGwnLCAwLjg1KTtcbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyU2hhZG93QW5jaG9yKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgaWYgKCF0aGlzLnNhdmUuYW5jaG9yVW5sb2NrZWQgJiYgdGhpcy5sZXZlbC5pbmRleCA8IDIpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnRmluZCBhIGdsb3dpbmcgUnVuZXN0b25lIHRvIHVubG9jayBTaGFkb3cgQW5jaG9yIScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoIXRoaXMuc2hhZG93RGV0YWNoZWQpIHtcbiAgICAgIHRoaXMudHJpZ2dlclNoYWRvd1N3aXRjaCgpO1xuICAgIH1cbiAgICB0aGlzLnNoYWRvd0FuY2hvcmVkID0gIXRoaXMuc2hhZG93QW5jaG9yZWQ7XG4gICAgaWYgKHRoaXMuc2hhZG93QW5jaG9yZWQpIHtcbiAgICAgIHRoaXMuY29udHJvbGxpbmcgPSAncGxheWVyJztcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnU2hhZG93IEFuY2hvcmVkISBDb250cm9sIHJldHVybmVkIHRvIFdhbmRlcmVyLicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1NoYWRvdyBBbmNob3IgcmVsZWFzZWQuJyk7XG4gICAgfVxuICAgIHRoaXMuYXVkaW8ucGxheSgnc3dpdGNoJywgMC43NSk7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlclNoYWRvd1N0cmlrZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0cmlrZUNvb2xkb3duID4gMCkgcmV0dXJuO1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy5zdHJpa2VDb29sZG93biA9IDAuNjI7XG4gICAgdGhpcy5kYXNoVGltZXIgPSAwLjE4O1xuXG4gICAgY29uc3QgcG9zID0gdGhpcy5jb250cm9sbGluZyA9PT0gJ3NoYWRvdycgPyB0aGlzLnNoYWRvd1BvcyA6IHRoaXMucGxheWVyUG9zO1xuICAgIGNvbnN0IHlhdyA9IHRoaXMuY29udHJvbGxpbmcgPT09ICdzaGFkb3cnID8gdGhpcy5zaGFkb3dZYXcgOiB0aGlzLnBsYXllcllhdztcbiAgICB0aGlzLmRhc2hEaXIuc2V0KC1NYXRoLnNpbih5YXcpLCAwLCAtTWF0aC5jb3MoeWF3KSkubm9ybWFsaXplKCk7XG5cbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ2Rhc2gnLCAwLjkpO1xuICAgIGlmICh0aGlzLnN0cmlrZUFyY01lc2gpIHtcbiAgICAgIHRoaXMuc3RyaWtlQXJjTWVzaC5wb3NpdGlvbi5zZXQocG9zLnggKyB0aGlzLmRhc2hEaXIueCAqIDEuMSwgcG9zLnkgKyAxLjAsIHBvcy56ICsgdGhpcy5kYXNoRGlyLnogKiAxLjEpO1xuICAgICAgdGhpcy5zdHJpa2VBcmNNZXNoLnJvdGF0aW9uLnkgPSB5YXc7XG4gICAgICB0aGlzLnN0cmlrZUFyY01lc2gudmlzaWJsZSA9IHRydWU7XG4gICAgICB0aGlzLnN0cmlrZUFyY1RpbWVyID0gMC4yMjtcbiAgICB9XG4gICAgdGhpcy5zcGF3blBhcnRpY2xlcyhwb3MuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjModGhpcy5kYXNoRGlyLnggKiAxLjMsIDEuMCwgdGhpcy5kYXNoRGlyLnogKiAxLjMpKSwgMHhiNzdjZmYsIDEyLCA1LjIpO1xuXG4gICAgY29uc3Qgc3RyaWtlQ2VudGVyID0gcG9zLmNsb25lKCkuYWRkU2NhbGVkVmVjdG9yKHRoaXMuZGFzaERpciwgMS42KTtcbiAgICBjb25zdCBkbWcgPSB0aGlzLmNvbnRyb2xsaW5nID09PSAnc2hhZG93JyA/IDM1IDogMjQ7XG5cbiAgICAvLyBIaXQgZW5lbWllcyAmIHN1bW1vbmVkIHNoYWRvdyBtaW5pb25zXG4gICAgZm9yIChjb25zdCBlIG9mIHRoaXMuZW5lbWllcykge1xuICAgICAgaWYgKCFlLmFsaXZlKSBjb250aW51ZTtcbiAgICAgIGlmIChlLnBvcy5kaXN0YW5jZVRvKHN0cmlrZUNlbnRlcikgPCAzLjQpIHtcbiAgICAgICAgZS5ocCAtPSBkbWc7XG4gICAgICAgIGUuaGl0Rmxhc2ggPSAwLjIyO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2hpdCcsIDAuODUpO1xuICAgICAgICB0aGlzLnNwYXduUGFydGljbGVzKGUucG9zLmNsb25lKCkuYWRkKG5ldyBUSFJFRS5WZWN0b3IzKDAsIDEuMSwgMCkpLCAweGZmNmI1MiwgMTIsIDQuNSk7XG4gICAgICAgIGlmIChlLmhwIDw9IDApIHtcbiAgICAgICAgICBlLmFsaXZlID0gZmFsc2U7XG4gICAgICAgICAgZS5tZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IGUuaXNCb3NzTWluaW9uID8gMTAwIDogMTUwO1xuICAgICAgICAgIGlmIChlLmlzQm9zc01pbmlvbikge1xuICAgICAgICAgICAgLy8gUmV3YXJkIGRlZmVhdGluZyBzdW1tb25lZCBzaGFkb3cgbWluaW9ucyB3aXRoIGEgc21hbGwgdml0YWxpdHkgc2lwaG9uXG4gICAgICAgICAgICB0aGlzLmhlYWx0aCA9IE1hdGgubWluKHRoaXMubWF4SGVhbHRoLCB0aGlzLmhlYWx0aCArIDEwKTtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25QYXJ0aWNsZXMoZS5wb3MuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgMS4xLCAwKSksIDB4NGVmMmExLCAxOCwgNS41KTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5zcGF3blBhcnRpY2xlcyhlLnBvcy5jbG9uZSgpLmFkZChuZXcgVEhSRUUuVmVjdG9yMygwLCAxLjEsIDApKSwgMHhmZmFhNjYsIDIyLCA2LjApO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEhpdCBCb3NzXG4gICAgaWYgKHRoaXMuYm9zcyAmJiB0aGlzLmJvc3MuYWxpdmUpIHtcbiAgICAgIGlmICh0aGlzLmJvc3MucG9zLmRpc3RhbmNlVG8oc3RyaWtlQ2VudGVyKSA8IDQuNCkge1xuICAgICAgICBpZiAodGhpcy5ib3NzLnNoaWVsZFVwKSB7XG4gICAgICAgICAgLy8gRGVmbGVjdGVkIGJ5IERhcmsgQmFycmllclxuICAgICAgICAgIHRoaXMuYm9zcy5zaGllbGRGbGFzaCA9IDAuMzA7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzaGllbGRfYmxvY2snLCAwLjk1KTtcbiAgICAgICAgICB0aGlzLmNhbVNoYWtlID0gTWF0aC5tYXgodGhpcy5jYW1TaGFrZSwgMC4xNCk7XG4gICAgICAgICAgdGhpcy5zcGF3blBhcnRpY2xlcyh0aGlzLmJvc3MucG9zLmNsb25lKCkuYWRkKG5ldyBUSFJFRS5WZWN0b3IzKDAsIDEuOCwgMCkpLCAweGI0N2FmZiwgMTYsIDUuOCk7XG4gICAgICAgICAgaWYgKHRoaXMuYm9zcy5zaGllbGRUb2FzdENkIDw9IDApIHtcbiAgICAgICAgICAgIHRoaXMuYm9zcy5zaGllbGRUb2FzdENkID0gMi44O1xuICAgICAgICAgICAgY29uc3QgbGl0ID0gdGhpcy5nZXRMaXRCb3NzU2lnaWxzKCk7XG4gICAgICAgICAgICB0aGlzLmVtaXQoXG4gICAgICAgICAgICAgICd0b2FzdCcsXG4gICAgICAgICAgICAgIGBEYXJrIGJhcnJpZXIgZGVmbGVjdHMgeW91ciBzdHJpa2UhIEFjdGl2YXRlIGFyZW5hIFNoYWRvdyBTaWdpbHMgKCR7bGl0fS8ke3RoaXMuYm9zcy5zaWdpbHNSZXF1aXJlZH0pIHdpdGggeW91ciBTaGFkb3cgKEYpIWBcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIFZ1bG5lcmFibGUgY29yZSBleHBvc2VkIChvciBub24tc2hpZWxkIGJvc3MpXG4gICAgICAgICAgY29uc3QgY29yZURtZyA9IHRoaXMuYm9zcy5kZWYuaGFzU2hpZWxkTWVjaGFuaWNcbiAgICAgICAgICAgID8gdGhpcy5jb250cm9sbGluZyA9PT0gJ3NoYWRvdydcbiAgICAgICAgICAgICAgPyA0MlxuICAgICAgICAgICAgICA6IDMwXG4gICAgICAgICAgICA6IE1hdGgucm91bmQoZG1nICogKHRoaXMuYm9zcy5zdGF0ZSA9PT0gJ3JlY292ZXInID8gMS40NSA6IDEuMCkpO1xuICAgICAgICAgIHRoaXMuYm9zcy5ocCA9IE1hdGgubWF4KDAsIHRoaXMuYm9zcy5ocCAtIGNvcmVEbWcpO1xuICAgICAgICAgIHRoaXMuYm9zcy5oaXRGbGFzaCA9IDAuMjU7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdoaXQnLCAxLjApO1xuICAgICAgICAgIHRoaXMuY2FtU2hha2UgPSBNYXRoLm1heCh0aGlzLmNhbVNoYWtlLCAwLjI4KTtcbiAgICAgICAgICB0aGlzLnNwYXduUGFydGljbGVzKFxuICAgICAgICAgICAgdGhpcy5ib3NzLnBvcy5jbG9uZSgpLmFkZChuZXcgVEhSRUUuVmVjdG9yMygwLCAxLjgsIDApKSxcbiAgICAgICAgICAgIHRoaXMuYm9zcy5kZWYuaGFzU2hpZWxkTWVjaGFuaWMgPyAweGZmZDI0ZCA6IHRoaXMuYm9zcy5kZWYuY29sb3IsXG4gICAgICAgICAgICAyMixcbiAgICAgICAgICAgIDYuNVxuICAgICAgICAgICk7XG5cbiAgICAgICAgICBpZiAodGhpcy5ib3NzLmhwIDw9IDApIHtcbiAgICAgICAgICAgIHRoaXMuYm9zcy5hbGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5ib3NzLm1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5ib3NzLnJpbmdNZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgICAgICAgIGlmICh0aGlzLmJvc3Muc2hpZWxkR3JvdXApIHRoaXMuYm9zcy5zaGllbGRHcm91cC52aXNpYmxlID0gZmFsc2U7XG4gICAgICAgICAgICB0aGlzLnJlc2V0Qm9zc1NpZ2lscygpO1xuICAgICAgICAgICAgdGhpcy5jbGVhckJvc3NNaW5pb25zKCk7XG4gICAgICAgICAgICB0aGlzLmhlYWx0aCA9IE1hdGgubWluKHRoaXMubWF4SGVhbHRoLCB0aGlzLmhlYWx0aCArIDMwKTtcbiAgICAgICAgICAgIHRoaXMuc2NvcmUgKz0gMTAwMDtcbiAgICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgndmljdG9yeScsIDEuMCk7XG4gICAgICAgICAgICB0aGlzLnNwYXduUGFydGljbGVzKHRoaXMuYm9zcy5wb3MuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgMi4wLCAwKSksIDB4ZmZlMjdhLCA0NiwgOC41KTtcbiAgICAgICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgJHt0aGlzLmJvc3MuZGVmLm5hbWV9IHZhbnF1aXNoZWQhIFRoZSBSZWFsbSBQb3J0YWwgaXMgbm93IHVubG9ja2VkIWApO1xuICAgICAgICAgIH0gZWxzZSBpZiAoXG4gICAgICAgICAgICB0aGlzLmJvc3MuZGVmLmhhc1NoaWVsZE1lY2hhbmljICYmXG4gICAgICAgICAgICB0aGlzLmJvc3MucGhhc2UgPT09IDEgJiZcbiAgICAgICAgICAgIHRoaXMuYm9zcy5ocCA8PSB0aGlzLmJvc3MubWF4SHAgKiAwLjU1XG4gICAgICAgICAgKSB7XG4gICAgICAgICAgICAvLyBQaGFzZSBJSSB0cmFuc2l0aW9uIVxuICAgICAgICAgICAgdGhpcy5ib3NzLnBoYXNlID0gMjtcbiAgICAgICAgICAgIHRoaXMuYm9zcy5zaWdpbHNSZXF1aXJlZCA9IHRoaXMuYm9zcy5kZWYuc2lnaWxzUGVyUGhhc2U/LlsxXSA/PyAzO1xuICAgICAgICAgICAgdGhpcy5yZWZvcm1Cb3NzU2hpZWxkKHRydWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFjdGl2YXRlIG5lYXJieSBjcnlzdGFsIG9yIGJvc3NTaWdpbCBzd2l0Y2hlc1xuICAgIGZvciAoY29uc3Qgc3cgb2YgdGhpcy5zd2l0Y2hlcykge1xuICAgICAgaWYgKHN3LmFjdGl2ZSkgY29udGludWU7XG4gICAgICBpZiAoc3cuZGVmLmtpbmQgPT09ICdjcnlzdGFsJyB8fCBzdy5kZWYua2luZCA9PT0gJ2Jvc3NTaWdpbCcpIHtcbiAgICAgICAgaWYgKHN3LmRlZi5raW5kID09PSAnYm9zc1NpZ2lsJykge1xuICAgICAgICAgIGlmICghdGhpcy5ib3NzIHx8ICF0aGlzLmJvc3MuYWxpdmUgfHwgIXRoaXMuYm9zcy5zaGllbGRVcCkgY29udGludWU7XG4gICAgICAgICAgaWYgKHN3LmRlZi5zaGFkb3dPbmx5ICYmIHRoaXMuY29udHJvbGxpbmcgIT09ICdzaGFkb3cnKSBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBzd1BvcyA9IG5ldyBUSFJFRS5WZWN0b3IzKHN3LmRlZi54LCBzdy5kZWYueSwgc3cuZGVmLnopO1xuICAgICAgICBpZiAoc3dQb3MuZGlzdGFuY2VUbyhzdHJpa2VDZW50ZXIpIDwgMy42KSB7XG4gICAgICAgICAgdGhpcy5hY3RpdmF0ZVN3aXRjaChzdyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwcml2YXRlIGdldExpdEJvc3NTaWdpbHMoKTogbnVtYmVyIHtcbiAgICBsZXQgY291bnQgPSAwO1xuICAgIGZvciAoY29uc3Qgc3cgb2YgdGhpcy5zd2l0Y2hlcykge1xuICAgICAgaWYgKHN3LmRlZi5raW5kID09PSAnYm9zc1NpZ2lsJyAmJiBzdy5hY3RpdmUpIGNvdW50Kys7XG4gICAgfVxuICAgIHJldHVybiBjb3VudDtcbiAgfVxuXG4gIHByaXZhdGUgcmVzZXRCb3NzU2lnaWxzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3Qgc3cgb2YgdGhpcy5zd2l0Y2hlcykge1xuICAgICAgaWYgKHN3LmRlZi5raW5kICE9PSAnYm9zc1NpZ2lsJykgY29udGludWU7XG4gICAgICBzdy5hY3RpdmUgPSBmYWxzZTtcbiAgICAgIGNvbnN0IG1hdCA9IHN3Lm9yYk1lc2gubWF0ZXJpYWwgYXMgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gICAgICBtYXQuY29sb3Iuc2V0SGV4KDB4YzI4YWZmKTtcbiAgICAgIG1hdC5lbWlzc2l2ZS5zZXRIZXgoMHg5YjUyZmYpO1xuICAgICAgbWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gMi40O1xuICAgICAgc3cubGlnaHQuY29sb3Iuc2V0SGV4KDB4YTg2YmZmKTtcbiAgICAgIHN3LmxpZ2h0LmludGVuc2l0eSA9IDIuODtcbiAgICAgIGlmIChzdy5iZWFtTWVzaCkge1xuICAgICAgICB0aGlzLndvcmxkUm9vdC5yZW1vdmUoc3cuYmVhbU1lc2gpO1xuICAgICAgICBzdy5iZWFtTWVzaC5nZW9tZXRyeS5kaXNwb3NlKCk7XG4gICAgICAgIChzdy5iZWFtTWVzaC5tYXRlcmlhbCBhcyBUSFJFRS5NYXRlcmlhbCkuZGlzcG9zZSgpO1xuICAgICAgICBzdy5iZWFtTWVzaCA9IG51bGw7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzaGF0dGVyQm9zc1NoaWVsZCgpOiB2b2lkIHtcbiAgICBjb25zdCBiID0gdGhpcy5ib3NzO1xuICAgIGlmICghYiB8fCAhYi5hbGl2ZSkgcmV0dXJuO1xuICAgIGIuc2hpZWxkVXAgPSBmYWxzZTtcbiAgICBiLnN0YXRlID0gJ3Z1bG5lcmFibGUnO1xuICAgIGIudnVsbmVyYWJsZVRpbWVyID0gYi5waGFzZSA9PT0gMiA/IDcuNSA6IDguNTtcbiAgICBiLnN0YXRlVGltZXIgPSBiLnZ1bG5lcmFibGVUaW1lcjtcbiAgICBpZiAoYi5zaGllbGRHcm91cCkgYi5zaGllbGRHcm91cC52aXNpYmxlID0gZmFsc2U7XG4gICAgdGhpcy5yZXNldEJvc3NTaWdpbHMoKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ3NoaWVsZF9icmVhaycsIDEuMCk7XG4gICAgdGhpcy5jYW1TaGFrZSA9IE1hdGgubWF4KHRoaXMuY2FtU2hha2UsIDAuNDIpO1xuICAgIHRoaXMuc3Bhd25QYXJ0aWNsZXMoYi5wb3MuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgMS45LCAwKSksIDB4YjQ3YWZmLCAyOCwgNy44KTtcbiAgICB0aGlzLnNwYXduUGFydGljbGVzKGIucG9zLmNsb25lKCkuYWRkKG5ldyBUSFJFRS5WZWN0b3IzKDAsIDEuOSwgMCkpLCAweGZmZDI0ZCwgMjIsIDYuMik7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke2IuZGVmLm5hbWV9J3MgYmFycmllciBzaGF0dGVyZWQhIFN0cmlrZSBpdHMgZ2xvd2luZyBjb3JlIChKIC8gQ2xpY2spIWApO1xuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWZvcm1Cb3NzU2hpZWxkKGVudGVyaW5nUGhhc2UyOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgYiA9IHRoaXMuYm9zcztcbiAgICBpZiAoIWIgfHwgIWIuYWxpdmUpIHJldHVybjtcbiAgICBiLnNoaWVsZFVwID0gdHJ1ZTtcbiAgICBiLnZ1bG5lcmFibGVUaW1lciA9IDA7XG4gICAgYi5zdGF0ZSA9ICdjaGFzZSc7XG4gICAgYi5zdGF0ZVRpbWVyID0gZW50ZXJpbmdQaGFzZTIgPyAxLjggOiAyLjI7XG4gICAgYi5zdW1tb25Db29sZG93biA9IGVudGVyaW5nUGhhc2UyID8gMTEuMCA6IDkuMDtcbiAgICBpZiAoYi5zaGllbGRHcm91cCkgYi5zaGllbGRHcm91cC52aXNpYmxlID0gdHJ1ZTtcbiAgICB0aGlzLnJlc2V0Qm9zc1NpZ2lscygpO1xuICAgIHRoaXMuYXVkaW8ucGxheSgnc2hpZWxkX2Jsb2NrJywgMS4wKTtcbiAgICB0aGlzLmNhbVNoYWtlID0gTWF0aC5tYXgodGhpcy5jYW1TaGFrZSwgMC4zMik7XG4gICAgdGhpcy5zcGF3blBhcnRpY2xlcyhiLnBvcy5jbG9uZSgpLmFkZChuZXcgVEhSRUUuVmVjdG9yMygwLCAxLjgsIDApKSwgMHg5YjUyZmYsIDI2LCA3LjApO1xuXG4gICAgaWYgKGVudGVyaW5nUGhhc2UyKSB7XG4gICAgICBpZiAoYi5kZWYuc3VtbW9uc01pbmlvbnMpIHtcbiAgICAgICAgdGhpcy5zdW1tb25Cb3NzTWluaW9ucygyKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZW1pdChcbiAgICAgICAgJ3RvYXN0JyxcbiAgICAgICAgYFBoYXNlIElJISAke2IuZGVmLm5hbWV9IHJlaW5mb3JjZXMgaXRzIGJhcnJpZXIgKCR7Yi5zaWdpbHNSZXF1aXJlZH0gc2lnaWxzKSBhbmQgc3VtbW9ucyBTaGFkb3cgTWluaW9ucyFgXG4gICAgICApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7Yi5kZWYubmFtZX0gcmVmb3JtcyBpdHMgZGFyayBiYXJyaWVyISBSZS1hdHR1bmUgdGhlIGFyZW5hIFNoYWRvdyBTaWdpbHMhYCk7XG4gICAgfVxuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdW1tb25Cb3NzTWluaW9ucyhjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgYiA9IHRoaXMuYm9zcztcbiAgICBpZiAoIWIgfHwgIWIuYWxpdmUpIHJldHVybjtcbiAgICBjb25zdCBtYXhNaW5pb25zID0gYi5waGFzZSA9PT0gMiA/IDMgOiAyO1xuICAgIGNvbnN0IGN1cnJlbnRBbGl2ZSA9IHRoaXMuZW5lbWllcy5maWx0ZXIoKGUpID0+IGUuYWxpdmUgJiYgZS5pc0Jvc3NNaW5pb24pLmxlbmd0aDtcbiAgICBjb25zdCB0b1NwYXduID0gTWF0aC5taW4oY291bnQsIE1hdGgubWF4KDAsIG1heE1pbmlvbnMgLSBjdXJyZW50QWxpdmUpKTtcbiAgICBpZiAodG9TcGF3biA8PSAwKSByZXR1cm47XG5cbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ21pbmlvbl9zdW1tb24nLCAwLjkyKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRvU3Bhd247IGkrKykge1xuICAgICAgY29uc3QgYW5nID0gKE1hdGguUEkgKiAwLjM1ICsgaSAqIE1hdGguUEkgKiAwLjkpICsgTWF0aC5yYW5kb20oKSAqIDAuNTtcbiAgICAgIGNvbnN0IHJhZCA9IDUuMiArIE1hdGgucmFuZG9tKCkgKiAyLjI7XG4gICAgICBjb25zdCBzeCA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcChiLmhvbWVQb3MueCArIE1hdGguY29zKGFuZykgKiByYWQsIGIuaG9tZVBvcy54IC0gMTAsIGIuaG9tZVBvcy54ICsgMTApO1xuICAgICAgY29uc3Qgc3ogPSBUSFJFRS5NYXRoVXRpbHMuY2xhbXAoYi5ob21lUG9zLnogKyBNYXRoLnNpbihhbmcpICogcmFkLCBiLmhvbWVQb3MueiAtIDksIGIuaG9tZVBvcy56ICsgOSk7XG4gICAgICBjb25zdCBzcGF3blBvcyA9IG5ldyBUSFJFRS5WZWN0b3IzKHN4LCAwLCBzeik7XG5cbiAgICAgIGNvbnN0IG1lc2ggPSB0aGlzLmFzc2V0cy5jbG9uZU1vZGVsKCdzcGVjdGVyJywgMC44Nik7XG4gICAgICBtZXNoLnBvc2l0aW9uLmNvcHkoc3Bhd25Qb3MpO1xuICAgICAgY29uc3QgZ2xvdyA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KDB4Yjg0ZGZmLCAyLjQsIDgpO1xuICAgICAgZ2xvdy5wb3NpdGlvbi5zZXQoMCwgMS4yLCAwKTtcbiAgICAgIG1lc2guYWRkKGdsb3cpO1xuICAgICAgdGhpcy53b3JsZFJvb3QuYWRkKG1lc2gpO1xuXG4gICAgICBjb25zdCBwYXRyb2xBID0gbmV3IFRIUkVFLlZlY3RvcjMoXG4gICAgICAgIFRIUkVFLk1hdGhVdGlscy5jbGFtcChzeCAtIDMuNSwgYi5ob21lUG9zLnggLSAxMCwgYi5ob21lUG9zLnggKyAxMCksXG4gICAgICAgIDAsXG4gICAgICAgIFRIUkVFLk1hdGhVdGlscy5jbGFtcChzeiArIDMuMCwgYi5ob21lUG9zLnogLSA5LCBiLmhvbWVQb3MueiArIDkpXG4gICAgICApO1xuICAgICAgY29uc3QgcGF0cm9sQiA9IG5ldyBUSFJFRS5WZWN0b3IzKFxuICAgICAgICBUSFJFRS5NYXRoVXRpbHMuY2xhbXAoc3ggKyAzLjUsIGIuaG9tZVBvcy54IC0gMTAsIGIuaG9tZVBvcy54ICsgMTApLFxuICAgICAgICAwLFxuICAgICAgICBUSFJFRS5NYXRoVXRpbHMuY2xhbXAoc3ogLSAzLjAsIGIuaG9tZVBvcy56IC0gOSwgYi5ob21lUG9zLnogKyA5KVxuICAgICAgKTtcblxuICAgICAgdGhpcy5lbmVtaWVzLnB1c2goe1xuICAgICAgICBpZDogYG1pbmlvbl8ke0RhdGUubm93KCl9XyR7TWF0aC5yYW5kb20oKS50b1N0cmluZygzNikuc2xpY2UoMiwgNil9YCxcbiAgICAgICAga2luZDogJ21pbmlvbicsXG4gICAgICAgIHBvczogc3Bhd25Qb3MsXG4gICAgICAgIHZlbDogbmV3IFRIUkVFLlZlY3RvcjMoKSxcbiAgICAgICAgcGF0cm9sOiBbcGF0cm9sQSwgcGF0cm9sQl0sXG4gICAgICAgIHBhdHJvbElkeDogMCxcbiAgICAgICAgc3BlZWQ6IGIucGhhc2UgPT09IDIgPyA0LjQgOiAzLjcsXG4gICAgICAgIGhwOiAzNSxcbiAgICAgICAgbWF4SHA6IDM1LFxuICAgICAgICBtZXNoLFxuICAgICAgICBhZ2dyb1NoYWRvdzogZmFsc2UsXG4gICAgICAgIGhpdEZsYXNoOiAwLFxuICAgICAgICBhdHRhY2tDZDogMC42LFxuICAgICAgICBhbGl2ZTogdHJ1ZSxcbiAgICAgICAgaXNCb3NzTWluaW9uOiB0cnVlLFxuICAgICAgfSk7XG4gICAgICB0aGlzLnNwYXduUGFydGljbGVzKHNwYXduUG9zLmNsb25lKCkuYWRkKG5ldyBUSFJFRS5WZWN0b3IzKDAsIDEuMCwgMCkpLCAweGI0N2FmZiwgMTYsIDQuOCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjbGVhckJvc3NNaW5pb25zKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmVuZW1pZXMpIHtcbiAgICAgIGlmIChlLmlzQm9zc01pbmlvbiAmJiBlLmFsaXZlKSB7XG4gICAgICAgIGUuYWxpdmUgPSBmYWxzZTtcbiAgICAgICAgZS5tZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5zcGF3blBhcnRpY2xlcyhlLnBvcy5jbG9uZSgpLmFkZChuZXcgVEhSRUUuVmVjdG9yMygwLCAxLjAsIDApKSwgMHhmZmUyN2EsIDE2LCA1LjApO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYWN0aXZhdGVTd2l0Y2goc3c6IFJ1bnRpbWVTd2l0Y2gpOiB2b2lkIHtcbiAgICBpZiAoc3cuYWN0aXZlKSByZXR1cm47XG4gICAgc3cuYWN0aXZlID0gdHJ1ZTtcbiAgICBzdy50aW1lciA9IHN3LmRlZi5kdXJhdGlvbiA/PyAwO1xuICAgIGNvbnN0IG1hdCA9IHN3Lm9yYk1lc2gubWF0ZXJpYWwgYXMgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gICAgbWF0LmNvbG9yLnNldEhleCgweDRlZjJhMSk7XG4gICAgbWF0LmVtaXNzaXZlLnNldEhleCgweDRlZjJhMSk7XG4gICAgbWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gMy4yO1xuICAgIHN3LmxpZ2h0LmNvbG9yLnNldEhleCgweDRlZjJhMSk7XG4gICAgc3cubGlnaHQuaW50ZW5zaXR5ID0gMy44O1xuICAgIHRoaXMuYXVkaW8ucGxheSgnc3dpdGNoJywgMC45KTtcbiAgICB0aGlzLnNjb3JlICs9IDEwMDtcbiAgICB0aGlzLnNwYXduUGFydGljbGVzKG5ldyBUSFJFRS5WZWN0b3IzKHN3LmRlZi54LCBzdy5kZWYueSArIDAuOSwgc3cuZGVmLnopLCAweDRlZjJhMSwgMTYsIDQuNSk7XG5cbiAgICBpZiAoc3cuZGVmLmtpbmQgPT09ICdib3NzU2lnaWwnICYmIHRoaXMuYm9zcyAmJiB0aGlzLmJvc3MuYWxpdmUgJiYgdGhpcy5ib3NzLnNoaWVsZFVwKSB7XG4gICAgICBpZiAoIXRoaXMuYm9zcy5hY3RpdmUpIHtcbiAgICAgICAgdGhpcy5ib3NzLmFjdGl2ZSA9IHRydWU7XG4gICAgICB9XG4gICAgICBjb25zdCBsaXQgPSB0aGlzLmdldExpdEJvc3NTaWdpbHMoKTtcbiAgICAgIGlmIChsaXQgPj0gdGhpcy5ib3NzLnNpZ2lsc1JlcXVpcmVkKSB7XG4gICAgICAgIHRoaXMuc2hhdHRlckJvc3NTaGllbGQoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgJHtzdy5kZWYubGFiZWwgPz8gJ1NoYWRvdyBTaWdpbCd9IGF0dHVuZWQhICgke2xpdH0vJHt0aGlzLmJvc3Muc2lnaWxzUmVxdWlyZWR9KWApO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgJHtzdy5kZWYubGFiZWwgPz8gJ1N3aXRjaCd9IGFjdGl2YXRlZCFgKTtcbiAgfVxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgLy8gU0lNVUxBVElPTiBTVEVQXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgcHVibGljIHN0ZXAoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuZWxhcHNlZCArPSBkdDtcbiAgICB0aGlzLnVwZGF0ZUFtYmllbnRWaXN1YWxzKGR0KTtcblxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgLy8gR2VudGxlIGNpbmVtYXRpYyBvcmJpdCBhcm91bmQgdGhlIFdhbmRlcmVyIG9uIHRoZSB0aXRsZSBzY3JlZW5cbiAgICAgIHRoaXMuY2FtWWF3ID0gTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMC4yMikgKiAwLjU1O1xuICAgICAgdGhpcy5jYW1QaXRjaCA9IDAuMzI7XG4gICAgICB0aGlzLmNhbUZvY3VzLmNvcHkodGhpcy5wbGF5ZXJQb3MpLmFkZChuZXcgVEhSRUUuVmVjdG9yMygwLCAxLjUsIC0yLjUpKTtcbiAgICAgIHRoaXMudXBkYXRlQ2FtZXJhKGR0KTtcbiAgICAgIHRoaXMuYW5pbWF0ZUNoYXJhY3RlcnMoZHQsIGZhbHNlLCBmYWxzZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIHRoaXMuaW52dWxuVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmludnVsblRpbWVyIC0gZHQpO1xuICAgIHRoaXMuc3RyaWtlQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLnN0cmlrZUNvb2xkb3duIC0gZHQpO1xuICAgIHRoaXMuZGFzaFRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5kYXNoVGltZXIgLSBkdCk7XG4gICAgdGhpcy5jYW1TaGFrZSA9IE1hdGgubWF4KDAsIHRoaXMuY2FtU2hha2UgLSBkdCAqIDEuNCk7XG5cbiAgICBpZiAodGhpcy5zdHJpa2VBcmNUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuc3RyaWtlQXJjVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5zdHJpa2VBcmNNZXNoKSB7XG4gICAgICAgIGNvbnN0IHMgPSAxICsgKDAuMjIgLSB0aGlzLnN0cmlrZUFyY1RpbWVyKSAqIDMuMDtcbiAgICAgICAgdGhpcy5zdHJpa2VBcmNNZXNoLnNjYWxlLnNldChzLCAxLCBzKTtcbiAgICAgICAgaWYgKHRoaXMuc3RyaWtlQXJjVGltZXIgPD0gMCkgdGhpcy5zdHJpa2VBcmNNZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBLZXlib2FyZCBjYW1lcmEgeWF3IFEgLyBFXG4gICAgY29uc3QgY2FtU3BlZWQgPSAxLjkgKiB0aGlzLnNhdmUuc2V0dGluZ3MuY2FtZXJhU2Vuc2l0aXZpdHk7XG4gICAgaWYgKHRoaXMua2V5c0Rvd24uaGFzKCdLZXlRJykpIHRoaXMuY2FtWWF3ICs9IGNhbVNwZWVkICogZHQ7XG4gICAgaWYgKHRoaXMua2V5c0Rvd24uaGFzKCdLZXlFJykpIHRoaXMuY2FtWWF3IC09IGNhbVNwZWVkICogZHQ7XG5cbiAgICAvLyBIYXJkd2FyZSBnYW1lcGFkIHBvbGxpbmdcbiAgICB0aGlzLnBvbGxIYXJkd2FyZUdhbWVwYWQoZHQpO1xuXG4gICAgLy8gTW92ZSBhY3RpdmUgY2hhcmFjdGVyXG4gICAgY29uc3QgeyBtb3ZlZFBsYXllciwgbW92ZWRTaGFkb3cgfSA9IHRoaXMudXBkYXRlTW92ZW1lbnQoZHQpO1xuXG4gICAgLy8gVGV0aGVyIHBoeXNpY3MgJiB0ZW5zaW9uXG4gICAgdGhpcy51cGRhdGVUZXRoZXIoZHQpO1xuXG4gICAgLy8gU3dpdGNoZXMgJiBHYXRlc1xuICAgIHRoaXMudXBkYXRlU3dpdGNoZXNBbmRHYXRlcyhkdCk7XG5cbiAgICAvLyBDb2xsZWN0aWJsZXMgJiBDaGVja3BvaW50c1xuICAgIHRoaXMudXBkYXRlQ29sbGVjdGlibGVzQW5kQ2hlY2twb2ludHMoZHQpO1xuXG4gICAgLy8gRW5lbWllcyAmIEJvc3NcbiAgICB0aGlzLnVwZGF0ZUVuZW1pZXMoZHQpO1xuICAgIHRoaXMudXBkYXRlQm9zcyhkdCk7XG5cbiAgICAvLyBQb3J0YWwgY2hlY2tcbiAgICB0aGlzLnVwZGF0ZVBvcnRhbChkdCk7XG5cbiAgICAvLyBQYXJ0aWNsZXNcbiAgICB0aGlzLnVwZGF0ZVBhcnRpY2xlcyhkdCk7XG5cbiAgICAvLyBBbmltYXRlIG1vZGVsc1xuICAgIHRoaXMuYW5pbWF0ZUNoYXJhY3RlcnMoZHQsIG1vdmVkUGxheWVyLCBtb3ZlZFNoYWRvdyk7XG5cbiAgICAvLyBDYW1lcmEgZm9sbG93XG4gICAgY29uc3QgdGFyZ2V0UG9zID0gdGhpcy5jb250cm9sbGluZyA9PT0gJ3NoYWRvdycgJiYgdGhpcy5zaGFkb3dEZXRhY2hlZCA/IHRoaXMuc2hhZG93UG9zIDogdGhpcy5wbGF5ZXJQb3M7XG4gICAgdGhpcy5jYW1Gb2N1cy5sZXJwKG5ldyBUSFJFRS5WZWN0b3IzKHRhcmdldFBvcy54LCB0YXJnZXRQb3MueSArIDEuNDUsIHRhcmdldFBvcy56KSwgTWF0aC5taW4oMSwgZHQgKiA4LjUpKTtcbiAgICB0aGlzLnVwZGF0ZUNhbWVyYShkdCk7XG5cbiAgICAvLyBTaGFkb3ctY2FzdGluZyBsaWdodCBmb2xsb3dzIHBsYXllclxuICAgIHRoaXMuZGlyTGlnaHQucG9zaXRpb24uc2V0KHRhcmdldFBvcy54ICsgMTYsIHRhcmdldFBvcy55ICsgMjgsIHRhcmdldFBvcy56ICsgMTQpO1xuICAgIHRoaXMuZGlyTGlnaHQudGFyZ2V0LnBvc2l0aW9uLmNvcHkodGFyZ2V0UG9zKTtcblxuICAgIC8vIFR1dG9yaWFsIHByb2dyZXNzaXZlIGhpbnRzXG4gICAgaWYgKHRoaXMubGV2ZWwuaW5kZXggPT09IDAgJiYgdGhpcy5sZXZlbC50dXRvcmlhbEhpbnRzKSB7XG4gICAgICBpZiAoIXRoaXMudHV0b3JpYWxIaW50U2hvd24uaGFzKDEpICYmIHRoaXMucGxheWVyUG9zLnogPCAtNCkge1xuICAgICAgICB0aGlzLnR1dG9yaWFsSGludFNob3duLmFkZCgxKTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIHRoaXMubGV2ZWwudHV0b3JpYWxIaW50c1sxXSk7XG4gICAgICB9IGVsc2UgaWYgKCF0aGlzLnR1dG9yaWFsSGludFNob3duLmhhcygyKSAmJiB0aGlzLnBsYXllclBvcy56IDwgLTgpIHtcbiAgICAgICAgdGhpcy50dXRvcmlhbEhpbnRTaG93bi5hZGQoMik7XG4gICAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCB0aGlzLmxldmVsLnR1dG9yaWFsSGludHNbMl0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFBlcmlvZGljIEhVRCByZWZyZXNoXG4gICAgdGhpcy5odWRFbWl0QWNjdW0gKz0gZHQ7XG4gICAgaWYgKHRoaXMuaHVkRW1pdEFjY3VtID49IDAuMDYpIHtcbiAgICAgIHRoaXMuaHVkRW1pdEFjY3VtID0gMDtcbiAgICAgIHRoaXMuZW1pdEh1ZCgpO1xuICAgIH1cbiAgICB0aGlzLnN5bmNXaW5kb3dTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVNb3ZlbWVudChkdDogbnVtYmVyKTogeyBtb3ZlZFBsYXllcjogYm9vbGVhbjsgbW92ZWRTaGFkb3c6IGJvb2xlYW4gfSB7XG4gICAgbGV0IG1vdmVYID0gMDtcbiAgICBsZXQgbW92ZVogPSAwO1xuICAgIGlmICh0aGlzLmtleXNEb3duLmhhcygnS2V5VycpIHx8IHRoaXMua2V5c0Rvd24uaGFzKCdBcnJvd1VwJykpIG1vdmVaIC09IDE7XG4gICAgaWYgKHRoaXMua2V5c0Rvd24uaGFzKCdLZXlTJykgfHwgdGhpcy5rZXlzRG93bi5oYXMoJ0Fycm93RG93bicpKSBtb3ZlWiArPSAxO1xuICAgIGlmICh0aGlzLmtleXNEb3duLmhhcygnS2V5QScpIHx8IHRoaXMua2V5c0Rvd24uaGFzKCdBcnJvd0xlZnQnKSkgbW92ZVggLT0gMTtcbiAgICBpZiAodGhpcy5rZXlzRG93bi5oYXMoJ0tleUQnKSB8fCB0aGlzLmtleXNEb3duLmhhcygnQXJyb3dSaWdodCcpKSBtb3ZlWCArPSAxO1xuXG4gICAgY29uc3QgaXNSdW5uaW5nID0gdGhpcy5rZXlzRG93bi5oYXMoJ1NoaWZ0TGVmdCcpIHx8IHRoaXMua2V5c0Rvd24uaGFzKCdTaGlmdFJpZ2h0Jyk7XG4gICAgY29uc3QgaGFzSW5wdXQgPSBtb3ZlWCAhPT0gMCB8fCBtb3ZlWiAhPT0gMDtcblxuICAgIC8vIFRyYW5zZm9ybSBpbnB1dCBpbnRvIGNhbWVyYS1yZWxhdGl2ZSB3b3JsZCBYWlxuICAgIGNvbnN0IHdpc2ggPSBuZXcgVEhSRUUuVmVjdG9yMygpO1xuICAgIGlmIChoYXNJbnB1dCkge1xuICAgICAgY29uc3QgbGVuID0gTWF0aC5oeXBvdChtb3ZlWCwgbW92ZVopO1xuICAgICAgY29uc3QgbnggPSBtb3ZlWCAvIGxlbjtcbiAgICAgIGNvbnN0IG56ID0gbW92ZVogLyBsZW47XG4gICAgICBjb25zdCBzaW4gPSBNYXRoLnNpbih0aGlzLmNhbVlhdyk7XG4gICAgICBjb25zdCBjb3MgPSBNYXRoLmNvcyh0aGlzLmNhbVlhdyk7XG4gICAgICB3aXNoLnNldChueCAqIGNvcyArIG56ICogc2luLCAwLCAtbnggKiBzaW4gKyBueiAqIGNvcyk7XG4gICAgfVxuXG4gICAgbGV0IG1vdmVkUGxheWVyID0gZmFsc2U7XG4gICAgbGV0IG1vdmVkU2hhZG93ID0gZmFsc2U7XG5cbiAgICBpZiAodGhpcy5jb250cm9sbGluZyA9PT0gJ3BsYXllcicgfHwgIXRoaXMuc2hhZG93RGV0YWNoZWQpIHtcbiAgICAgIGNvbnN0IHNwZWVkID0gaXNSdW5uaW5nID8gOS44IDogNi44O1xuICAgICAgaWYgKHRoaXMuZGFzaFRpbWVyID4gMCkge1xuICAgICAgICB0aGlzLnBsYXllclZlbC54ID0gdGhpcy5kYXNoRGlyLnggKiAxNi41O1xuICAgICAgICB0aGlzLnBsYXllclZlbC56ID0gdGhpcy5kYXNoRGlyLnogKiAxNi41O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5wbGF5ZXJWZWwueCA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKHRoaXMucGxheWVyVmVsLngsIHdpc2gueCAqIHNwZWVkLCBNYXRoLm1pbigxLCBkdCAqIDEzKSk7XG4gICAgICAgIHRoaXMucGxheWVyVmVsLnogPSBUSFJFRS5NYXRoVXRpbHMubGVycCh0aGlzLnBsYXllclZlbC56LCB3aXNoLnogKiBzcGVlZCwgTWF0aC5taW4oMSwgZHQgKiAxMykpO1xuICAgICAgfVxuXG4gICAgICBpZiAoaGFzSW5wdXQpIHtcbiAgICAgICAgY29uc3QgdGFyZ2V0WWF3ID0gTWF0aC5hdGFuMigtd2lzaC54LCAtd2lzaC56KTtcbiAgICAgICAgdGhpcy5wbGF5ZXJZYXcgPSB0aGlzLmxlcnBBbmdsZSh0aGlzLnBsYXllcllhdywgdGFyZ2V0WWF3LCBNYXRoLm1pbigxLCBkdCAqIDEyKSk7XG4gICAgICAgIG1vdmVkUGxheWVyID0gdHJ1ZTtcbiAgICAgIH1cblxuICAgICAgdGhpcy5jb3lvdGVUaW1lciA9IHRoaXMucGxheWVyT25Hcm91bmQgPyAwLjEyIDogTWF0aC5tYXgoMCwgdGhpcy5jb3lvdGVUaW1lciAtIGR0KTtcbiAgICAgIHRoaXMuanVtcEJ1ZmZlciA9IE1hdGgubWF4KDAsIHRoaXMuanVtcEJ1ZmZlciAtIGR0KTtcblxuICAgICAgaWYgKHRoaXMuanVtcEJ1ZmZlciA+IDAgJiYgdGhpcy5jb3lvdGVUaW1lciA+IDApIHtcbiAgICAgICAgdGhpcy5wbGF5ZXJWZWwueSA9IDEwLjY7XG4gICAgICAgIHRoaXMucGxheWVyT25Hcm91bmQgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5jb3lvdGVUaW1lciA9IDA7XG4gICAgICAgIHRoaXMuanVtcEJ1ZmZlciA9IDA7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnanVtcCcsIDAuNzgpO1xuICAgICAgfVxuXG4gICAgICB0aGlzLnBsYXllclZlbC55IC09IDI2LjAgKiBkdDtcbiAgICAgIHRoaXMucGxheWVyT25Hcm91bmQgPSB0aGlzLm1vdmVBbmRDb2xsaWRlKHRoaXMucGxheWVyUG9zLCB0aGlzLnBsYXllclZlbCwgZHQsIGZhbHNlKTtcblxuICAgICAgaWYgKG1vdmVkUGxheWVyICYmIHRoaXMucGxheWVyT25Hcm91bmQpIHtcbiAgICAgICAgdGhpcy5zdGVwVGltZXIgLT0gZHQgKiAoaXNSdW5uaW5nID8gMS40NSA6IDEuMCk7XG4gICAgICAgIGlmICh0aGlzLnN0ZXBUaW1lciA8PSAwKSB7XG4gICAgICAgICAgdGhpcy5zdGVwVGltZXIgPSAwLjM0O1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc3RlcCcsIDAuMzUsIDAuMTQpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnBsYXllclBvcy55IDwgLTEyKSB7XG4gICAgICAgIHRoaXMudGFrZURhbWFnZSgyNSwgdHJ1ZSk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFBsYXllciBnZW50bHkgc2V0dGxlcyB3aGVuIGNvbnRyb2xsaW5nIHNoYWRvd1xuICAgICAgdGhpcy5wbGF5ZXJWZWwueCAqPSBNYXRoLm1heCgwLCAxIC0gZHQgKiAxMCk7XG4gICAgICB0aGlzLnBsYXllclZlbC56ICo9IE1hdGgubWF4KDAsIDEgLSBkdCAqIDEwKTtcbiAgICAgIHRoaXMucGxheWVyVmVsLnkgLT0gMjYuMCAqIGR0O1xuICAgICAgdGhpcy5wbGF5ZXJPbkdyb3VuZCA9IHRoaXMubW92ZUFuZENvbGxpZGUodGhpcy5wbGF5ZXJQb3MsIHRoaXMucGxheWVyVmVsLCBkdCwgZmFsc2UpO1xuXG4gICAgICAvLyBTaGFkb3cgbW92ZW1lbnQgKGNhbiBob3ZlciBzbW9vdGhseSBvdmVyIGdhcHMgJiBwYXNzIHRocm91Z2ggc2hhZG93R2F0ZXMhKVxuICAgICAgaWYgKCF0aGlzLnNoYWRvd0FuY2hvcmVkKSB7XG4gICAgICAgIGNvbnN0IHNwZWVkID0gaXNSdW5uaW5nID8gMTEuMiA6IDguNDtcbiAgICAgICAgaWYgKHRoaXMuZGFzaFRpbWVyID4gMCkge1xuICAgICAgICAgIHRoaXMuc2hhZG93VmVsLnggPSB0aGlzLmRhc2hEaXIueCAqIDE4LjA7XG4gICAgICAgICAgdGhpcy5zaGFkb3dWZWwueiA9IHRoaXMuZGFzaERpci56ICogMTguMDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLnNoYWRvd1ZlbC54ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy5zaGFkb3dWZWwueCwgd2lzaC54ICogc3BlZWQsIE1hdGgubWluKDEsIGR0ICogMTQpKTtcbiAgICAgICAgICB0aGlzLnNoYWRvd1ZlbC56ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy5zaGFkb3dWZWwueiwgd2lzaC56ICogc3BlZWQsIE1hdGgubWluKDEsIGR0ICogMTQpKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChoYXNJbnB1dCkge1xuICAgICAgICAgIGNvbnN0IHRhcmdldFlhdyA9IE1hdGguYXRhbjIoLXdpc2gueCwgLXdpc2gueik7XG4gICAgICAgICAgdGhpcy5zaGFkb3dZYXcgPSB0aGlzLmxlcnBBbmdsZSh0aGlzLnNoYWRvd1lhdywgdGFyZ2V0WWF3LCBNYXRoLm1pbigxLCBkdCAqIDE0KSk7XG4gICAgICAgICAgbW92ZWRTaGFkb3cgPSB0cnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gU2hhZG93IGhvdmVycyBhdCBwbGF5ZXIncyBlbGV2YXRpb24gb3IgZ2xpZGVzIG9udG8gaGlnaGVyIHBsYXRmb3JtcyBzbW9vdGhseVxuICAgICAgICBjb25zdCB0YXJnZXRIb3ZlclkgPSBNYXRoLm1heCgwLjA1LCB0aGlzLnBsYXllclBvcy55ICsgMC4xKTtcbiAgICAgICAgdGhpcy5zaGFkb3dWZWwueSA9ICh0YXJnZXRIb3ZlclkgLSB0aGlzLnNoYWRvd1Bvcy55KSAqIDUuMDtcbiAgICAgICAgdGhpcy5tb3ZlQW5kQ29sbGlkZSh0aGlzLnNoYWRvd1BvcywgdGhpcy5zaGFkb3dWZWwsIGR0LCB0cnVlKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4geyBtb3ZlZFBsYXllciwgbW92ZWRTaGFkb3cgfTtcbiAgfVxuXG4gIHByaXZhdGUgbW92ZUFuZENvbGxpZGUocG9zOiBUSFJFRS5WZWN0b3IzLCB2ZWw6IFRIUkVFLlZlY3RvcjMsIGR0OiBudW1iZXIsIGlzU2hhZG93OiBib29sZWFuKTogYm9vbGVhbiB7XG4gICAgY29uc3QgcmFkaXVzID0gMC40MjtcbiAgICBjb25zdCBoZWlnaHQgPSAxLjc7XG4gICAgbGV0IG9uR3JvdW5kID0gZmFsc2U7XG5cbiAgICAvLyBIb3Jpem9udGFsIHN0ZXAgWCB0aGVuIFpcbiAgICBwb3MueCArPSB2ZWwueCAqIGR0O1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBsYXRmb3Jtcykge1xuICAgICAgaWYgKHAuaXNPcGVuKSBjb250aW51ZTtcbiAgICAgIGlmIChpc1NoYWRvdyAmJiBwLmRlZi5raW5kID09PSAnc2hhZG93R2F0ZScpIGNvbnRpbnVlO1xuICAgICAgaWYgKHRoaXMuaW50ZXJzZWN0c1BsYXRmb3JtKHBvcywgcmFkaXVzLCBoZWlnaHQsIHApKSB7XG4gICAgICAgIGNvbnN0IHRvcCA9IHAuYmFzZVkgKyBwLmRlZi5oICogMC41O1xuICAgICAgICBpZiAodG9wIC0gcG9zLnkgPD0gMC40MiAmJiBwb3MueSA+PSB0b3AgLSAwLjUpIHtcbiAgICAgICAgICBwb3MueSA9IHRvcDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBwb3MueCAtPSB2ZWwueCAqIGR0O1xuICAgICAgICAgIHZlbC54ID0gMDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHBvcy56ICs9IHZlbC56ICogZHQ7XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucGxhdGZvcm1zKSB7XG4gICAgICBpZiAocC5pc09wZW4pIGNvbnRpbnVlO1xuICAgICAgaWYgKGlzU2hhZG93ICYmIHAuZGVmLmtpbmQgPT09ICdzaGFkb3dHYXRlJykgY29udGludWU7XG4gICAgICBpZiAodGhpcy5pbnRlcnNlY3RzUGxhdGZvcm0ocG9zLCByYWRpdXMsIGhlaWdodCwgcCkpIHtcbiAgICAgICAgY29uc3QgdG9wID0gcC5iYXNlWSArIHAuZGVmLmggKiAwLjU7XG4gICAgICAgIGlmICh0b3AgLSBwb3MueSA8PSAwLjQyICYmIHBvcy55ID49IHRvcCAtIDAuNSkge1xuICAgICAgICAgIHBvcy55ID0gdG9wO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHBvcy56IC09IHZlbC56ICogZHQ7XG4gICAgICAgICAgdmVsLnogPSAwO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVmVydGljYWwgc3RlcFxuICAgIHBvcy55ICs9IHZlbC55ICogZHQ7XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucGxhdGZvcm1zKSB7XG4gICAgICBpZiAocC5pc09wZW4pIGNvbnRpbnVlO1xuICAgICAgaWYgKGlzU2hhZG93ICYmIHAuZGVmLmtpbmQgPT09ICdzaGFkb3dHYXRlJykgY29udGludWU7XG4gICAgICBpZiAodGhpcy5pbnRlcnNlY3RzUGxhdGZvcm0ocG9zLCByYWRpdXMsIGhlaWdodCwgcCkpIHtcbiAgICAgICAgY29uc3QgdG9wID0gcC5iYXNlWSArIHAuZGVmLmggKiAwLjU7XG4gICAgICAgIGNvbnN0IGJvdCA9IHAuYmFzZVkgLSBwLmRlZi5oICogMC41O1xuICAgICAgICBpZiAodmVsLnkgPD0gMCAmJiBwb3MueSA+PSB0b3AgLSAwLjgpIHtcbiAgICAgICAgICBwb3MueSA9IHRvcDtcbiAgICAgICAgICB2ZWwueSA9IDA7XG4gICAgICAgICAgb25Hcm91bmQgPSB0cnVlO1xuICAgICAgICB9IGVsc2UgaWYgKHZlbC55ID4gMCAmJiBwb3MueSArIGhlaWdodCA8PSBib3QgKyAwLjYpIHtcbiAgICAgICAgICBwb3MueSA9IGJvdCAtIGhlaWdodDtcbiAgICAgICAgICB2ZWwueSA9IDA7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gb25Hcm91bmQ7XG4gIH1cblxuICBwcml2YXRlIGludGVyc2VjdHNQbGF0Zm9ybShwb3M6IFRIUkVFLlZlY3RvcjMsIHI6IG51bWJlciwgaDogbnVtYmVyLCBwOiBSdW50aW1lUGxhdGZvcm0pOiBib29sZWFuIHtcbiAgICBjb25zdCBodyA9IHAuZGVmLncgKiAwLjU7XG4gICAgY29uc3QgaGggPSBwLmRlZi5oICogMC41O1xuICAgIGNvbnN0IGhkID0gcC5kZWYuZCAqIDAuNTtcbiAgICBjb25zdCBweSA9IHAubWVzaC5wb3NpdGlvbi55O1xuICAgIHJldHVybiAoXG4gICAgICBwb3MueCArIHIgPiBwLmRlZi54IC0gaHcgJiZcbiAgICAgIHBvcy54IC0gciA8IHAuZGVmLnggKyBodyAmJlxuICAgICAgcG9zLnogKyByID4gcC5kZWYueiAtIGhkICYmXG4gICAgICBwb3MueiAtIHIgPCBwLmRlZi56ICsgaGQgJiZcbiAgICAgIHBvcy55ICsgaCA+IHB5IC0gaGggJiZcbiAgICAgIHBvcy55IDwgcHkgKyBoaFxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVRldGhlcihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgdmlnbmV0dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGVuc2lvbi12aWduZXR0ZScpO1xuICAgIGlmICghdGhpcy5zaGFkb3dEZXRhY2hlZCkge1xuICAgICAgaWYgKHRoaXMudGV0aGVyTGluZSkgdGhpcy50ZXRoZXJMaW5lLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIGlmICh2aWduZXR0ZSkge1xuICAgICAgICB2aWduZXR0ZS5zdHlsZS5vcGFjaXR5ID0gJzAnO1xuICAgICAgICB2aWduZXR0ZS5zdHlsZS5iYWNrZHJvcEZpbHRlciA9ICdibHVyKDBweCknO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG1heFRldGhlciA9IHRoaXMuZ2V0TWF4VGV0aGVyKCk7XG4gICAgY29uc3QgZGlmZiA9IHRoaXMuc2hhZG93UG9zLmNsb25lKCkuc3ViKHRoaXMucGxheWVyUG9zKTtcbiAgICBsZXQgZGlzdCA9IGRpZmYubGVuZ3RoKCk7XG5cbiAgICAvLyBSdWJiZXItYmFuZCBlbGFzdGljIHB1bGwgbmVhciBtYXggdGV0aGVyXG4gICAgaWYgKGRpc3QgPiBtYXhUZXRoZXIpIHtcbiAgICAgIGRpZmYubm9ybWFsaXplKCk7XG4gICAgICB0aGlzLnNoYWRvd1Bvcy5jb3B5KHRoaXMucGxheWVyUG9zKS5hZGRTY2FsZWRWZWN0b3IoZGlmZiwgbWF4VGV0aGVyKTtcbiAgICAgIGRpc3QgPSBtYXhUZXRoZXI7XG4gICAgICAvLyBHZW50bGUgZWxhc3RpYyBwdWxsYmFjayB2ZWxvY2l0eVxuICAgICAgdGhpcy5zaGFkb3dWZWwuYWRkU2NhbGVkVmVjdG9yKGRpZmYsIC04LjUgKiBkdCk7XG4gICAgfVxuXG4gICAgY29uc3QgdGVuc2lvbiA9IE1hdGgubWluKDEsIGRpc3QgLyBtYXhUZXRoZXIpO1xuXG4gICAgLy8gVHJhY2sgc3RyZXRjaGVkIGR1cmF0aW9uIGZvciBTcGVjdGVyIGFnZ3JvXG4gICAgaWYgKHRlbnNpb24gPiAwLjU1KSB7XG4gICAgICB0aGlzLnN0cmV0Y2hlZFRpbWVyICs9IGR0O1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN0cmV0Y2hlZFRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5zdHJldGNoZWRUaW1lciAtIGR0ICogMS41KTtcbiAgICB9XG5cbiAgICAvLyBTY3JlZW4gcnVtYmxlICYgdmlnbmV0dGUgYmx1ciB3aGVuIGFwcHJvYWNoaW5nIGJyZWFraW5nIHBvaW50XG4gICAgaWYgKHRlbnNpb24gPiAwLjcyKSB7XG4gICAgICBjb25zdCBzdHJlc3MgPSAodGVuc2lvbiAtIDAuNzIpIC8gMC4yODtcbiAgICAgIHRoaXMuY2FtU2hha2UgPSBNYXRoLm1heCh0aGlzLmNhbVNoYWtlLCBzdHJlc3MgKiAwLjEyKTtcbiAgICAgIGlmICh2aWduZXR0ZSkge1xuICAgICAgICB2aWduZXR0ZS5zdHlsZS5vcGFjaXR5ID0gKHN0cmVzcyAqIDAuOTIpLnRvRml4ZWQoMik7XG4gICAgICAgIHZpZ25ldHRlLnN0eWxlLmJhY2tkcm9wRmlsdGVyID0gYGJsdXIoJHsoc3RyZXNzICogMi41KS50b0ZpeGVkKDEpfXB4KWA7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh2aWduZXR0ZSkge1xuICAgICAgdmlnbmV0dGUuc3R5bGUub3BhY2l0eSA9ICcwJztcbiAgICAgIHZpZ25ldHRlLnN0eWxlLmJhY2tkcm9wRmlsdGVyID0gJ2JsdXIoMHB4KSc7XG4gICAgfVxuXG4gICAgLy8gRHluYW1pYyBnbG93aW5nIHRldGhlciBiZWFtXG4gICAgY29uc3QgcDAgPSB0aGlzLnBsYXllclBvcy5jbG9uZSgpLmFkZChuZXcgVEhSRUUuVmVjdG9yMygwLCAxLjE1LCAwKSk7XG4gICAgY29uc3QgcDIgPSB0aGlzLnNoYWRvd1Bvcy5jbG9uZSgpLmFkZChuZXcgVEhSRUUuVmVjdG9yMygwLCAxLjA1LCAwKSk7XG4gICAgY29uc3QgbWlkID0gcDAuY2xvbmUoKS5sZXJwKHAyLCAwLjUpO1xuICAgIGNvbnN0IHNhZyA9ICgxIC0gdGVuc2lvbikgKiAwLjc1ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogOSkgKiB0ZW5zaW9uICogMC4xNDtcbiAgICBtaWQueSArPSBzYWc7XG5cbiAgICBjb25zdCBjdXJ2ZSA9IG5ldyBUSFJFRS5RdWFkcmF0aWNCZXppZXJDdXJ2ZTMocDAsIG1pZCwgcDIpO1xuICAgIGNvbnN0IHR1YmVHZW8gPSBuZXcgVEhSRUUuVHViZUdlb21ldHJ5KGN1cnZlLCAxNiwgMC4wNTUgKyB0ZW5zaW9uICogMC4wMzUsIDYsIGZhbHNlKTtcblxuICAgIGlmICghdGhpcy50ZXRoZXJMaW5lKSB7XG4gICAgICB0aGlzLnRldGhlckxpbmUgPSBuZXcgVEhSRUUuTWVzaCh0dWJlR2VvLCB0aGlzLnRldGhlck1hdCk7XG4gICAgICB0aGlzLndvcmxkUm9vdC5hZGQodGhpcy50ZXRoZXJMaW5lKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50ZXRoZXJMaW5lLmdlb21ldHJ5LmRpc3Bvc2UoKTtcbiAgICAgIHRoaXMudGV0aGVyTGluZS5nZW9tZXRyeSA9IHR1YmVHZW87XG4gICAgICB0aGlzLnRldGhlckxpbmUudmlzaWJsZSA9IHRydWU7XG4gICAgfVxuXG4gICAgY29uc3QgY29sID0gbmV3IFRIUkVFLkNvbG9yKCk7XG4gICAgaWYgKHRlbnNpb24gPCAwLjU1KSB7XG4gICAgICBjb2wuc2V0SGV4KDB4NWNlOGZmKS5sZXJwKG5ldyBUSFJFRS5Db2xvcigweGE4NmJmZiksIHRlbnNpb24gLyAwLjU1KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29sLnNldEhleCgweGE4NmJmZikubGVycChuZXcgVEhSRUUuQ29sb3IoMHhmZjQyNWMpLCAodGVuc2lvbiAtIDAuNTUpIC8gMC40NSk7XG4gICAgfVxuICAgIHRoaXMudGV0aGVyTWF0LmNvbG9yLmNvcHkoY29sKTtcbiAgICB0aGlzLnRldGhlck1hdC5lbWlzc2l2ZS5jb3B5KGNvbCk7XG4gICAgdGhpcy50ZXRoZXJNYXQuZW1pc3NpdmVJbnRlbnNpdHkgPSAxLjggKyB0ZW5zaW9uICogMi4yO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVTd2l0Y2hlc0FuZEdhdGVzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHN3IG9mIHRoaXMuc3dpdGNoZXMpIHtcbiAgICAgIGNvbnN0IHN3UG9zID0gbmV3IFRIUkVFLlZlY3RvcjMoc3cuZGVmLngsIHN3LmRlZi55LCBzdy5kZWYueik7XG4gICAgICBjb25zdCBwRGlzdCA9IE1hdGguaHlwb3QodGhpcy5wbGF5ZXJQb3MueCAtIHN3UG9zLngsIHRoaXMucGxheWVyUG9zLnogLSBzd1Bvcy56KTtcbiAgICAgIGNvbnN0IHNEaXN0ID0gdGhpcy5zaGFkb3dEZXRhY2hlZFxuICAgICAgICA/IE1hdGguaHlwb3QodGhpcy5zaGFkb3dQb3MueCAtIHN3UG9zLngsIHRoaXMuc2hhZG93UG9zLnogLSBzd1Bvcy56KVxuICAgICAgICA6IDk5OTtcblxuICAgICAgaWYgKHN3LmRlZi5raW5kID09PSAncGxhdGUnICYmIChwRGlzdCA8IDEuMzUgfHwgc0Rpc3QgPCAxLjM1KSkge1xuICAgICAgICB0aGlzLmFjdGl2YXRlU3dpdGNoKHN3KTtcbiAgICAgIH0gZWxzZSBpZiAoc3cuZGVmLmtpbmQgPT09ICdjcnlzdGFsJyAmJiAocERpc3QgPCAxLjU1IHx8IHNEaXN0IDwgMS41NSkpIHtcbiAgICAgICAgdGhpcy5hY3RpdmF0ZVN3aXRjaChzdyk7XG4gICAgICB9IGVsc2UgaWYgKHN3LmRlZi5raW5kID09PSAnYm9zc1NpZ2lsJyAmJiB0aGlzLmJvc3MgJiYgdGhpcy5ib3NzLmFsaXZlICYmIHRoaXMuYm9zcy5zaGllbGRVcCkge1xuICAgICAgICBjb25zdCBzaGFkb3dIaXQgPSBzRGlzdCA8IDEuNztcbiAgICAgICAgY29uc3QgcGxheWVySGl0ID0gIXN3LmRlZi5zaGFkb3dPbmx5ICYmIHBEaXN0IDwgMS42NTtcbiAgICAgICAgaWYgKHNoYWRvd0hpdCB8fCBwbGF5ZXJIaXQpIHtcbiAgICAgICAgICB0aGlzLmFjdGl2YXRlU3dpdGNoKHN3KTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBTcGluIGNyeXN0YWwgJiBib3NzU2lnaWwgb3JicyBnZW50bHlcbiAgICAgIGlmIChzdy5kZWYua2luZCA9PT0gJ2NyeXN0YWwnIHx8IHN3LmRlZi5raW5kID09PSAnYm9zc1NpZ2lsJykge1xuICAgICAgICBzdy5vcmJNZXNoLnJvdGF0aW9uLnkgKz0gZHQgKiAoc3cuYWN0aXZlID8gMy44IDogMi4wKTtcbiAgICAgICAgY29uc3QgYmFzZUggPSBzdy5kZWYua2luZCA9PT0gJ2Jvc3NTaWdpbCcgPyAxLjM1IDogMS4xNTtcbiAgICAgICAgc3cub3JiTWVzaC5wb3NpdGlvbi55ID0gYmFzZUggKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAzLjAgKyBzdy5kZWYueCkgKiAwLjE0O1xuICAgICAgfVxuXG4gICAgICAvLyBFbmVyZ3kgY29uZHVpdCBiZWFtIGNvbm5lY3RpbmcgYWN0aXZhdGVkIGJvc3NTaWdpbCB0byBCb3NzIHNoaWVsZFxuICAgICAgaWYgKHN3LmRlZi5raW5kID09PSAnYm9zc1NpZ2lsJykge1xuICAgICAgICBpZiAoc3cuYWN0aXZlICYmIHRoaXMuYm9zcyAmJiB0aGlzLmJvc3MuYWxpdmUgJiYgdGhpcy5ib3NzLnNoaWVsZFVwKSB7XG4gICAgICAgICAgY29uc3QgcDAgPSBuZXcgVEhSRUUuVmVjdG9yMyhzdy5kZWYueCwgc3cuZGVmLnkgKyAxLjQsIHN3LmRlZi56KTtcbiAgICAgICAgICBjb25zdCBwMiA9IHRoaXMuYm9zcy5wb3MuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgMS45LCAwKSk7XG4gICAgICAgICAgY29uc3QgbWlkID0gcDAuY2xvbmUoKS5sZXJwKHAyLCAwLjUpO1xuICAgICAgICAgIG1pZC55ICs9IDEuNCArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDYgKyBzdy5kZWYueCkgKiAwLjIyO1xuICAgICAgICAgIGNvbnN0IGN1cnZlID0gbmV3IFRIUkVFLlF1YWRyYXRpY0JlemllckN1cnZlMyhwMCwgbWlkLCBwMik7XG4gICAgICAgICAgY29uc3QgZ2VvID0gbmV3IFRIUkVFLlR1YmVHZW9tZXRyeShjdXJ2ZSwgMTIsIDAuMDY1LCA1LCBmYWxzZSk7XG4gICAgICAgICAgaWYgKCFzdy5iZWFtTWVzaCkge1xuICAgICAgICAgICAgY29uc3QgbWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgICAgICAgICAgY29sb3I6IDB4NGVmMmExLFxuICAgICAgICAgICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgICAgICAgICAgb3BhY2l0eTogMC43OCxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgc3cuYmVhbU1lc2ggPSBuZXcgVEhSRUUuTWVzaChnZW8sIG1hdCk7XG4gICAgICAgICAgICB0aGlzLndvcmxkUm9vdC5hZGQoc3cuYmVhbU1lc2gpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBzdy5iZWFtTWVzaC5nZW9tZXRyeS5kaXNwb3NlKCk7XG4gICAgICAgICAgICBzdy5iZWFtTWVzaC5nZW9tZXRyeSA9IGdlbztcbiAgICAgICAgICAgIHN3LmJlYW1NZXNoLnZpc2libGUgPSB0cnVlO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChzdy5iZWFtTWVzaCkge1xuICAgICAgICAgIHN3LmJlYW1NZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBsYXRmb3Jtcykge1xuICAgICAgaWYgKHAuZGVmLmtpbmQgIT09ICdsb2NrZWREb29yJykgY29udGludWU7XG4gICAgICBsZXQgc2hvdWxkT3BlbiA9IHRydWU7XG4gICAgICBpZiAocC5kZWYuc3dpdGNoSWRzICYmIHAuZGVmLnN3aXRjaElkcy5sZW5ndGggPiAwKSB7XG4gICAgICAgIHNob3VsZE9wZW4gPSBwLmRlZi5zd2l0Y2hJZHMuZXZlcnkoKGlkKSA9PiB0aGlzLnN3aXRjaGVzLmZpbmQoKHMpID0+IHMuZGVmLmlkID09PSBpZCk/LmFjdGl2ZSk7XG4gICAgICB9XG4gICAgICBpZiAoc2hvdWxkT3BlbiAmJiAhcC5pc09wZW4pIHtcbiAgICAgICAgcC5pc09wZW4gPSB0cnVlO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3ZpY3RvcnknLCAwLjYpO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ1RoZSBzZWFsZWQgZ2F0ZSByaXNlcyBvcGVuIScpO1xuICAgICAgfVxuICAgICAgaWYgKHAuaXNPcGVuICYmIHAub3BlblByb2dyZXNzIDwgMSkge1xuICAgICAgICBwLm9wZW5Qcm9ncmVzcyA9IE1hdGgubWluKDEsIHAub3BlblByb2dyZXNzICsgZHQgKiAxLjQpO1xuICAgICAgICBwLm1lc2gucG9zaXRpb24ueSA9IHAuYmFzZVkgKyBwLm9wZW5Qcm9ncmVzcyAqIChwLmRlZi5oICsgMS4yKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNvbGxlY3RpYmxlc0FuZENoZWNrcG9pbnRzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jb2xsZWN0aWJsZXMpIHtcbiAgICAgIGlmIChjLmNvbGxlY3RlZCkgY29udGludWU7XG4gICAgICBjLm1lc2gucm90YXRpb24ueSArPSBkdCAqIChjLmtpbmQgPT09ICdydW5lc3RvbmUnID8gMS4yIDogMi4zKTtcbiAgICAgIGlmIChjLmtpbmQgIT09ICdydW5lc3RvbmUnKSB7XG4gICAgICAgIGMubWVzaC5wb3NpdGlvbi55ID0gYy5wb3MueSArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDMuMiArIGMucG9zLngpICogMC4xNjtcbiAgICAgIH1cblxuICAgICAgY29uc3QgcERpc3QgPSB0aGlzLnBsYXllclBvcy5kaXN0YW5jZVRvKGMucG9zKTtcbiAgICAgIGNvbnN0IHNEaXN0ID0gdGhpcy5zaGFkb3dEZXRhY2hlZCA/IHRoaXMuc2hhZG93UG9zLmRpc3RhbmNlVG8oYy5wb3MpIDogOTk5O1xuICAgICAgaWYgKHBEaXN0IDwgMS42NSB8fCBzRGlzdCA8IDEuNjUpIHtcbiAgICAgICAgYy5jb2xsZWN0ZWQgPSB0cnVlO1xuICAgICAgICBjLm1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgICBpZiAoYy5raW5kID09PSAnY29pbicpIHtcbiAgICAgICAgICB0aGlzLnNhdmUuY29pbnMgKz0gMTtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IDUwO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgnY29pbicsIDAuOCk7XG4gICAgICAgICAgdGhpcy5zcGF3blBhcnRpY2xlcyhjLnBvcywgMHhmZmQ1NGYsIDEwLCAzLjgpO1xuICAgICAgICB9IGVsc2UgaWYgKGMua2luZCA9PT0gJ3RyZWFzdXJlJykge1xuICAgICAgICAgIHRoaXMuc2F2ZS5jb2lucyArPSAxMDtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IDI1MDtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3J1bmVzdG9uZScsIDAuODUpO1xuICAgICAgICAgIHRoaXMuc3Bhd25QYXJ0aWNsZXMoYy5wb3MsIDB4ZmZjODU3LCAxOCwgNS4wKTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0hpZGRlbiBUcmVhc3VyZSBkaXNjb3ZlcmVkISArMTAgQ29pbnMnKTtcbiAgICAgICAgfSBlbHNlIGlmIChjLmtpbmQgPT09ICdrZXknKSB7XG4gICAgICAgICAgdGhpcy5rZXlzSW5MZXZlbCArPSAxO1xuICAgICAgICAgIHRoaXMuc2NvcmUgKz0gMjAwO1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgncnVuZXN0b25lJywgMC45KTtcbiAgICAgICAgICB0aGlzLnNwYXduUGFydGljbGVzKGMucG9zLCAweGZmZTA2NiwgMTgsIDQuOCk7XG4gICAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdHb2xkZW4gS2V5IGFjcXVpcmVkIScpO1xuICAgICAgICB9IGVsc2UgaWYgKGMua2luZCA9PT0gJ3J1bmVzdG9uZScpIHtcbiAgICAgICAgICB0aGlzLnNhdmUucnVuZXN0b25lcyArPSAxO1xuICAgICAgICAgIHRoaXMuc2F2ZS5hbmNob3JVbmxvY2tlZCA9IHRydWU7XG4gICAgICAgICAgdGhpcy5zY29yZSArPSAzMDA7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdydW5lc3RvbmUnLCAxLjApO1xuICAgICAgICAgIHRoaXMuc3Bhd25QYXJ0aWNsZXMoYy5wb3MuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgMSwgMCkpLCAweDVjZThmZiwgMjYsIDUuNSk7XG4gICAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBSdW5lc3RvbmUgYWJzb3JiZWQhIE1heCBUZXRoZXIgKyR7VEVUSEVSX1BFUl9SVU5FU1RPTkV9bSAmIFNoYWRvdyBBbmNob3IgdW5sb2NrZWQhYCk7XG4gICAgICAgIH1cbiAgICAgICAgcGVyc2lzdFNhdmUodGhpcy5zYXZlKTtcbiAgICAgICAgdGhpcy5lbWl0SHVkKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBjcCBvZiB0aGlzLmNoZWNrcG9pbnRzKSB7XG4gICAgICBjcC5tZXNoLnJvdGF0aW9uLnkgKz0gZHQgKiAwLjQ7XG4gICAgICBpZiAoIWNwLmFjdGl2YXRlZCAmJiB0aGlzLnBsYXllclBvcy5kaXN0YW5jZVRvKGNwLnBvcykgPCAyLjIpIHtcbiAgICAgICAgY3AuYWN0aXZhdGVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5yZXNwYXduUG9zLmNvcHkoY3AucG9zKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgMC4yLCAxLjIpKTtcbiAgICAgICAgdGhpcy5oZWFsdGggPSB0aGlzLm1heEhlYWx0aDtcbiAgICAgICAgY3AubGlnaHQuaW50ZW5zaXR5ID0gNC4yO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3J1bmVzdG9uZScsIDAuODUpO1xuICAgICAgICB0aGlzLnNwYXduUGFydGljbGVzKGNwLnBvcy5jbG9uZSgpLmFkZChuZXcgVEhSRUUuVmVjdG9yMygwLCAxLjUsIDApKSwgMHg0ZWYyYTEsIDIwLCA0LjUpO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgJ0NoZWNrcG9pbnQgbGl0ISBIZWFsdGggcmVzdG9yZWQuJyk7XG4gICAgICAgIHBlcnNpc3RTYXZlKHRoaXMuc2F2ZSk7XG4gICAgICAgIHRoaXMuZW1pdEh1ZCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlRW5lbWllcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBlIG9mIHRoaXMuZW5lbWllcykge1xuICAgICAgaWYgKCFlLmFsaXZlKSBjb250aW51ZTtcbiAgICAgIGUuYXR0YWNrQ2QgPSBNYXRoLm1heCgwLCBlLmF0dGFja0NkIC0gZHQpO1xuICAgICAgZS5oaXRGbGFzaCA9IE1hdGgubWF4KDAsIGUuaGl0Rmxhc2ggLSBkdCk7XG5cbiAgICAgIC8vIFNwZWN0ZXJzIGNoYXNlIFNoYWRvdyBpZiB0ZXRoZXIgc3RheXMgc3RyZXRjaGVkIHRvbyBsb25nOyBCb3NzIE1pbmlvbnMgaHVudCBkZXRhY2hlZCBTaGFkb3dzIGV2ZW4gZmFzdGVyIVxuICAgICAgY29uc3QgaXNNaW5pb24gPSBlLmtpbmQgPT09ICdtaW5pb24nO1xuICAgICAgY29uc3Qgc2hhZG93RGlzdCA9IHRoaXMuc2hhZG93RGV0YWNoZWQgPyBlLnBvcy5kaXN0YW5jZVRvKHRoaXMuc2hhZG93UG9zKSA6IDk5OTtcbiAgICAgIGNvbnN0IHNoYWRvd0Nsb3NlID0gc2hhZG93RGlzdCA8IChpc01pbmlvbiA/IDE1IDogMTYpO1xuICAgICAgZS5hZ2dyb1NoYWRvdyA9IHNoYWRvd0Nsb3NlICYmIChpc01pbmlvbiA/IHRoaXMuc3RyZXRjaGVkVGltZXIgPiAwLjcgfHwgc2hhZG93RGlzdCA8IDkuMCA6IHRoaXMuc3RyZXRjaGVkVGltZXIgPiAyLjIpO1xuXG4gICAgICBjb25zdCBwbGF5ZXJDbG9zZSA9IGUucG9zLmRpc3RhbmNlVG8odGhpcy5wbGF5ZXJQb3MpIDwgKGlzTWluaW9uID8gMTEuNSA6IDguNSk7XG4gICAgICBsZXQgdGFyZ2V0OiBUSFJFRS5WZWN0b3IzO1xuICAgICAgbGV0IG1vdmVTcGQgPSBlLnNwZWVkO1xuXG4gICAgICBpZiAoZS5hZ2dyb1NoYWRvdykge1xuICAgICAgICB0YXJnZXQgPSB0aGlzLnNoYWRvd1BvcztcbiAgICAgICAgbW92ZVNwZCA9IGUuc3BlZWQgKiAoaXNNaW5pb24gPyAxLjI1IDogMS40NSk7XG4gICAgICB9IGVsc2UgaWYgKHBsYXllckNsb3NlKSB7XG4gICAgICAgIHRhcmdldCA9IHRoaXMucGxheWVyUG9zO1xuICAgICAgICBtb3ZlU3BkID0gZS5zcGVlZCAqIDEuMTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRhcmdldCA9IGUucGF0cm9sW2UucGF0cm9sSWR4XSA/PyBlLnBvcztcbiAgICAgICAgaWYgKGUucG9zLmRpc3RhbmNlVG8odGFyZ2V0KSA8IDAuNyAmJiBlLnBhdHJvbC5sZW5ndGggPiAxKSB7XG4gICAgICAgICAgZS5wYXRyb2xJZHggPSAoZS5wYXRyb2xJZHggKyAxKSAlIGUucGF0cm9sLmxlbmd0aDtcbiAgICAgICAgICB0YXJnZXQgPSBlLnBhdHJvbFtlLnBhdHJvbElkeF07XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3QgZGlyID0gdGFyZ2V0LmNsb25lKCkuc3ViKGUucG9zKTtcbiAgICAgIGRpci55ID0gMDtcbiAgICAgIGlmIChkaXIubGVuZ3RoU3EoKSA+IDAuMDQpIHtcbiAgICAgICAgZGlyLm5vcm1hbGl6ZSgpO1xuICAgICAgICBlLnBvcy5hZGRTY2FsZWRWZWN0b3IoZGlyLCBtb3ZlU3BkICogZHQpO1xuICAgICAgICAvLyBLZWVwIGJvc3MgbWluaW9ucyBpbnNpZGUgdGhlIGJvc3MgYXJlbmEgY291cnR5YXJkXG4gICAgICAgIGlmIChpc01pbmlvbiAmJiB0aGlzLmJvc3MpIHtcbiAgICAgICAgICBjb25zdCBtYXhSID0gdGhpcy5ib3NzLmRlZi5hcmVuYVJhZGl1cyAtIDAuODtcbiAgICAgICAgICBlLnBvcy54ID0gVEhSRUUuTWF0aFV0aWxzLmNsYW1wKGUucG9zLngsIHRoaXMuYm9zcy5ob21lUG9zLnggLSBtYXhSLCB0aGlzLmJvc3MuaG9tZVBvcy54ICsgbWF4Uik7XG4gICAgICAgICAgZS5wb3MueiA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcChlLnBvcy56LCB0aGlzLmJvc3MuaG9tZVBvcy56IC0gbWF4UiwgdGhpcy5ib3NzLmhvbWVQb3MueiArIG1heFIpO1xuICAgICAgICB9XG4gICAgICAgIGUubWVzaC5yb3RhdGlvbi55ID0gTWF0aC5hdGFuMigtZGlyLngsIC1kaXIueik7XG4gICAgICB9XG5cbiAgICAgIGUubWVzaC5wb3NpdGlvbi5zZXQoZS5wb3MueCwgZS5wb3MueSArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDMuNSArIGUucG9zLngpICogMC4xOCwgZS5wb3Mueik7XG4gICAgICBjb25zdCBiYXNlU2NhbGUgPSBlLmtpbmQgPT09ICdzdGFsa2VyJyA/IDEuMTIgOiBpc01pbmlvbiA/IDAuODYgOiAxLjA7XG4gICAgICBlLm1lc2guc2NhbGUuc2V0U2NhbGFyKGUuaGl0Rmxhc2ggPiAwID8gYmFzZVNjYWxlICogMS4xOCA6IGJhc2VTY2FsZSk7XG5cbiAgICAgIC8vIENvbnRhY3QgZGFtYWdlXG4gICAgICBpZiAoZS5hdHRhY2tDZCA8PSAwKSB7XG4gICAgICAgIGlmICh0aGlzLnNoYWRvd0RldGFjaGVkICYmIGUucG9zLmRpc3RhbmNlVG8odGhpcy5zaGFkb3dQb3MpIDwgMS4zNSkge1xuICAgICAgICAgIGUuYXR0YWNrQ2QgPSAxLjI1O1xuICAgICAgICAgIHRoaXMudGFrZURhbWFnZShpc01pbmlvbiA/IDEwIDogMTIsIGZhbHNlKTtcbiAgICAgICAgICB0aGlzLnRyaWdnZXJTaGFkb3dSZWNhbGwoKTtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgaXNNaW5pb24gPyAnQSBTaGFkb3cgTWluaW9uIGRpc3J1cHRlZCB5b3VyIFNoYWRvdyEgUmVjYWxsIChSKSBvciBTdHJpa2UgKEopIScgOiAnQSBTcGVjdGVyIHN0cnVjayB5b3VyIHN0cmV0Y2hlZCBTaGFkb3chJyk7XG4gICAgICAgIH0gZWxzZSBpZiAoZS5wb3MuZGlzdGFuY2VUbyh0aGlzLnBsYXllclBvcykgPCAxLjM1KSB7XG4gICAgICAgICAgZS5hdHRhY2tDZCA9IDEuMTU7XG4gICAgICAgICAgdGhpcy50YWtlRGFtYWdlKGlzTWluaW9uID8gMTIgOiAxNiwgZmFsc2UpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVCb3NzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBiID0gdGhpcy5ib3NzO1xuICAgIGlmICghYiB8fCAhYi5hbGl2ZSkgcmV0dXJuO1xuXG4gICAgY29uc3QgZGlzdFRvUGxheWVyID0gYi5wb3MuZGlzdGFuY2VUbyh0aGlzLnBsYXllclBvcyk7XG4gICAgaWYgKCFiLmFjdGl2ZSAmJiBkaXN0VG9QbGF5ZXIgPCAxNy41KSB7XG4gICAgICBiLmFjdGl2ZSA9IHRydWU7XG4gICAgICBpZiAoYi5kZWYuaGFzU2hpZWxkTWVjaGFuaWMpIHtcbiAgICAgICAgdGhpcy5lbWl0KFxuICAgICAgICAgICd0b2FzdCcsXG4gICAgICAgICAgYCR7Yi5kZWYubmFtZX0gYXdha2VucyEgRGV0YWNoIHlvdXIgU2hhZG93IChGKSB0byBhY3RpdmF0ZSAke2Iuc2lnaWxzUmVxdWlyZWR9IGFyZW5hIFNoYWRvdyBTaWdpbHMhYFxuICAgICAgICApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke2IuZGVmLm5hbWV9IGF3YWtlbnMhIFVzZSBTaGFkb3cgU3RyaWtlIChKIC8gQ2xpY2spIWApO1xuICAgICAgfVxuICAgICAgaWYgKGIuZGVmLnN1bW1vbnNNaW5pb25zKSB7XG4gICAgICAgIHRoaXMuc3VtbW9uQm9zc01pbmlvbnMoMSk7XG4gICAgICB9XG4gICAgICB0aGlzLmVtaXRIdWQoKTtcbiAgICB9XG4gICAgaWYgKCFiLmFjdGl2ZSkgcmV0dXJuO1xuXG4gICAgYi5oaXRGbGFzaCA9IE1hdGgubWF4KDAsIGIuaGl0Rmxhc2ggLSBkdCk7XG4gICAgYi5zaGllbGRGbGFzaCA9IE1hdGgubWF4KDAsIGIuc2hpZWxkRmxhc2ggLSBkdCk7XG4gICAgYi5zaGllbGRUb2FzdENkID0gTWF0aC5tYXgoMCwgYi5zaGllbGRUb2FzdENkIC0gZHQpO1xuICAgIGIuc3RhdGVUaW1lciAtPSBkdDtcbiAgICBpZiAoYi5kZWYuc3VtbW9uc01pbmlvbnMgJiYgYi5zaGllbGRVcCkge1xuICAgICAgYi5zdW1tb25Db29sZG93biAtPSBkdDtcbiAgICB9XG5cbiAgICAvLyBWaXN1YWwgdXBkYXRlcyBmb3IgU2hpZWxkIERvbWUgJiBWdWxuZXJhYmxlIENvcmVcbiAgICBpZiAoYi5zaGllbGRHcm91cCAmJiBiLnNoaWVsZFNoZWxsTWF0ICYmIGIuc2hpZWxkV2lyZU1hdCkge1xuICAgICAgYi5zaGllbGRHcm91cC52aXNpYmxlID0gYi5zaGllbGRVcDtcbiAgICAgIGlmIChiLnNoaWVsZFVwKSB7XG4gICAgICAgIGIuc2hpZWxkR3JvdXAucm90YXRpb24ueSArPSBkdCAqIChiLnBoYXNlID09PSAyID8gMC45NSA6IDAuNTUpO1xuICAgICAgICBiLnNoaWVsZEdyb3VwLnJvdGF0aW9uLnggPSBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAxLjQpICogMC4xNDtcbiAgICAgICAgY29uc3QgbGl0ID0gdGhpcy5nZXRMaXRCb3NzU2lnaWxzKCk7XG4gICAgICAgIGNvbnN0IGNyYWNrUmF0aW8gPSBiLnNpZ2lsc1JlcXVpcmVkID4gMCA/IGxpdCAvIGIuc2lnaWxzUmVxdWlyZWQgOiAwO1xuICAgICAgICBiLnNoaWVsZFNoZWxsTWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gYi5zaGllbGRGbGFzaCA+IDAgPyAzLjUgOiAwLjg1ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogNCkgKiAwLjIgKyBjcmFja1JhdGlvICogMC40NTtcbiAgICAgICAgYi5zaGllbGRTaGVsbE1hdC5vcGFjaXR5ID0gYi5zaGllbGRGbGFzaCA+IDAgPyAwLjQ1IDogMC4xOSAtIGNyYWNrUmF0aW8gKiAwLjA0O1xuICAgICAgICBiLnNoaWVsZFdpcmVNYXQuY29sb3Iuc2V0SGV4KGIuc2hpZWxkRmxhc2ggPiAwID8gMHhmZmUyN2EgOiBjcmFja1JhdGlvID4gMCA/IDB4NWNlOGZmIDogMHhiNzg0ZmYpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChiLmNvcmVQaXZvdCkge1xuICAgICAgaWYgKCFiLnNoaWVsZFVwICYmIGIuZGVmLmhhc1NoaWVsZE1lY2hhbmljKSB7XG4gICAgICAgIGNvbnN0IHB1bHNlID0gMS4yOCArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDEyKSAqIDAuMTg7XG4gICAgICAgIGIuY29yZVBpdm90LnNjYWxlLnNldFNjYWxhcihwdWxzZSk7XG4gICAgICAgIGIuY29yZVBpdm90LnJvdGF0aW9uLnkgKz0gZHQgKiA0LjU7XG4gICAgICAgIGIuY29yZUxpZ2h0LmludGVuc2l0eSA9IDYuMiArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDEyKSAqIDEuODtcbiAgICAgICAgYi5jb3JlTGlnaHQuY29sb3Iuc2V0SGV4KDB4ZmZkMjRkKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGIuY29yZVBpdm90LnNjYWxlLnNldFNjYWxhcigwLjg1KTtcbiAgICAgICAgYi5jb3JlUGl2b3Qucm90YXRpb24ueSArPSBkdCAqIDAuODtcbiAgICAgICAgYi5jb3JlTGlnaHQuaW50ZW5zaXR5ID0gYi5kZWYuaGFzU2hpZWxkTWVjaGFuaWMgPyAxLjEgOiAzLjI7XG4gICAgICAgIGIuY29yZUxpZ2h0LmNvbG9yLnNldEhleChiLmRlZi5oYXNTaGllbGRNZWNoYW5pYyA/IDB4OWI1MmZmIDogMHhmZmJlNDIpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHJpbmdNYXQgPSBiLnJpbmdNZXNoLm1hdGVyaWFsIGFzIFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsO1xuXG4gICAgLy8gVlVMTkVSQUJMRSBTVEFURSAoQ29yZSBFeHBvc2VkISlcbiAgICBpZiAoYi5zdGF0ZSA9PT0gJ3Z1bG5lcmFibGUnKSB7XG4gICAgICBiLnZ1bG5lcmFibGVUaW1lciA9IE1hdGgubWF4KDAsIGIudnVsbmVyYWJsZVRpbWVyIC0gZHQpO1xuICAgICAgLy8gSW52aXRpbmcgZ29sZGVuIHJpbmcgcHVsc2luZyBhcm91bmQgdGhlIHN0YWdnZXJlZCBib3NzXG4gICAgICByaW5nTWF0LmNvbG9yLnNldEhleCgweGZmZDI0ZCk7XG4gICAgICByaW5nTWF0Lm9wYWNpdHkgPSAwLjM4ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogOSkgKiAwLjI7XG4gICAgICBjb25zdCByYWQgPSAzLjIgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiA3KSAqIDAuMjU7XG4gICAgICBiLnJpbmdNZXNoLnNjYWxlLnNldChyYWQsIHJhZCwgcmFkKTtcbiAgICAgIGIucmluZ01lc2gucG9zaXRpb24uc2V0KGIucG9zLngsIGIucG9zLnkgKyAwLjA4LCBiLnBvcy56KTtcblxuICAgICAgaWYgKGIud2VhcG9uUGl2b3QpIHtcbiAgICAgICAgYi53ZWFwb25QaXZvdC5yb3RhdGlvbi54ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAoYi53ZWFwb25QaXZvdC5yb3RhdGlvbi54LCAwLjg1LCBkdCAqIDUpO1xuICAgICAgfVxuICAgICAgYi5tZXNoLnBvc2l0aW9uLnNldChiLnBvcy54LCBiLnBvcy55IC0gMC4xNCwgYi5wb3Mueik7XG4gICAgICBjb25zdCBzY2wgPSBiLmhpdEZsYXNoID4gMCA/IDEuMzYgOiAxLjI1O1xuICAgICAgYi5tZXNoLnNjYWxlLnNldFNjYWxhcihzY2wpO1xuXG4gICAgICBpZiAoYi52dWxuZXJhYmxlVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLnJlZm9ybUJvc3NTaGllbGQoZmFsc2UpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFRyYWNrIHRhcmdldCAocHJlZmVyIHBsYXllciwgb3Igc2hhZG93IGlmIGNsb3NlKVxuICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuY29udHJvbGxpbmcgPT09ICdzaGFkb3cnICYmIHRoaXMuc2hhZG93RGV0YWNoZWQgJiYgYi5wb3MuZGlzdGFuY2VUbyh0aGlzLnNoYWRvd1BvcykgPCAxMVxuICAgICAgPyB0aGlzLnNoYWRvd1Bvc1xuICAgICAgOiB0aGlzLnBsYXllclBvcztcbiAgICBjb25zdCB0b1RhcmdldCA9IHRhcmdldC5jbG9uZSgpLnN1YihiLnBvcyk7XG4gICAgdG9UYXJnZXQueSA9IDA7XG4gICAgY29uc3QgZGlzdCA9IHRvVGFyZ2V0Lmxlbmd0aCgpO1xuICAgIGlmIChkaXN0ID4gMC4xKSB7XG4gICAgICBjb25zdCBkZXNpcmVkWWF3ID0gTWF0aC5hdGFuMigtdG9UYXJnZXQueCwgLXRvVGFyZ2V0LnopO1xuICAgICAgYi5tZXNoLnJvdGF0aW9uLnkgPSB0aGlzLmxlcnBBbmdsZShiLm1lc2gucm90YXRpb24ueSwgZGVzaXJlZFlhdywgTWF0aC5taW4oMSwgZHQgKiA0LjUpKTtcbiAgICB9XG5cbiAgICBjb25zdCBjaGFzZVNwZWVkID0gYi5waGFzZSA9PT0gMiA/IDQuMyA6IDMuNDtcblxuICAgIGlmIChiLnN0YXRlID09PSAnaWRsZScgfHwgYi5zdGF0ZSA9PT0gJ2NoYXNlJykge1xuICAgICAgcmluZ01hdC5vcGFjaXR5ID0gMDtcbiAgICAgIGlmIChkaXN0ID4gMy40KSB7XG4gICAgICAgIHRvVGFyZ2V0Lm5vcm1hbGl6ZSgpO1xuICAgICAgICBiLnBvcy5hZGRTY2FsZWRWZWN0b3IodG9UYXJnZXQsIGNoYXNlU3BlZWQgKiBkdCk7XG4gICAgICAgIC8vIEtlZXAgYm9zcyBpbnNpZGUgdGhlIGNlbnRyYWwgY291cnR5YXJkXG4gICAgICAgIGNvbnN0IGNsYW1wUiA9IE1hdGgubWF4KDQsIGIuZGVmLmFyZW5hUmFkaXVzIC0gMi42KTtcbiAgICAgICAgYi5wb3MueCA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcChiLnBvcy54LCBiLmhvbWVQb3MueCAtIGNsYW1wUiwgYi5ob21lUG9zLnggKyBjbGFtcFIpO1xuICAgICAgICBiLnBvcy56ID0gVEhSRUUuTWF0aFV0aWxzLmNsYW1wKGIucG9zLnosIGIuaG9tZVBvcy56IC0gY2xhbXBSLCBiLmhvbWVQb3MueiArIGNsYW1wUik7XG4gICAgICB9XG4gICAgICBpZiAoYi5kZWYuc3VtbW9uc01pbmlvbnMgJiYgYi5zdW1tb25Db29sZG93biA8PSAwKSB7XG4gICAgICAgIGNvbnN0IGFsaXZlTWluaW9ucyA9IHRoaXMuZW5lbWllcy5maWx0ZXIoKGUpID0+IGUuYWxpdmUgJiYgZS5pc0Jvc3NNaW5pb24pLmxlbmd0aDtcbiAgICAgICAgY29uc3QgbWF4TWluaW9ucyA9IGIucGhhc2UgPT09IDIgPyAzIDogMjtcbiAgICAgICAgaWYgKGFsaXZlTWluaW9ucyA8IG1heE1pbmlvbnMpIHtcbiAgICAgICAgICBiLnN0YXRlID0gJ3N1bW1vbic7XG4gICAgICAgICAgYi5zdGF0ZVRpbWVyID0gMS4wNTtcbiAgICAgICAgICBiLnN1bW1vbkNvb2xkb3duID0gYi5waGFzZSA9PT0gMiA/IDEyLjAgOiAxNC41O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGIuc3VtbW9uQ29vbGRvd24gPSA2LjA7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoYi5zdGF0ZVRpbWVyIDw9IDApIHtcbiAgICAgICAgYi5zdGF0ZSA9ICd0ZWxlZ3JhcGgnO1xuICAgICAgICBiLnN0YXRlVGltZXIgPSBiLnBoYXNlID09PSAyID8gMC45OCA6IDEuMTU7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChiLnN0YXRlID09PSAnc3VtbW9uJykge1xuICAgICAgY29uc3QgcHJvZyA9IDEgLSBNYXRoLm1heCgwLCBiLnN0YXRlVGltZXIpIC8gMS4wNTtcbiAgICAgIHJpbmdNYXQuY29sb3Iuc2V0SGV4KDB4YjQ3YWZmKTtcbiAgICAgIHJpbmdNYXQub3BhY2l0eSA9IDAuMjUgKyBwcm9nICogMC41NTtcbiAgICAgIGNvbnN0IHJhZCA9IDEuNSArIHByb2cgKiA0LjI7XG4gICAgICBiLnJpbmdNZXNoLnNjYWxlLnNldChyYWQsIHJhZCwgcmFkKTtcbiAgICAgIGIucmluZ01lc2gucG9zaXRpb24uc2V0KGIucG9zLngsIGIucG9zLnkgKyAwLjA4LCBiLnBvcy56KTtcbiAgICAgIGlmIChiLndlYXBvblBpdm90KSB7XG4gICAgICAgIGIud2VhcG9uUGl2b3Qucm90YXRpb24ueCA9IC1wcm9nICogMS4xO1xuICAgICAgfVxuICAgICAgaWYgKGIuc3RhdGVUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuc3VtbW9uQm9zc01pbmlvbnMoYi5waGFzZSA9PT0gMiA/IDIgOiAxKTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke2IuZGVmLm5hbWV9IHN1bW1vbnMgU2hhZG93IE1pbmlvbnMhYCk7XG4gICAgICAgIGIuc3RhdGUgPSAnY2hhc2UnO1xuICAgICAgICBiLnN0YXRlVGltZXIgPSAyLjA7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChiLnN0YXRlID09PSAndGVsZWdyYXBoJykge1xuICAgICAgLy8gQ2xlYXIgdGVsZWdyYXBoZWQgZ3JvdW5kIHJpbmcgd2FybmluZ1xuICAgICAgY29uc3QgZHVyID0gYi5waGFzZSA9PT0gMiA/IDAuOTggOiAxLjE1O1xuICAgICAgY29uc3QgcHJvZyA9IDEgLSBNYXRoLm1heCgwLCBiLnN0YXRlVGltZXIpIC8gZHVyO1xuICAgICAgcmluZ01hdC5jb2xvci5zZXRIZXgoMHhmZjViM2QpO1xuICAgICAgcmluZ01hdC5vcGFjaXR5ID0gMC4yNSArIHByb2cgKiAwLjU1O1xuICAgICAgY29uc3QgcmFkID0gMS4wICsgcHJvZyAqIDYuNTtcbiAgICAgIGIucmluZ01lc2guc2NhbGUuc2V0KHJhZCwgcmFkLCByYWQpO1xuICAgICAgYi5yaW5nTWVzaC5wb3NpdGlvbi5zZXQoYi5wb3MueCwgYi5wb3MueSArIDAuMDgsIGIucG9zLnopO1xuICAgICAgaWYgKGIud2VhcG9uUGl2b3QpIHtcbiAgICAgICAgYi53ZWFwb25QaXZvdC5yb3RhdGlvbi54ID0gLXByb2cgKiAxLjQ7XG4gICAgICB9XG4gICAgICBpZiAoYi5zdGF0ZVRpbWVyIDw9IDApIHtcbiAgICAgICAgYi5zdGF0ZSA9ICdzbGFtJztcbiAgICAgICAgYi5zdGF0ZVRpbWVyID0gMC4yODtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdoaXQnLCAxLjApO1xuICAgICAgICB0aGlzLmNhbVNoYWtlID0gTWF0aC5tYXgodGhpcy5jYW1TaGFrZSwgMC4zMik7XG4gICAgICAgIHRoaXMuc3Bhd25QYXJ0aWNsZXMoYi5wb3MuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgMC41LCAwKSksIGIuZGVmLmNvbG9yLCAyNiwgNy4yKTtcbiAgICAgICAgaWYgKHRoaXMucGxheWVyUG9zLmRpc3RhbmNlVG8oYi5wb3MpIDwgNS40KSB7XG4gICAgICAgICAgdGhpcy50YWtlRGFtYWdlKGIucGhhc2UgPT09IDIgPyAyNCA6IDIwLCBmYWxzZSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuc2hhZG93RGV0YWNoZWQgJiYgdGhpcy5zaGFkb3dQb3MuZGlzdGFuY2VUbyhiLnBvcykgPCA1LjQpIHtcbiAgICAgICAgICB0aGlzLnRha2VEYW1hZ2UoMTIsIGZhbHNlKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoYi5zdGF0ZSA9PT0gJ3NsYW0nKSB7XG4gICAgICBpZiAoYi53ZWFwb25QaXZvdCkgYi53ZWFwb25QaXZvdC5yb3RhdGlvbi54ID0gMS4xO1xuICAgICAgcmluZ01hdC5vcGFjaXR5ID0gTWF0aC5tYXgoMCwgcmluZ01hdC5vcGFjaXR5IC0gZHQgKiAzLjUpO1xuICAgICAgaWYgKGIuc3RhdGVUaW1lciA8PSAwKSB7XG4gICAgICAgIGIuc3RhdGUgPSAncmVjb3Zlcic7XG4gICAgICAgIGIuc3RhdGVUaW1lciA9IGIucGhhc2UgPT09IDIgPyAxLjI1IDogMS41O1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoYi5zdGF0ZSA9PT0gJ3JlY292ZXInKSB7XG4gICAgICByaW5nTWF0Lm9wYWNpdHkgPSAwO1xuICAgICAgaWYgKGIud2VhcG9uUGl2b3QpIGIud2VhcG9uUGl2b3Qucm90YXRpb24ueCA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKGIud2VhcG9uUGl2b3Qucm90YXRpb24ueCwgMCwgZHQgKiA0KTtcbiAgICAgIGlmIChiLnN0YXRlVGltZXIgPD0gMCkge1xuICAgICAgICBiLnN0YXRlID0gJ2NoYXNlJztcbiAgICAgICAgYi5zdGF0ZVRpbWVyID0gYi5waGFzZSA9PT0gMiA/IDEuNiA6IDIuMTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBiLm1lc2gucG9zaXRpb24uY29weShiLnBvcyk7XG4gICAgY29uc3Qgc2NsID0gYi5oaXRGbGFzaCA+IDAgPyAxLjM0IDogMS4yNTtcbiAgICBiLm1lc2guc2NhbGUuc2V0U2NhbGFyKHNjbCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBvcnRhbChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnBvcnRhbEdyb3VwKSByZXR1cm47XG4gICAgY29uc3Qga2V5T2sgPSAhdGhpcy5sZXZlbC5wb3J0YWxSZXF1aXJlc0tleSB8fCB0aGlzLmtleXNJbkxldmVsID4gMDtcbiAgICBjb25zdCBib3NzT2sgPSAhdGhpcy5sZXZlbC5wb3J0YWxSZXF1aXJlc0Jvc3MgfHwgIXRoaXMuYm9zcyB8fCAhdGhpcy5ib3NzLmFsaXZlO1xuICAgIHRoaXMucG9ydGFsVW5sb2NrZWQgPSBrZXlPayAmJiBib3NzT2s7XG5cbiAgICBjb25zdCBjb3JlID0gdGhpcy5wb3J0YWxHcm91cC5nZXRPYmplY3RCeU5hbWUoJ1BvcnRhbENvcmUnKSBhcyBUSFJFRS5NZXNoIHwgdW5kZWZpbmVkO1xuICAgIGlmIChjb3JlKSB7XG4gICAgICBjb25zdCBtYXQgPSBjb3JlLm1hdGVyaWFsIGFzIFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsO1xuICAgICAgaWYgKHRoaXMucG9ydGFsVW5sb2NrZWQpIHtcbiAgICAgICAgbWF0LmNvbG9yLnNldEhleCgweDRlZjJhMSk7XG4gICAgICAgIG1hdC5lbWlzc2l2ZS5zZXRIZXgoMHgzOGU4OWEpO1xuICAgICAgICBtYXQuZW1pc3NpdmVJbnRlbnNpdHkgPSAyLjQgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiA0KSAqIDAuNTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIG1hdC5jb2xvci5zZXRIZXgoMHg1NjRkNzUpO1xuICAgICAgICBtYXQuZW1pc3NpdmUuc2V0SGV4KDB4M2IyYzYzKTtcbiAgICAgICAgbWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gMC42O1xuICAgICAgfVxuICAgICAgY29yZS5yb3RhdGlvbi56ICs9IGR0ICogMS4yO1xuICAgIH1cblxuICAgIGNvbnN0IHBvcnRhbFBvcyA9IG5ldyBUSFJFRS5WZWN0b3IzKHRoaXMubGV2ZWwucG9ydGFsLngsIHRoaXMubGV2ZWwucG9ydGFsLnksIHRoaXMubGV2ZWwucG9ydGFsLnopO1xuICAgIGlmICh0aGlzLnBsYXllclBvcy5kaXN0YW5jZVRvKHBvcnRhbFBvcykgPCAyLjQpIHtcbiAgICAgIGlmICh0aGlzLnBvcnRhbFVubG9ja2VkKSB7XG4gICAgICAgIHRoaXMuY29tcGxldGVXb3JsZCgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgbXNnID0gdGhpcy5sZXZlbC5wb3J0YWxSZXF1aXJlc0Jvc3NcbiAgICAgICAgICA/IGBEZWZlYXQgJHt0aGlzLmJvc3M/LmRlZi5uYW1lID8/ICd0aGUgYm9zcyd9IHRvIHVubG9jayB0aGUgcG9ydGFsIWBcbiAgICAgICAgICA6ICdGaW5kIHRoZSBHb2xkZW4gS2V5IHRvIHVubG9jayB0aGlzIHBvcnRhbCEnO1xuICAgICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgbXNnKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNvbXBsZXRlV29ybGQoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5KCd2aWN0b3J5JywgMS4wKTtcbiAgICB0aGlzLnNjb3JlICs9IDUwMDtcbiAgICBpZiAoIXRoaXMuc2F2ZS5jb21wbGV0ZWRXb3JsZHMuaW5jbHVkZXModGhpcy5sZXZlbC5pbmRleCkpIHtcbiAgICAgIHRoaXMuc2F2ZS5jb21wbGV0ZWRXb3JsZHMucHVzaCh0aGlzLmxldmVsLmluZGV4KTtcbiAgICB9XG4gICAgdGhpcy5zYXZlLnVubG9ja2VkV29ybGQgPSBNYXRoLm1heCh0aGlzLnNhdmUudW5sb2NrZWRXb3JsZCwgTWF0aC5taW4oTEVWRUxTLmxlbmd0aCAtIDEsIHRoaXMubGV2ZWwuaW5kZXggKyAxKSk7XG4gICAgdGhpcy5zYXZlLmhpZ2hTY29yZSA9IE1hdGgubWF4KHRoaXMuc2F2ZS5oaWdoU2NvcmUsIHRoaXMuc2NvcmUpO1xuICAgIHBlcnNpc3RTYXZlKHRoaXMuc2F2ZSk7XG5cbiAgICBpZiAodGhpcy5sZXZlbC5pbmRleCA8IExFVkVMUy5sZW5ndGggLSAxKSB7XG4gICAgICBjb25zdCBuZXh0SWR4ID0gdGhpcy5sZXZlbC5pbmRleCArIDE7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7dGhpcy5sZXZlbC5uYW1lfSBDbGVhcmVkISBFbnRlcmluZyAke0xFVkVMU1tuZXh0SWR4XS5uYW1lfS4uLmApO1xuICAgICAgdGhpcy5zdGFydFdvcmxkKG5leHRJZHgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICd2aWN0b3J5JztcbiAgICAgIHRoaXMuc3luY1RvdWNoQ29udHJvbHMoKTtcbiAgICAgIHRoaXMuZW1pdEh1ZCgpO1xuICAgICAgdGhpcy5lbWl0KCdnYW1lb3ZlcicsIHsgdmljdG9yeTogdHJ1ZSwgc2NvcmU6IHRoaXMuc2NvcmUsIGNvaW5zOiB0aGlzLnNhdmUuY29pbnMsIHJ1bmVzdG9uZXM6IHRoaXMuc2F2ZS5ydW5lc3RvbmVzIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdGFrZURhbWFnZShhbW91bnQ6IG51bWJlciwgZmVsbDogYm9vbGVhbik6IHZvaWQge1xuICAgIGlmICh0aGlzLmludnVsblRpbWVyID4gMCAmJiAhZmVsbCkgcmV0dXJuO1xuICAgIHRoaXMuaW52dWxuVGltZXIgPSAwLjg1O1xuICAgIHRoaXMuaGVhbHRoID0gTWF0aC5tYXgoMCwgdGhpcy5oZWFsdGggLSBhbW91bnQpO1xuICAgIHRoaXMuY2FtU2hha2UgPSBNYXRoLm1heCh0aGlzLmNhbVNoYWtlLCAwLjMpO1xuICAgIHRoaXMuYXVkaW8ucGxheSgnaGl0JywgMC45KTtcblxuICAgIGlmIChmZWxsKSB7XG4gICAgICB0aGlzLnBsYXllclBvcy5jb3B5KHRoaXMucmVzcGF3blBvcyk7XG4gICAgICB0aGlzLnBsYXllclZlbC5zZXQoMCwgMCwgMCk7XG4gICAgICB0aGlzLnRyaWdnZXJTaGFkb3dSZWNhbGwoKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5oZWFsdGggPD0gMCkge1xuICAgICAgdGhpcy5saXZlcyAtPSAxO1xuICAgICAgaWYgKHRoaXMubGl2ZXMgPiAwKSB7XG4gICAgICAgIHRoaXMuaGVhbHRoID0gdGhpcy5tYXhIZWFsdGg7XG4gICAgICAgIHRoaXMucGxheWVyUG9zLmNvcHkodGhpcy5yZXNwYXduUG9zKTtcbiAgICAgICAgdGhpcy5wbGF5ZXJWZWwuc2V0KDAsIDAsIDApO1xuICAgICAgICB0aGlzLnRyaWdnZXJTaGFkb3dSZWNhbGwoKTtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdSZXR1cm5lZCB0byBsYXN0IENoZWNrcG9pbnQhJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICAgIHRoaXMuc3luY1RvdWNoQ29udHJvbHMoKTtcbiAgICAgICAgdGhpcy5lbWl0KCdnYW1lb3ZlcicsIHsgdmljdG9yeTogZmFsc2UsIHNjb3JlOiB0aGlzLnNjb3JlLCBjb2luczogdGhpcy5zYXZlLmNvaW5zLCBydW5lc3RvbmVzOiB0aGlzLnNhdmUucnVuZXN0b25lcyB9KTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBhcnRpY2xlcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMucGFydGljbGVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwdCA9IHRoaXMucGFydGljbGVzW2ldO1xuICAgICAgcHQubGlmZSAtPSBkdDtcbiAgICAgIGlmIChwdC5saWZlIDw9IDApIHtcbiAgICAgICAgdGhpcy53b3JsZFJvb3QucmVtb3ZlKHB0Lm1lc2gpO1xuICAgICAgICAocHQubWVzaC5tYXRlcmlhbCBhcyBUSFJFRS5NYXRlcmlhbCkuZGlzcG9zZSgpO1xuICAgICAgICB0aGlzLnBhcnRpY2xlcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgcHQudmVsLnkgLT0gOS44ICogZHQ7XG4gICAgICBwdC5tZXNoLnBvc2l0aW9uLmFkZFNjYWxlZFZlY3RvcihwdC52ZWwsIGR0KTtcbiAgICAgIHB0Lm1lc2gucm90YXRpb24ueCArPSBkdCAqIDU7XG4gICAgICBwdC5tZXNoLnJvdGF0aW9uLnkgKz0gZHQgKiA0O1xuICAgICAgY29uc3QgYWxwaGEgPSBNYXRoLm1heCgwLCBwdC5saWZlIC8gcHQubWF4TGlmZSk7XG4gICAgICAocHQubWVzaC5tYXRlcmlhbCBhcyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCkub3BhY2l0eSA9IGFscGhhO1xuICAgICAgcHQubWVzaC5zY2FsZS5zZXRTY2FsYXIoYWxwaGEpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQW1iaWVudFZpc3VhbHMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLmFtYmllbnRNb3Rlcykge1xuICAgICAgdGhpcy5hbWJpZW50TW90ZXMucm90YXRpb24ueSArPSBkdCAqIDAuMDM7XG4gICAgICB0aGlzLmFtYmllbnRNb3Rlcy5wb3NpdGlvbi55ID0gTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMC43KSAqIDAuNDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFuaW1hdGVDaGFyYWN0ZXJzKF9kdDogbnVtYmVyLCBtb3ZlZFBsYXllcjogYm9vbGVhbiwgbW92ZWRTaGFkb3c6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAodGhpcy5wbGF5ZXJNZXNoKSB7XG4gICAgICB0aGlzLnBsYXllck1lc2gucG9zaXRpb24uY29weSh0aGlzLnBsYXllclBvcyk7XG4gICAgICB0aGlzLnBsYXllck1lc2gucm90YXRpb24ueSA9IHRoaXMucGxheWVyWWF3O1xuICAgICAgY29uc3QgYm9iID0gbW92ZWRQbGF5ZXIgPyBNYXRoLmFicyhNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAxMSkpICogMC4wOCA6IE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDIuMikgKiAwLjAyNTtcbiAgICAgIHRoaXMucGxheWVyTWVzaC5wb3NpdGlvbi55ICs9IGJvYjtcbiAgICAgIGNvbnN0IGNhcGUgPSB0aGlzLnBsYXllck1lc2guZ2V0T2JqZWN0QnlOYW1lKCdDYXBlUGl2b3QnKTtcbiAgICAgIGlmIChjYXBlKSBjYXBlLnJvdGF0aW9uLnggPSBtb3ZlZFBsYXllciA/IDAuMzUgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAxMikgKiAwLjEyIDogMC4wOCArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDIuNSkgKiAwLjA0O1xuICAgICAgY29uc3QgYXJtTCA9IHRoaXMucGxheWVyTWVzaC5nZXRPYmplY3RCeU5hbWUoJ0xlZnRBcm1QaXZvdCcpO1xuICAgICAgY29uc3QgYXJtUiA9IHRoaXMucGxheWVyTWVzaC5nZXRPYmplY3RCeU5hbWUoJ1JpZ2h0QXJtUGl2b3QnKTtcbiAgICAgIGlmIChhcm1MICYmIGFybVIpIHtcbiAgICAgICAgY29uc3Qgc3dpbmcgPSBtb3ZlZFBsYXllciA/IE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDExKSAqIDAuNDUgOiAwO1xuICAgICAgICBhcm1MLnJvdGF0aW9uLnggPSBzd2luZztcbiAgICAgICAgYXJtUi5yb3RhdGlvbi54ID0gLXN3aW5nO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0aGlzLnNoYWRvd01lc2ggJiYgdGhpcy5zaGFkb3dEZXRhY2hlZCkge1xuICAgICAgdGhpcy5zaGFkb3dNZXNoLnBvc2l0aW9uLmNvcHkodGhpcy5zaGFkb3dQb3MpO1xuICAgICAgdGhpcy5zaGFkb3dNZXNoLnBvc2l0aW9uLnkgKz0gMC4xNCArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDQuMikgKiAwLjEyO1xuICAgICAgdGhpcy5zaGFkb3dNZXNoLnJvdGF0aW9uLnkgPSB0aGlzLnNoYWRvd1lhdztcbiAgICAgIGNvbnN0IHMgPSBtb3ZlZFNoYWRvdyA/IDEuMDQgOiAxLjA7XG4gICAgICB0aGlzLnNoYWRvd01lc2guc2NhbGUuc2V0KHMsIDEuMCArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDUpICogMC4wMywgcyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDYW1lcmEoX2R0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBob3JpeiA9IE1hdGguY29zKHRoaXMuY2FtUGl0Y2gpICogdGhpcy5jYW1EaXN0O1xuICAgIGNvbnN0IHZlcnQgPSBNYXRoLnNpbih0aGlzLmNhbVBpdGNoKSAqIHRoaXMuY2FtRGlzdDtcbiAgICBjb25zdCBzaGFrZVggPSB0aGlzLmNhbVNoYWtlID4gMCA/IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIHRoaXMuY2FtU2hha2UgOiAwO1xuICAgIGNvbnN0IHNoYWtlWSA9IHRoaXMuY2FtU2hha2UgPiAwID8gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogdGhpcy5jYW1TaGFrZSA6IDA7XG5cbiAgICB0aGlzLmNhbWVyYS5wb3NpdGlvbi5zZXQoXG4gICAgICB0aGlzLmNhbUZvY3VzLnggKyBNYXRoLnNpbih0aGlzLmNhbVlhdykgKiBob3JpeiArIHNoYWtlWCxcbiAgICAgIHRoaXMuY2FtRm9jdXMueSArIHZlcnQgKyBzaGFrZVksXG4gICAgICB0aGlzLmNhbUZvY3VzLnogKyBNYXRoLmNvcyh0aGlzLmNhbVlhdykgKiBob3JpelxuICAgICk7XG4gICAgdGhpcy5jYW1lcmEubG9va0F0KHRoaXMuY2FtRm9jdXMpO1xuICB9XG5cbiAgcHJpdmF0ZSBwb2xsSGFyZHdhcmVHYW1lcGFkKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzPy4oKTtcbiAgICBpZiAoIXBhZHMpIHJldHVybjtcbiAgICBjb25zdCBncCA9IHBhZHNbMF07XG4gICAgaWYgKCFncCkgcmV0dXJuO1xuICAgIGNvbnN0IHJ4ID0gTWF0aC5hYnMoZ3AuYXhlc1syXSA/PyAwKSA+IDAuMTggPyBncC5heGVzWzJdIDogMDtcbiAgICBjb25zdCByeSA9IE1hdGguYWJzKGdwLmF4ZXNbM10gPz8gMCkgPiAwLjE4ID8gZ3AuYXhlc1szXSA6IDA7XG4gICAgdGhpcy5jYW1ZYXcgLT0gcnggKiAyLjIgKiBkdCAqIHRoaXMuc2F2ZS5zZXR0aW5ncy5jYW1lcmFTZW5zaXRpdml0eTtcbiAgICB0aGlzLmNhbVBpdGNoID0gTWF0aC5tYXgoMC4xOCwgTWF0aC5taW4oMS4xOCwgdGhpcy5jYW1QaXRjaCArIHJ5ICogMS40ICogZHQpKTtcbiAgfVxuXG4gIHByaXZhdGUgbGVycEFuZ2xlKGE6IG51bWJlciwgYjogbnVtYmVyLCB0OiBudW1iZXIpOiBudW1iZXIge1xuICAgIGxldCBkaWZmID0gKChiIC0gYSArIE1hdGguUEkpICUgKE1hdGguUEkgKiAyKSkgLSBNYXRoLlBJO1xuICAgIGlmIChkaWZmIDwgLU1hdGguUEkpIGRpZmYgKz0gTWF0aC5QSSAqIDI7XG4gICAgcmV0dXJuIGEgKyBkaWZmICogdDtcbiAgfVxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgLy8gSU5QVVQgQklORElOR1NcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICBwcml2YXRlIGJpbmRJbnB1dCgpOiB2b2lkIHtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAoWydTcGFjZScsICdBcnJvd1VwJywgJ0Fycm93RG93bicsICdBcnJvd0xlZnQnLCAnQXJyb3dSaWdodCcsICdUYWInXS5pbmNsdWRlcyhlLmNvZGUpKSB7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB9XG4gICAgICB0aGlzLmtleXNEb3duLmFkZChlLmNvZGUpO1xuXG4gICAgICBpZiAoZS5jb2RlID09PSAnRXNjYXBlJyB8fCBlLmNvZGUgPT09ICdLZXlQJykge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykgdGhpcy5wYXVzZSgpO1xuICAgICAgICBlbHNlIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BhdXNlZCcpIHRoaXMucmVzdW1lKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG5cbiAgICAgIGlmIChlLmNvZGUgPT09ICdTcGFjZScpIHRoaXMuanVtcEJ1ZmZlciA9IDAuMTQ7XG4gICAgICBpZiAoZS5jb2RlID09PSAnS2V5RicgfHwgZS5jb2RlID09PSAnVGFiJykgdGhpcy50cmlnZ2VyU2hhZG93U3dpdGNoKCk7XG4gICAgICBpZiAoZS5jb2RlID09PSAnS2V5UicgfHwgZS5jb2RlID09PSAnRGlnaXQyJykgdGhpcy50cmlnZ2VyU2hhZG93UmVjYWxsKCk7XG4gICAgICBpZiAoZS5jb2RlID09PSAnS2V5SicgfHwgZS5jb2RlID09PSAnRGlnaXQxJykgdGhpcy50cmlnZ2VyU2hhZG93U3RyaWtlKCk7XG4gICAgICBpZiAoZS5jb2RlID09PSAnS2V5QycgfHwgZS5jb2RlID09PSAnRGlnaXQzJykgdGhpcy50cmlnZ2VyU2hhZG93QW5jaG9yKCk7XG4gICAgfSk7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5dXAnLCAoZSkgPT4ge1xuICAgICAgdGhpcy5rZXlzRG93bi5kZWxldGUoZS5jb2RlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgdGhpcy5pc0RyYWdnaW5nID0gdHJ1ZTtcbiAgICAgIHRoaXMuZHJhZ01vdmVkID0gZmFsc2U7XG4gICAgICB0aGlzLmxhc3RQb2ludGVyWCA9IGUuY2xpZW50WDtcbiAgICAgIHRoaXMubGFzdFBvaW50ZXJZID0gZS5jbGllbnRZO1xuICAgIH0pO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJywgKGUpID0+IHtcbiAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nIHx8IHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGNvbnN0IGR4ID0gZS5jbGllbnRYIC0gdGhpcy5sYXN0UG9pbnRlclg7XG4gICAgICBjb25zdCBkeSA9IGUuY2xpZW50WSAtIHRoaXMubGFzdFBvaW50ZXJZO1xuICAgICAgaWYgKE1hdGguaHlwb3QoZHgsIGR5KSA+IDQpIHRoaXMuZHJhZ01vdmVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubGFzdFBvaW50ZXJYID0gZS5jbGllbnRYO1xuICAgICAgdGhpcy5sYXN0UG9pbnRlclkgPSBlLmNsaWVudFk7XG4gICAgICBjb25zdCBzZW5zID0gMC4wMDU1ICogdGhpcy5zYXZlLnNldHRpbmdzLmNhbWVyYVNlbnNpdGl2aXR5O1xuICAgICAgdGhpcy5jYW1ZYXcgLT0gZHggKiBzZW5zO1xuICAgICAgdGhpcy5jYW1QaXRjaCA9IE1hdGgubWF4KDAuMTYsIE1hdGgubWluKDEuMjIsIHRoaXMuY2FtUGl0Y2ggKyBkeSAqIHNlbnMpKTtcbiAgICB9KTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuaXNEcmFnZ2luZyAmJiAhdGhpcy5kcmFnTW92ZWQgJiYgZS5idXR0b24gPT09IDAgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICB0aGlzLnRyaWdnZXJTaGFkb3dTdHJpa2UoKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlO1xuICAgIH0pO1xuXG4gICAgdGhpcy5jYW52YXMuYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAgICd3aGVlbCcsXG4gICAgICAoZSkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgICB0aGlzLmNhbURpc3QgPSBNYXRoLm1heCg2LjUsIE1hdGgubWluKDE4LjUsIHRoaXMuY2FtRGlzdCArIGUuZGVsdGFZICogMC4wMDgpKTtcbiAgICAgIH0sXG4gICAgICB7IHBhc3NpdmU6IHRydWUgfVxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgZ2V0SHVkU25hcHNob3QoKTogSHVkU25hcHNob3Qge1xuICAgIGNvbnN0IGRpc3QgPSB0aGlzLnNoYWRvd0RldGFjaGVkID8gdGhpcy5zaGFkb3dQb3MuZGlzdGFuY2VUbyh0aGlzLnBsYXllclBvcykgOiAwO1xuICAgIGNvbnN0IG1heFQgPSB0aGlzLmdldE1heFRldGhlcigpO1xuICAgIGNvbnN0IGxpdFNpZ2lscyA9IHRoaXMuZ2V0TGl0Qm9zc1NpZ2lscygpO1xuXG4gICAgbGV0IG9iamVjdGl2ZSA9IHRoaXMubGV2ZWwub2JqZWN0aXZlO1xuICAgIGlmICh0aGlzLmJvc3MgJiYgdGhpcy5ib3NzLmRlZi5oYXNTaGllbGRNZWNoYW5pYykge1xuICAgICAgaWYgKCF0aGlzLmJvc3MuYWxpdmUpIHtcbiAgICAgICAgb2JqZWN0aXZlID0gYCR7dGhpcy5ib3NzLmRlZi5uYW1lfSB2YW5xdWlzaGVkISBFbnRlciB0aGUgdW5sb2NrZWQgUmVhbG0gUG9ydGFsIGFoZWFkYDtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5ib3NzLmFjdGl2ZSkge1xuICAgICAgICBpZiAodGhpcy5ib3NzLnNoaWVsZFVwKSB7XG4gICAgICAgICAgb2JqZWN0aXZlID0gYEFjdGl2YXRlICR7dGhpcy5ib3NzLnNpZ2lsc1JlcXVpcmVkfSBTaGFkb3cgU2lnaWxzICgke2xpdFNpZ2lsc30vJHt0aGlzLmJvc3Muc2lnaWxzUmVxdWlyZWR9KSB3aXRoIHlvdXIgU2hhZG93IChGKSB0byBicmVhayB0aGUgYmFycmllcmA7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgb2JqZWN0aXZlID0gYFZ1bG5lcmFibGUgQ29yZSBleHBvc2VkISBTdHJpa2UgdGhlICR7dGhpcy5ib3NzLmRlZi5uYW1lfSBub3cgKEogLyBMZWZ0IENsaWNrKSFgO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICB3b3JsZEluZGV4OiB0aGlzLmxldmVsLmluZGV4LFxuICAgICAgd29ybGROYW1lOiBgJHt0aGlzLmxldmVsLnN1YnRpdGxlfSBcdTIwMTQgJHt0aGlzLmxldmVsLm5hbWV9YCxcbiAgICAgIG9iamVjdGl2ZSxcbiAgICAgIGhlYWx0aDogTWF0aC5yb3VuZCh0aGlzLmhlYWx0aCksXG4gICAgICBtYXhIZWFsdGg6IHRoaXMubWF4SGVhbHRoLFxuICAgICAgY29pbnM6IHRoaXMuc2F2ZS5jb2lucyxcbiAgICAgIGtleXM6IHRoaXMua2V5c0luTGV2ZWwsXG4gICAgICBydW5lc3RvbmVzOiB0aGlzLnNhdmUucnVuZXN0b25lcyxcbiAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgY29udHJvbGxpbmc6IHRoaXMuY29udHJvbGxpbmcsXG4gICAgICBzaGFkb3dEZXRhY2hlZDogdGhpcy5zaGFkb3dEZXRhY2hlZCxcbiAgICAgIHNoYWRvd0FuY2hvcmVkOiB0aGlzLnNoYWRvd0FuY2hvcmVkLFxuICAgICAgYW5jaG9yVW5sb2NrZWQ6IHRoaXMuc2F2ZS5hbmNob3JVbmxvY2tlZCB8fCB0aGlzLmxldmVsLmluZGV4ID49IDIsXG4gICAgICB0ZXRoZXJEaXN0YW5jZTogZGlzdCxcbiAgICAgIG1heFRldGhlcjogbWF4VCxcbiAgICAgIHRldGhlclRlbnNpb246IE1hdGgubWluKDEsIGRpc3QgLyBtYXhUKSxcbiAgICAgIHN0cmlrZUNvb2xkb3duOiB0aGlzLnN0cmlrZUNvb2xkb3duLFxuICAgICAgYm9zczogdGhpcy5ib3NzICYmIHRoaXMuYm9zcy5hbGl2ZVxuICAgICAgICA/IHtcbiAgICAgICAgICAgIG5hbWU6IHRoaXMuYm9zcy5kZWYubmFtZSxcbiAgICAgICAgICAgIGhwOiB0aGlzLmJvc3MuaHAsXG4gICAgICAgICAgICBtYXhIcDogdGhpcy5ib3NzLm1heEhwLFxuICAgICAgICAgICAgYWN0aXZlOiB0aGlzLmJvc3MuYWN0aXZlLFxuICAgICAgICAgICAgcGhhc2U6IHRoaXMuYm9zcy5waGFzZSxcbiAgICAgICAgICAgIHNoaWVsZFVwOiB0aGlzLmJvc3Muc2hpZWxkVXAsXG4gICAgICAgICAgICBzaWdpbHNMaXQ6IGxpdFNpZ2lscyxcbiAgICAgICAgICAgIHNpZ2lsc1JlcXVpcmVkOiB0aGlzLmJvc3Muc2lnaWxzUmVxdWlyZWQsXG4gICAgICAgICAgICB2dWxuZXJhYmxlVGltZXI6IHRoaXMuYm9zcy52dWxuZXJhYmxlVGltZXIsXG4gICAgICAgICAgfVxuICAgICAgICA6IG51bGwsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZW1pdEh1ZCgpOiB2b2lkIHtcbiAgICB0aGlzLmVtaXQoJ2h1ZCcsIHRoaXMuZ2V0SHVkU25hcHNob3QoKSk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNXaW5kb3dTdGF0ZSgpOiB2b2lkIHtcbiAgICBpZiAoIXdpbmRvdy5nYW1lKSByZXR1cm47XG4gICAgY29uc3QgZGlzdCA9IHRoaXMuc2hhZG93RGV0YWNoZWQgPyB0aGlzLnNoYWRvd1Bvcy5kaXN0YW5jZVRvKHRoaXMucGxheWVyUG9zKSA6IDA7XG4gICAgY29uc3QgbWF4VCA9IHRoaXMuZ2V0TWF4VGV0aGVyKCk7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuc2NyZWVuID0gdGhpcy5zY3JlZW47XG4gICAgd2luZG93LmdhbWUuc3RhdGUuc2NvcmUgPSB0aGlzLnNjb3JlO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmxpdmVzID0gdGhpcy5saXZlcztcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS53b3JsZEluZGV4ID0gdGhpcy5sZXZlbC5pbmRleDtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS53b3JsZE5hbWUgPSB0aGlzLmxldmVsLm5hbWU7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuaGVhbHRoID0gTWF0aC5yb3VuZCh0aGlzLmhlYWx0aCk7XG4gICAgd2luZG93LmdhbWUuc3RhdGUuY29pbnMgPSB0aGlzLnNhdmUuY29pbnM7XG4gICAgd2luZG93LmdhbWUuc3RhdGUua2V5cyA9IHRoaXMua2V5c0luTGV2ZWw7XG4gICAgd2luZG93LmdhbWUuc3RhdGUucnVuZXN0b25lcyA9IHRoaXMuc2F2ZS5ydW5lc3RvbmVzO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmNvbnRyb2xsaW5nID0gdGhpcy5jb250cm9sbGluZztcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5zaGFkb3dEZXRhY2hlZCA9IHRoaXMuc2hhZG93RGV0YWNoZWQ7XG4gICAgd2luZG93LmdhbWUuc3RhdGUudGV0aGVyVGVuc2lvbiA9IE1hdGgubWluKDEsIGRpc3QgLyBtYXhUKTtcbiAgICB3aW5kb3cuZ2FtZS5zdGF0ZS5tYXhUZXRoZXIgPSBtYXhUO1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnBsYXllciA9IHtcbiAgICAgIHg6IE1hdGgucm91bmQodGhpcy5wbGF5ZXJQb3MueCAqIDEwMCkgLyAxMDAsXG4gICAgICB5OiBNYXRoLnJvdW5kKHRoaXMucGxheWVyUG9zLnkgKiAxMDApIC8gMTAwLFxuICAgICAgejogTWF0aC5yb3VuZCh0aGlzLnBsYXllclBvcy56ICogMTAwKSAvIDEwMCxcbiAgICB9O1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLnNoYWRvdyA9IHtcbiAgICAgIHg6IE1hdGgucm91bmQodGhpcy5zaGFkb3dQb3MueCAqIDEwMCkgLyAxMDAsXG4gICAgICB5OiBNYXRoLnJvdW5kKHRoaXMuc2hhZG93UG9zLnkgKiAxMDApIC8gMTAwLFxuICAgICAgejogTWF0aC5yb3VuZCh0aGlzLnNoYWRvd1Bvcy56ICogMTAwKSAvIDEwMCxcbiAgICB9O1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlLmJvc3MgPSB0aGlzLmJvc3NcbiAgICAgID8ge1xuICAgICAgICAgIG5hbWU6IHRoaXMuYm9zcy5kZWYubmFtZSxcbiAgICAgICAgICBocDogdGhpcy5ib3NzLmhwLFxuICAgICAgICAgIG1heEhwOiB0aGlzLmJvc3MubWF4SHAsXG4gICAgICAgICAgYWxpdmU6IHRoaXMuYm9zcy5hbGl2ZSxcbiAgICAgICAgICBhY3RpdmU6IHRoaXMuYm9zcy5hY3RpdmUsXG4gICAgICAgICAgcGhhc2U6IHRoaXMuYm9zcy5waGFzZSxcbiAgICAgICAgICBzaGllbGRVcDogdGhpcy5ib3NzLnNoaWVsZFVwLFxuICAgICAgICAgIHNpZ2lsc0xpdDogdGhpcy5nZXRMaXRCb3NzU2lnaWxzKCksXG4gICAgICAgICAgc2lnaWxzUmVxdWlyZWQ6IHRoaXMuYm9zcy5zaWdpbHNSZXF1aXJlZCxcbiAgICAgICAgICB2dWxuZXJhYmxlVGltZXI6IE1hdGgucm91bmQodGhpcy5ib3NzLnZ1bG5lcmFibGVUaW1lciAqIDEwKSAvIDEwLFxuICAgICAgICAgIG1pbmlvbnNBbGl2ZTogdGhpcy5lbmVtaWVzLmZpbHRlcigoZSkgPT4gZS5hbGl2ZSAmJiBlLmlzQm9zc01pbmlvbikubGVuZ3RoLFxuICAgICAgICB9XG4gICAgICA6IG51bGw7XG4gIH1cblxuICBwcml2YXRlIHJlZ2lzdGVyV2luZG93SGFuZGxlKCk6IHZvaWQge1xuICAgIHdpbmRvdy5nYW1lID0ge1xuICAgICAgc3RhdGU6IHtcbiAgICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICAgIGxpdmVzOiB0aGlzLmxpdmVzLFxuICAgICAgICB3b3JsZEluZGV4OiB0aGlzLmxldmVsLmluZGV4LFxuICAgICAgICB3b3JsZE5hbWU6IHRoaXMubGV2ZWwubmFtZSxcbiAgICAgICAgaGVhbHRoOiB0aGlzLmhlYWx0aCxcbiAgICAgICAgY29pbnM6IHRoaXMuc2F2ZS5jb2lucyxcbiAgICAgICAga2V5czogdGhpcy5rZXlzSW5MZXZlbCxcbiAgICAgICAgcnVuZXN0b25lczogdGhpcy5zYXZlLnJ1bmVzdG9uZXMsXG4gICAgICAgIGNvbnRyb2xsaW5nOiB0aGlzLmNvbnRyb2xsaW5nLFxuICAgICAgICBzaGFkb3dEZXRhY2hlZDogdGhpcy5zaGFkb3dEZXRhY2hlZCxcbiAgICAgICAgdGV0aGVyVGVuc2lvbjogMCxcbiAgICAgICAgbWF4VGV0aGVyOiB0aGlzLmdldE1heFRldGhlcigpLFxuICAgICAgICBwbGF5ZXI6IHsgeDogdGhpcy5wbGF5ZXJQb3MueCwgeTogdGhpcy5wbGF5ZXJQb3MueSwgejogdGhpcy5wbGF5ZXJQb3MueiB9LFxuICAgICAgICBzaGFkb3c6IHsgeDogdGhpcy5zaGFkb3dQb3MueCwgeTogdGhpcy5zaGFkb3dQb3MueSwgejogdGhpcy5zaGFkb3dQb3MueiB9LFxuICAgICAgICBib3NzOiBudWxsLFxuICAgICAgfSxcbiAgICAgIHNpbTogKHNlY29uZHM6IG51bWJlcikgPT4ge1xuICAgICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAvICgxIC8gNjApKSk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICAgIHRoaXMuc3RlcCgxIC8gNjApO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuY29tcG9zZXIucmVuZGVyKCk7XG4gICAgICB9LFxuICAgICAgcGF1c2U6ICgpID0+IHRoaXMucGF1c2UoKSxcbiAgICAgIHJlc3VtZTogKCkgPT4gdGhpcy5yZXN1bWUoKSxcbiAgICAgIHN0YXJ0V29ybGQ6IChpbmRleDogbnVtYmVyKSA9PiB0aGlzLnN0YXJ0V29ybGQoaW5kZXgpLFxuICAgICAgdGVsZXBvcnRUb1BvcnRhbDogKCkgPT4ge1xuICAgICAgICB0aGlzLnBsYXllclBvcy5zZXQodGhpcy5sZXZlbC5wb3J0YWwueCwgdGhpcy5sZXZlbC5wb3J0YWwueSArIDAuMiwgdGhpcy5sZXZlbC5wb3J0YWwueiArIDIuNSk7XG4gICAgICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgICB9LFxuICAgICAgdGVsZXBvcnRUb0Jvc3M6ICgpID0+IHtcbiAgICAgICAgaWYgKCF0aGlzLmJvc3MpIHJldHVybjtcbiAgICAgICAgdGhpcy5wbGF5ZXJQb3Muc2V0KHRoaXMuYm9zcy5ob21lUG9zLngsIDAuMiwgdGhpcy5ib3NzLmhvbWVQb3MueiArIDExLjUpO1xuICAgICAgICB0aGlzLnBsYXllclZlbC5zZXQoMCwgMCwgMCk7XG4gICAgICAgIHRoaXMuY2FtWWF3ID0gMDtcbiAgICAgICAgdGhpcy5jYW1QaXRjaCA9IDAuMzY7XG4gICAgICAgIHRoaXMuY2FtRm9jdXMuY29weSh0aGlzLnBsYXllclBvcykuYWRkKG5ldyBUSFJFRS5WZWN0b3IzKDAsIDEuNCwgLTMpKTtcbiAgICAgICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIGNhbmNlbEFuaW1hdGlvbkZyYW1lKHRoaXMucmFmSWQpO1xuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICB9XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IHsgTGV2ZWxEZWYgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IExFVkVMUzogTGV2ZWxEZWZbXSA9IFtcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAvLyAwLiBUVVRPUklBTCBcdTIwMTQgQVdBS0VOSU5HIEdMQURFXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAge1xuICAgIGluZGV4OiAwLFxuICAgIGlkOiAndHV0b3JpYWwnLFxuICAgIG5hbWU6ICdBd2FrZW5pbmcgR2xhZGUnLFxuICAgIHN1YnRpdGxlOiAnVHV0b3JpYWwnLFxuICAgIHRoZW1lOiAndHV0b3JpYWwnLFxuICAgIGRlc2NyaXB0aW9uOiAnTGVhcm4gdG8gbW92ZSwganVtcCwgZGV0YWNoIHlvdXIgc2hhZG93IHRocm91Z2ggaXJvbiBnYXRlcywgYW5kIGF3YWtlbiB0aGUgZmlyc3QgcG9ydGFsLicsXG4gICAgc3Bhd246IHsgeDogMCwgeTogMC4xLCB6OiAxMiB9LFxuICAgIHBvcnRhbDogeyB4OiAwLCB5OiAwLCB6OiAtMjggfSxcbiAgICBza3lUb3A6IDB4MTYyODM4LFxuICAgIHNreUJvdHRvbTogMHgzYjZhNmMsXG4gICAgZm9nQ29sb3I6IDB4MjY0ODRlLFxuICAgIGZvZ05lYXI6IDI2LFxuICAgIGZvZ0ZhcjogOTUsXG4gICAgaGVtaVNreTogMHg5ZGU2ZGYsXG4gICAgaGVtaUdyb3VuZDogMHgyNDNiMmMsXG4gICAgaGVtaUludGVuc2l0eTogMS41NSxcbiAgICBkaXJDb2xvcjogMHhmZmU5YmEsXG4gICAgZGlySW50ZW5zaXR5OiAyLjYsXG4gICAgZ3JvdW5kVGV4dHVyZTogJ2ZvcmVzdCcsXG4gICAgb2JqZWN0aXZlOiAnRGV0YWNoIHlvdXIgU2hhZG93IChGKSwgc2xpcCB0aHJvdWdoIHRoZSBpcm9uIGdhdGUsIGFuZCBzdGVwIG9uIHRoZSBydW5lIHN3aXRjaCcsXG4gICAgdHV0b3JpYWxIaW50czogW1xuICAgICAgJ01vdmUgd2l0aCBXQVNEIG9yIEFycm93IEtleXMuIFByZXNzIFNwYWNlIHRvIEp1bXAgb3ZlciB0aGUgc3RvbmUgdGVycmFjZS4nLFxuICAgICAgJ0NvbGxlY3QgdGhlIGdsb3dpbmcgUnVuZXN0b25lIHRvIHBlcm1hbmVudGx5IGV4cGFuZCB5b3VyIFNoYWRvdyBUZXRoZXIhJyxcbiAgICAgICdQcmVzcyBGIChvciBUYWIpIHRvIGRldGFjaCB5b3VyIFNoYWRvdy4gU2hhZG93cyBjYW4gcGFzcyBzdHJhaWdodCB0aHJvdWdoIElyb24gU2hhZG93LUdhdGVzIScsXG4gICAgXSxcbiAgICBwbGF0Zm9ybXM6IFtcbiAgICAgIC8vIFN0YXJ0aW5nIGdsYWRlXG4gICAgICB7IGlkOiAndHV0X3N0YXJ0JywgeDogMCwgeTogLTEsIHo6IDEwLCB3OiAxNiwgaDogMiwgZDogMTQsIGtpbmQ6ICdncm91bmQnIH0sXG4gICAgICAvLyBKdW1wYWJsZSBtb3NzeSBzdGVwXG4gICAgICB7IGlkOiAndHV0X3N0ZXAnLCB4OiAwLCB5OiAtMC40LCB6OiAtMSwgdzogMTIsIGg6IDIuMiwgZDogOCwga2luZDogJ2dyb3VuZCcgfSxcbiAgICAgIC8vIENvdXJ0eWFyZCBiZWZvcmUgZ2F0ZVxuICAgICAgeyBpZDogJ3R1dF9taWQnLCB4OiAwLCB5OiAtMSwgejogLTExLCB3OiAxOCwgaDogMiwgZDogMTIsIGtpbmQ6ICdncm91bmQnIH0sXG4gICAgICAvLyBTaWRlIGNoYW1iZXIgYmVoaW5kIElyb24gU2hhZG93LUdhdGUgKFNoYWRvdyBzbGlwcyB0aHJvdWdoISlcbiAgICAgIHsgaWQ6ICd0dXRfc2lkZScsIHg6IDExLCB5OiAtMSwgejogLTExLCB3OiA4LCBoOiAyLCBkOiAxMCwga2luZDogJ2dyb3VuZCcgfSxcbiAgICAgIC8vIElyb24gU2hhZG93LUdhdGUgYmxvY2tpbmcgV2FuZGVyZXIgb24gZWFzdCBzaWRlIChTaGFkb3cgcGFzc2VzIHRocm91Z2ghKVxuICAgICAgeyBpZDogJ3R1dF9zZ2F0ZScsIHg6IDcuMiwgeTogMS41LCB6OiAtMTEsIHc6IDAuNSwgaDogMy4yLCBkOiA4LCBraW5kOiAnc2hhZG93R2F0ZScgfSxcbiAgICAgIC8vIFNpZGUgd2FsbHMgZnJhbWluZyBzaGFkb3cgY2hhbWJlclxuICAgICAgeyBpZDogJ3R1dF93MScsIHg6IDExLCB5OiAxLjUsIHo6IC0xNiwgdzogOCwgaDogMy4yLCBkOiAwLjcsIGtpbmQ6ICd3YWxsJyB9LFxuICAgICAgeyBpZDogJ3R1dF93MicsIHg6IDExLCB5OiAxLjUsIHo6IC02LCB3OiA4LCBoOiAzLjIsIGQ6IDAuNywga2luZDogJ3dhbGwnIH0sXG4gICAgICB7IGlkOiAndHV0X3czJywgeDogMTUsIHk6IDEuNSwgejogLTExLCB3OiAwLjcsIGg6IDMuMiwgZDogMTAsIGtpbmQ6ICd3YWxsJyB9LFxuICAgICAgLy8gTWFpbiBzZWFsZWQgZ2F0ZSAob3BlbnMgd2hlbiBzd2l0Y2ggdHV0X3N3MSBpcyBhY3RpdmF0ZWQpXG4gICAgICB7IGlkOiAndHV0X21haW5fZ2F0ZScsIHg6IDAsIHk6IDEuOCwgejogLTE3LjIsIHc6IDcsIGg6IDMuNiwgZDogMC44LCBraW5kOiAnbG9ja2VkRG9vcicsIHN3aXRjaElkczogWyd0dXRfc3cxJ10gfSxcbiAgICAgIC8vIEJyaWRnZSAmIHBvcnRhbCB0ZXJyYWNlXG4gICAgICB7IGlkOiAndHV0X2JyaWRnZScsIHg6IDAsIHk6IC0xLCB6OiAtMjIsIHc6IDYsIGg6IDIsIGQ6IDEwLCBraW5kOiAnYnJpZGdlJyB9LFxuICAgICAgeyBpZDogJ3R1dF9lbmQnLCB4OiAwLCB5OiAtMSwgejogLTI5LCB3OiAxNCwgaDogMiwgZDogMTAsIGtpbmQ6ICdncm91bmQnIH0sXG4gICAgXSxcbiAgICBzd2l0Y2hlczogW1xuICAgICAgeyBpZDogJ3R1dF9zdzEnLCB4OiAxMS41LCB5OiAwLCB6OiAtMTEsIGtpbmQ6ICdwbGF0ZScsIGxhYmVsOiAnR2F0ZSBTd2l0Y2gnIH0sXG4gICAgXSxcbiAgICBjb2xsZWN0aWJsZXM6IFtcbiAgICAgIHsgaWQ6ICd0dXRfYzEnLCB4OiAwLCB5OiAxLjUsIHo6IDUsIGtpbmQ6ICdjb2luJyB9LFxuICAgICAgeyBpZDogJ3R1dF9jMicsIHg6IDAsIHk6IDEuOSwgejogLTEsIGtpbmQ6ICdjb2luJyB9LFxuICAgICAgeyBpZDogJ3R1dF9jMycsIHg6IC0zLjUsIHk6IDEuMSwgejogLTExLCBraW5kOiAnY29pbicgfSxcbiAgICAgIHsgaWQ6ICd0dXRfcnVuZTEnLCB4OiAtNS41LCB5OiAwLCB6OiAtMTEsIGtpbmQ6ICdydW5lc3RvbmUnIH0sXG4gICAgICB7IGlkOiAndHV0X2M0JywgeDogMCwgeTogMS4xLCB6OiAtMjIsIGtpbmQ6ICdjb2luJyB9LFxuICAgIF0sXG4gICAgY2hlY2twb2ludHM6IFtcbiAgICAgIHsgaWQ6ICd0dXRfY3AxJywgeDogLTUsIHk6IDAsIHo6IC03IH0sXG4gICAgXSxcbiAgICBlbmVtaWVzOiBbXSxcbiAgICBwcm9wczogW1xuICAgICAgeyBraW5kOiAndHJlZScsIHg6IC03LCB5OiAwLCB6OiAxMywgc2NhbGU6IDEuMSB9LFxuICAgICAgeyBraW5kOiAndHJlZScsIHg6IDcsIHk6IDAsIHo6IDEyLCBzY2FsZTogMS4wIH0sXG4gICAgICB7IGtpbmQ6ICd0cmVlJywgeDogLTgsIHk6IDAsIHo6IC0xNCwgc2NhbGU6IDEuMiB9LFxuICAgICAgeyBraW5kOiAndHJlZScsIHg6IC02LCB5OiAwLCB6OiAtMzEsIHNjYWxlOiAxLjE1IH0sXG4gICAgICB7IGtpbmQ6ICd0cmVlJywgeDogNiwgeTogMCwgejogLTMxLCBzY2FsZTogMS4wNSB9LFxuICAgICAgeyBraW5kOiAndG9yY2gnLCB4OiAtNC4yLCB5OiAwLCB6OiAtMTcgfSxcbiAgICAgIHsga2luZDogJ3RvcmNoJywgeDogNC4yLCB5OiAwLCB6OiAtMTcgfSxcbiAgICBdLFxuICB9LFxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgLy8gMS4gV09STEQgMSBcdTIwMTQgRk9SR09UVEVOIEZPUkVTVFxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIHtcbiAgICBpbmRleDogMSxcbiAgICBpZDogJ2ZvcmdvdHRlbl9mb3Jlc3QnLFxuICAgIG5hbWU6ICdGb3Jnb3R0ZW4gRm9yZXN0JyxcbiAgICBzdWJ0aXRsZTogJ1dvcmxkIEknLFxuICAgIHRoZW1lOiAnZm9yZXN0JyxcbiAgICBkZXNjcmlwdGlvbjogJ0FuY2llbnQgZ2xvd2luZyBncm92ZXMsIG1vc3N5IHJ1aW5zLCBwYXRyb2xsaW5nIGZvcmVzdCBzcGVjdGVycywgYW5kIGR1YWwgc2hhZG93IHN3aXRjaGVzLicsXG4gICAgc3Bhd246IHsgeDogMCwgeTogMC4xLCB6OiAxOCB9LFxuICAgIHBvcnRhbDogeyB4OiAwLCB5OiAwLCB6OiAtNDIgfSxcbiAgICBwb3J0YWxSZXF1aXJlc0tleTogdHJ1ZSxcbiAgICBza3lUb3A6IDB4MTAyNDJjLFxuICAgIHNreUJvdHRvbTogMHgyZDVlNTIsXG4gICAgZm9nQ29sb3I6IDB4MWU0MDNhLFxuICAgIGZvZ05lYXI6IDI0LFxuICAgIGZvZ0ZhcjogOTgsXG4gICAgaGVtaVNreTogMHg4ZWYyYzgsXG4gICAgaGVtaUdyb3VuZDogMHgxZjM2MjQsXG4gICAgaGVtaUludGVuc2l0eTogMS41LFxuICAgIGRpckNvbG9yOiAweGZmZTRhOCxcbiAgICBkaXJJbnRlbnNpdHk6IDIuNSxcbiAgICBncm91bmRUZXh0dXJlOiAnZm9yZXN0JyxcbiAgICBvYmplY3RpdmU6ICdBY3RpdmF0ZSBib3RoIGZvcmVzdCBydWluIHN3aXRjaGVzLCBjbGFpbSB0aGUgR29sZGVuIEtleSwgYW5kIHVubG9jayB0aGUgcG9ydGFsJyxcbiAgICBwbGF0Zm9ybXM6IFtcbiAgICAgIHsgaWQ6ICdmX3N0YXJ0JywgeDogMCwgeTogLTEsIHo6IDE2LCB3OiAxNiwgaDogMiwgZDogMTQsIGtpbmQ6ICdncm91bmQnIH0sXG4gICAgICB7IGlkOiAnZl9wYXRoMScsIHg6IDAsIHk6IC0xLCB6OiAzLCB3OiAxMiwgaDogMiwgZDogMTQsIGtpbmQ6ICdncm91bmQnIH0sXG4gICAgICAvLyBXZXN0IHJ1aW4gYWxjb3ZlIChiZWhpbmQgU2hhZG93IEdhdGUpXG4gICAgICB7IGlkOiAnZl93ZXN0JywgeDogLTEyLCB5OiAtMSwgejogMSwgdzogMTAsIGg6IDIsIGQ6IDEwLCBraW5kOiAnZ3JvdW5kJyB9LFxuICAgICAgeyBpZDogJ2Zfc2dhdGVfdycsIHg6IC02LjUsIHk6IDEuNiwgejogMSwgdzogMC41LCBoOiAzLjIsIGQ6IDgsIGtpbmQ6ICdzaGFkb3dHYXRlJyB9LFxuICAgICAgLy8gRWFzdCByYWlzZWQgcnVpbiB3aXRoIFJ1bmVzdG9uZVxuICAgICAgeyBpZDogJ2ZfZWFzdF9zdGVwJywgeDogOCwgeTogLTAuMywgejogMywgdzogNCwgaDogMi4yLCBkOiA0LCBraW5kOiAnZ3JvdW5kJyB9LFxuICAgICAgeyBpZDogJ2ZfZWFzdF90b3AnLCB4OiAxMywgeTogMC4zLCB6OiAxLCB3OiA3LCBoOiAyLjQsIGQ6IDgsIGtpbmQ6ICdncm91bmQnIH0sXG4gICAgICAvLyBDZW50cmFsIHNhbmN0dWFyeVxuICAgICAgeyBpZDogJ2ZfbWlkJywgeDogMCwgeTogLTEsIHo6IC0xNCwgdzogMjAsIGg6IDIsIGQ6IDIwLCBraW5kOiAnZ3JvdW5kJyB9LFxuICAgICAgLy8gUnVpbiBnYXRlIHJlcXVpcmluZyBib3RoIHN3aXRjaGVzXG4gICAgICB7IGlkOiAnZl9nYXRlJywgeDogMCwgeTogMi4wLCB6OiAtMjQuNSwgdzogOCwgaDogNC4wLCBkOiAwLjksIGtpbmQ6ICdsb2NrZWREb29yJywgc3dpdGNoSWRzOiBbJ2Zfc3cxJywgJ2Zfc3cyJ10gfSxcbiAgICAgIC8vIEZpbmFsIGdyb3ZlIGJyaWRnZSAmIHBvcnRhbCBwbGF0Zm9ybVxuICAgICAgeyBpZDogJ2ZfYnJpZGdlJywgeDogMCwgeTogLTEsIHo6IC0zMSwgdzogOCwgaDogMiwgZDogMTQsIGtpbmQ6ICdicmlkZ2UnIH0sXG4gICAgICB7IGlkOiAnZl9lbmQnLCB4OiAwLCB5OiAtMSwgejogLTQyLCB3OiAxNiwgaDogMiwgZDogMTIsIGtpbmQ6ICdncm91bmQnIH0sXG4gICAgXSxcbiAgICBzd2l0Y2hlczogW1xuICAgICAgeyBpZDogJ2Zfc3cxJywgeDogLTEyLjUsIHk6IDAsIHo6IDEsIGtpbmQ6ICdwbGF0ZScsIGxhYmVsOiAnTW9zcyBTd2l0Y2gnIH0sXG4gICAgICB7IGlkOiAnZl9zdzInLCB4OiA2LjUsIHk6IDAsIHo6IC0xNCwga2luZDogJ2NyeXN0YWwnLCBsYWJlbDogJ1N1biBDcnlzdGFsJyB9LFxuICAgIF0sXG4gICAgY29sbGVjdGlibGVzOiBbXG4gICAgICB7IGlkOiAnZl9jMScsIHg6IDAsIHk6IDEuMSwgejogOSwga2luZDogJ2NvaW4nIH0sXG4gICAgICB7IGlkOiAnZl9jMicsIHg6IC0xMSwgeTogMS4xLCB6OiAtMSwga2luZDogJ2NvaW4nIH0sXG4gICAgICB7IGlkOiAnZl9ydW5lJywgeDogMTMuNSwgeTogMS41LCB6OiAxLCBraW5kOiAncnVuZXN0b25lJyB9LFxuICAgICAgeyBpZDogJ2Zfa2V5JywgeDogLTYuNSwgeTogMS4yLCB6OiAtMTgsIGtpbmQ6ICdrZXknIH0sXG4gICAgICB7IGlkOiAnZl90cmVzJywgeDogOCwgeTogMS4wLCB6OiAtMjEsIGtpbmQ6ICd0cmVhc3VyZScgfSxcbiAgICAgIHsgaWQ6ICdmX2MzJywgeDogMCwgeTogMS4xLCB6OiAtMzEsIGtpbmQ6ICdjb2luJyB9LFxuICAgIF0sXG4gICAgY2hlY2twb2ludHM6IFtcbiAgICAgIHsgaWQ6ICdmX2NwMScsIHg6IDAsIHk6IDAsIHo6IC03IH0sXG4gICAgXSxcbiAgICBlbmVtaWVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZl9zcGVjMScsXG4gICAgICAgIHg6IC0zLFxuICAgICAgICB5OiAwLFxuICAgICAgICB6OiAtMTQsXG4gICAgICAgIHBhdHJvbDogW3sgeDogLTYsIHk6IDAsIHo6IC0xNCB9LCB7IHg6IDQsIHk6IDAsIHo6IC0xNCB9XSxcbiAgICAgICAgc3BlZWQ6IDMuNCxcbiAgICAgICAgaHA6IDQwLFxuICAgICAgICBraW5kOiAnc3BlY3RlcicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2Zfc3BlYzInLFxuICAgICAgICB4OiAyLFxuICAgICAgICB5OiAwLFxuICAgICAgICB6OiAtMzMsXG4gICAgICAgIHBhdHJvbDogW3sgeDogLTMsIHk6IDAsIHo6IC0zMyB9LCB7IHg6IDMsIHk6IDAsIHo6IC0zMyB9XSxcbiAgICAgICAgc3BlZWQ6IDMuOCxcbiAgICAgICAgaHA6IDQ1LFxuICAgICAgICBraW5kOiAnc3BlY3RlcicsXG4gICAgICB9LFxuICAgIF0sXG4gICAgcHJvcHM6IFtcbiAgICAgIHsga2luZDogJ3RyZWUnLCB4OiAtNy41LCB5OiAwLCB6OiAxNywgc2NhbGU6IDEuMiB9LFxuICAgICAgeyBraW5kOiAndHJlZScsIHg6IDcuNSwgeTogMCwgejogMTUsIHNjYWxlOiAxLjEgfSxcbiAgICAgIHsga2luZDogJ3RyZWUnLCB4OiAtOC41LCB5OiAwLCB6OiAtMTAsIHNjYWxlOiAxLjI1IH0sXG4gICAgICB7IGtpbmQ6ICd0cmVlJywgeDogOC41LCB5OiAwLCB6OiAtMTAsIHNjYWxlOiAxLjE1IH0sXG4gICAgICB7IGtpbmQ6ICd0cmVlJywgeDogLTcsIHk6IDAsIHo6IC00NSwgc2NhbGU6IDEuMiB9LFxuICAgICAgeyBraW5kOiAndHJlZScsIHg6IDcsIHk6IDAsIHo6IC00NSwgc2NhbGU6IDEuMSB9LFxuICAgICAgeyBraW5kOiAndG9yY2gnLCB4OiAtNC44LCB5OiAwLCB6OiAtMjQgfSxcbiAgICAgIHsga2luZDogJ3RvcmNoJywgeDogNC44LCB5OiAwLCB6OiAtMjQgfSxcbiAgICBdLFxuICB9LFxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgLy8gMi4gV09STEQgMiBcdTIwMTQgREFSSyBDQVNUTEUgKEJvc3M6IE9ic2lkaWFuIFdhcmRlbilcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICB7XG4gICAgaW5kZXg6IDIsXG4gICAgaWQ6ICdkYXJrX2Nhc3RsZScsXG4gICAgbmFtZTogJ0RhcmsgQ2FzdGxlJyxcbiAgICBzdWJ0aXRsZTogJ1dvcmxkIElJJyxcbiAgICB0aGVtZTogJ2Nhc3RsZScsXG4gICAgZGVzY3JpcHRpb246ICdUb3JjaGxpdCBiYXR0bGVtZW50cywgaXJvbiBwb3J0Y3VsbGlzZXMsIGFuZCB0aGUgT2JzaWRpYW4gV2FyZGVuIGd1YXJkaW5nIHRoZSBpbm5lciBzYW5jdHVtLicsXG4gICAgc3Bhd246IHsgeDogMCwgeTogMC4xLCB6OiAyMCB9LFxuICAgIHBvcnRhbDogeyB4OiAwLCB5OiAwLCB6OiAtNDYuNSB9LFxuICAgIHBvcnRhbFJlcXVpcmVzQm9zczogdHJ1ZSxcbiAgICBza3lUb3A6IDB4MTExMjI2LFxuICAgIHNreUJvdHRvbTogMHgyZjI1NDcsXG4gICAgZm9nQ29sb3I6IDB4MjAxYTMzLFxuICAgIGZvZ05lYXI6IDI0LFxuICAgIGZvZ0ZhcjogOTgsXG4gICAgaGVtaVNreTogMHg5OWE2ZTgsXG4gICAgaGVtaUdyb3VuZDogMHgzMDIyMzUsXG4gICAgaGVtaUludGVuc2l0eTogMS40OCxcbiAgICBkaXJDb2xvcjogMHhmZmM2ODgsXG4gICAgZGlySW50ZW5zaXR5OiAyLjM1LFxuICAgIGdyb3VuZFRleHR1cmU6ICdjYXN0bGUnLFxuICAgIG9iamVjdGl2ZTogJ0JyZWFjaCB0aGUgcG9ydGN1bGxpcyB3aXRoIHlvdXIgU2hhZG93IGFuZCBzaGF0dGVyIHRoZSBPYnNpZGlhbiBXYXJkZW5cXCdzIGJhcnJpZXInLFxuICAgIHBsYXRmb3JtczogW1xuICAgICAgeyBpZDogJ2Nfc3RhcnQnLCB4OiAwLCB5OiAtMSwgejogMTgsIHc6IDE0LCBoOiAyLCBkOiAxNCwga2luZDogJ2dyb3VuZCcgfSxcbiAgICAgIHsgaWQ6ICdjX2hhbGwnLCB4OiAwLCB5OiAtMSwgejogMywgdzogMTYsIGg6IDIsIGQ6IDE2LCBraW5kOiAnZ3JvdW5kJyB9LFxuICAgICAgLy8gRWFzdCBndWFyZHJvb20gYmVoaW5kIGlyb24gcG9ydGN1bGxpc1xuICAgICAgeyBpZDogJ2NfZ3VhcmQnLCB4OiAxMiwgeTogLTEsIHo6IDMsIHc6IDgsIGg6IDIsIGQ6IDEwLCBraW5kOiAnZ3JvdW5kJyB9LFxuICAgICAgeyBpZDogJ2Nfc2dhdGUnLCB4OiA3LjYsIHk6IDEuOCwgejogMywgdzogMC41LCBoOiAzLjYsIGQ6IDgsIGtpbmQ6ICdzaGFkb3dHYXRlJyB9LFxuICAgICAgLy8gTWFpbiBjYXN0bGUgZ2F0ZVxuICAgICAgeyBpZDogJ2NfZG9vcicsIHg6IDAsIHk6IDIuMCwgejogLTUuNSwgdzogOCwgaDogNC4wLCBkOiAwLjksIGtpbmQ6ICdsb2NrZWREb29yJywgc3dpdGNoSWRzOiBbJ2Nfc3cxJ10gfSxcbiAgICAgIC8vIEJyaWRnZSB0byBCb3NzIEFyZW5hXG4gICAgICB7IGlkOiAnY19icmlkZ2UnLCB4OiAwLCB5OiAtMSwgejogLTEyLCB3OiA4LCBoOiAyLCBkOiAxMiwga2luZDogJ2JyaWRnZScgfSxcbiAgICAgIC8vIEdyYW5kIEJvc3MgQ291cnR5YXJkICh4OiAtMTMuLjEzLCB6OiAtNDMuLi0xNylcbiAgICAgIHsgaWQ6ICdjX2FyZW5hJywgeDogMCwgeTogLTEsIHo6IC0zMCwgdzogMjYsIGg6IDIsIGQ6IDI2LCBraW5kOiAnZ3JvdW5kJyB9LFxuICAgICAgLy8gV2VzdCBTaGFkb3ctR2F0ZSBTaWdpbCBBbGNvdmVcbiAgICAgIHsgaWQ6ICdjX2FsY292ZV93JywgeDogLTE2LjUsIHk6IC0xLCB6OiAtMzAsIHc6IDcsIGg6IDIsIGQ6IDksIGtpbmQ6ICdncm91bmQnIH0sXG4gICAgICB7IGlkOiAnY19ib3NzX3NnX3cnLCB4OiAtMTIuOSwgeTogMS44LCB6OiAtMzAsIHc6IDAuNSwgaDogMy42LCBkOiA3LjYsIGtpbmQ6ICdzaGFkb3dHYXRlJyB9LFxuICAgICAgeyBpZDogJ2Nfd2FsbF9sbicsIHg6IC0xMywgeTogMS41LCB6OiAtMzguNSwgdzogMS4yLCBoOiAzLjAsIGQ6IDksIGtpbmQ6ICd3YWxsJyB9LFxuICAgICAgeyBpZDogJ2Nfd2FsbF9scycsIHg6IC0xMywgeTogMS41LCB6OiAtMjEuNSwgdzogMS4yLCBoOiAzLjAsIGQ6IDksIGtpbmQ6ICd3YWxsJyB9LFxuICAgICAgeyBpZDogJ2NfYWxjb3ZlX3dfYmFjaycsIHg6IC0yMCwgeTogMS41LCB6OiAtMzAsIHc6IDAuOSwgaDogMy4wLCBkOiA5LjYsIGtpbmQ6ICd3YWxsJyB9LFxuICAgICAgeyBpZDogJ2NfYWxjb3ZlX3dfbicsIHg6IC0xNi41LCB5OiAxLjUsIHo6IC0zNC41LCB3OiA3LjQsIGg6IDMuMCwgZDogMC44LCBraW5kOiAnd2FsbCcgfSxcbiAgICAgIHsgaWQ6ICdjX2FsY292ZV93X3MnLCB4OiAtMTYuNSwgeTogMS41LCB6OiAtMjUuNSwgdzogNy40LCBoOiAzLjAsIGQ6IDAuOCwga2luZDogJ3dhbGwnIH0sXG4gICAgICAvLyBFYXN0IFNoYWRvdy1HYXRlIFNpZ2lsIEFsY292ZVxuICAgICAgeyBpZDogJ2NfYWxjb3ZlX2UnLCB4OiAxNi41LCB5OiAtMSwgejogLTMwLCB3OiA3LCBoOiAyLCBkOiA5LCBraW5kOiAnZ3JvdW5kJyB9LFxuICAgICAgeyBpZDogJ2NfYm9zc19zZ19lJywgeDogMTIuOSwgeTogMS44LCB6OiAtMzAsIHc6IDAuNSwgaDogMy42LCBkOiA3LjYsIGtpbmQ6ICdzaGFkb3dHYXRlJyB9LFxuICAgICAgeyBpZDogJ2Nfd2FsbF9ybicsIHg6IDEzLCB5OiAxLjUsIHo6IC0zOC41LCB3OiAxLjIsIGg6IDMuMCwgZDogOSwga2luZDogJ3dhbGwnIH0sXG4gICAgICB7IGlkOiAnY193YWxsX3JzJywgeDogMTMsIHk6IDEuNSwgejogLTIxLjUsIHc6IDEuMiwgaDogMy4wLCBkOiA5LCBraW5kOiAnd2FsbCcgfSxcbiAgICAgIHsgaWQ6ICdjX2FsY292ZV9lX2JhY2snLCB4OiAyMCwgeTogMS41LCB6OiAtMzAsIHc6IDAuOSwgaDogMy4wLCBkOiA5LjYsIGtpbmQ6ICd3YWxsJyB9LFxuICAgICAgeyBpZDogJ2NfYWxjb3ZlX2VfbicsIHg6IDE2LjUsIHk6IDEuNSwgejogLTM0LjUsIHc6IDcuNCwgaDogMy4wLCBkOiAwLjgsIGtpbmQ6ICd3YWxsJyB9LFxuICAgICAgeyBpZDogJ2NfYWxjb3ZlX2VfcycsIHg6IDE2LjUsIHk6IDEuNSwgejogLTI1LjUsIHc6IDcuNCwgaDogMy4wLCBkOiAwLjgsIGtpbmQ6ICd3YWxsJyB9LFxuICAgICAgLy8gUG9ydGFsIHRlcnJhY2UgYmVoaW5kIGFyZW5hXG4gICAgICB7IGlkOiAnY19lbmQnLCB4OiAwLCB5OiAtMSwgejogLTQ3LCB3OiAxMiwgaDogMiwgZDogOSwga2luZDogJ2dyb3VuZCcgfSxcbiAgICBdLFxuICAgIHN3aXRjaGVzOiBbXG4gICAgICB7IGlkOiAnY19zdzEnLCB4OiAxMi41LCB5OiAwLCB6OiAzLCBraW5kOiAncGxhdGUnLCBsYWJlbDogJ1BvcnRjdWxsaXMgTGV2ZXInIH0sXG4gICAgICAvLyBCb3NzIEFyZW5hIFNoYWRvdy1SZWFjdGl2ZSBTaWdpbCBQZWRlc3RhbHNcbiAgICAgIHsgaWQ6ICdjX3NpZ2lsX3cnLCB4OiAtMTYuMiwgeTogMCwgejogLTMwLCBraW5kOiAnYm9zc1NpZ2lsJywgc2hhZG93T25seTogdHJ1ZSwgbGFiZWw6ICdXZXN0IFNoYWRvdyBTaWdpbCcgfSxcbiAgICAgIHsgaWQ6ICdjX3NpZ2lsX2UnLCB4OiAxNi4yLCB5OiAwLCB6OiAtMzAsIGtpbmQ6ICdib3NzU2lnaWwnLCBzaGFkb3dPbmx5OiB0cnVlLCBsYWJlbDogJ0Vhc3QgU2hhZG93IFNpZ2lsJyB9LFxuICAgICAgeyBpZDogJ2Nfc2lnaWxfbicsIHg6IDAsIHk6IDAsIHo6IC00MC41LCBraW5kOiAnYm9zc1NpZ2lsJywgbGFiZWw6ICdOb3J0aCBTYW5jdHVtIFNpZ2lsJyB9LFxuICAgIF0sXG4gICAgY29sbGVjdGlibGVzOiBbXG4gICAgICB7IGlkOiAnY19jMScsIHg6IDAsIHk6IDEuMSwgejogMTAsIGtpbmQ6ICdjb2luJyB9LFxuICAgICAgeyBpZDogJ2NfcnVuZScsIHg6IC02LCB5OiAwLCB6OiAzLCBraW5kOiAncnVuZXN0b25lJyB9LFxuICAgICAgeyBpZDogJ2NfYzInLCB4OiAxMiwgeTogMS4xLCB6OiAwLCBraW5kOiAnY29pbicgfSxcbiAgICAgIHsgaWQ6ICdjX3RyZXMnLCB4OiAtMTAsIHk6IDEuMCwgejogLTIyLCBraW5kOiAndHJlYXN1cmUnIH0sXG4gICAgICB7IGlkOiAnY19jMycsIHg6IDEwLCB5OiAxLjEsIHo6IC0yMiwga2luZDogJ2NvaW4nIH0sXG4gICAgXSxcbiAgICBjaGVja3BvaW50czogW1xuICAgICAgeyBpZDogJ2NfY3AxJywgeDogLTMsIHk6IDAsIHo6IC0xMiB9LFxuICAgIF0sXG4gICAgZW5lbWllczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2Nfc3BlYzEnLFxuICAgICAgICB4OiAwLFxuICAgICAgICB5OiAwLFxuICAgICAgICB6OiAzLFxuICAgICAgICBwYXRyb2w6IFt7IHg6IC01LCB5OiAwLCB6OiA1IH0sIHsgeDogNCwgeTogMCwgejogMSB9XSxcbiAgICAgICAgc3BlZWQ6IDMuOCxcbiAgICAgICAgaHA6IDUwLFxuICAgICAgICBraW5kOiAnc3BlY3RlcicsXG4gICAgICB9LFxuICAgIF0sXG4gICAgYm9zczoge1xuICAgICAgaWQ6ICdvYnNpZGlhbl93YXJkZW4nLFxuICAgICAgbmFtZTogJ09ic2lkaWFuIFdhcmRlbicsXG4gICAgICB4OiAwLFxuICAgICAgeTogMCxcbiAgICAgIHo6IC0zMSxcbiAgICAgIGhwOiAxODAsXG4gICAgICBhcmVuYVJhZGl1czogMTIuMixcbiAgICAgIGNvbG9yOiAweGE4NTVmZixcbiAgICAgIG1vZGVsS2V5OiAnYm9zc19vYnNpZGlhbl93YXJkZW4nLFxuICAgICAgaGFzU2hpZWxkTWVjaGFuaWM6IHRydWUsXG4gICAgICBzaWdpbHNQZXJQaGFzZTogWzIsIDNdLFxuICAgICAgc3VtbW9uc01pbmlvbnM6IHRydWUsXG4gICAgfSxcbiAgICBwcm9wczogW1xuICAgICAgeyBraW5kOiAndG9yY2gnLCB4OiAtNS41LCB5OiAwLCB6OiAxMiB9LFxuICAgICAgeyBraW5kOiAndG9yY2gnLCB4OiA1LjUsIHk6IDAsIHo6IDEyIH0sXG4gICAgICB7IGtpbmQ6ICd0b3JjaCcsIHg6IC01LCB5OiAwLCB6OiAtNSB9LFxuICAgICAgeyBraW5kOiAndG9yY2gnLCB4OiA1LCB5OiAwLCB6OiAtNSB9LFxuICAgICAgeyBraW5kOiAndG9yY2gnLCB4OiAtMTAsIHk6IDAsIHo6IC0yMCB9LFxuICAgICAgeyBraW5kOiAndG9yY2gnLCB4OiAxMCwgeTogMCwgejogLTIwIH0sXG4gICAgICB7IGtpbmQ6ICd0b3JjaCcsIHg6IC0xMCwgeTogMCwgejogLTQwIH0sXG4gICAgICB7IGtpbmQ6ICd0b3JjaCcsIHg6IDEwLCB5OiAwLCB6OiAtNDAgfSxcbiAgICAgIHsga2luZDogJ3BpbGxhcicsIHg6IC04LCB5OiAwLCB6OiAtMjQgfSxcbiAgICAgIHsga2luZDogJ3BpbGxhcicsIHg6IDgsIHk6IDAsIHo6IC0yNCB9LFxuICAgICAgeyBraW5kOiAncGlsbGFyJywgeDogLTgsIHk6IDAsIHo6IC0zNiB9LFxuICAgICAgeyBraW5kOiAncGlsbGFyJywgeDogOCwgeTogMCwgejogLTM2IH0sXG4gICAgXSxcbiAgfSxcblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIC8vIDMuIFdPUkxEIDMgXHUyMDE0IFVOREVSR1JPVU5EIENJVFlcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICB7XG4gICAgaW5kZXg6IDMsXG4gICAgaWQ6ICd1bmRlcmdyb3VuZF9jaXR5JyxcbiAgICBuYW1lOiAnVW5kZXJncm91bmQgQ2l0eScsXG4gICAgc3VidGl0bGU6ICdXb3JsZCBJSUknLFxuICAgIHRoZW1lOiAndW5kZXJncm91bmQnLFxuICAgIGRlc2NyaXB0aW9uOiAnQmlvbHVtaW5lc2NlbnQgY3J5c3RhbCBhcXVlZHVjdHMsIHRyaXBsZSByZXNvbmFuY2UtY3J5c3RhbCBwdXp6bGVzLCBhbmQgbHVya2luZyBzaGFkb3cgc3RhbGtlcnMuJyxcbiAgICBzcGF3bjogeyB4OiAwLCB5OiAwLjEsIHo6IDE4IH0sXG4gICAgcG9ydGFsOiB7IHg6IDAsIHk6IDAsIHo6IC00MiB9LFxuICAgIHNreVRvcDogMHgwYTFjMmUsXG4gICAgc2t5Qm90dG9tOiAweDE2NDQ1ZSxcbiAgICBmb2dDb2xvcjogMHgwZjJkNDIsXG4gICAgZm9nTmVhcjogMjIsXG4gICAgZm9nRmFyOiA5NCxcbiAgICBoZW1pU2t5OiAweDZjZThmZixcbiAgICBoZW1pR3JvdW5kOiAweDFhMWUzYyxcbiAgICBoZW1pSW50ZW5zaXR5OiAxLjUsXG4gICAgZGlyQ29sb3I6IDB4OTlmMGZmLFxuICAgIGRpckludGVuc2l0eTogMi4yLFxuICAgIGdyb3VuZFRleHR1cmU6ICdzaGFkb3cnLFxuICAgIG9iamVjdGl2ZTogJ0FjdGl2YXRlIGFsbCAzIFJlc29uYW5jZSBDcnlzdGFscyBhY3Jvc3MgdGhlIHN1YnRlcnJhbmVhbiBhcXVlZHVjdHMnLFxuICAgIHBsYXRmb3JtczogW1xuICAgICAgeyBpZDogJ3Vfc3RhcnQnLCB4OiAwLCB5OiAtMSwgejogMTYsIHc6IDE0LCBoOiAyLCBkOiAxMiwga2luZDogJ2dyb3VuZCcgfSxcbiAgICAgIHsgaWQ6ICd1X3BsYXphJywgeDogMCwgeTogLTEsIHo6IDAsIHc6IDIwLCBoOiAyLCBkOiAyMCwga2luZDogJ2dyb3VuZCcgfSxcbiAgICAgIC8vIFdlc3QgY3J5c3RhbCBpc2xhbmQgKHJlYWNoYWJsZSBieSBzaGFkb3cgb3IganVtcClcbiAgICAgIHsgaWQ6ICd1X3dlc3QnLCB4OiAtMTUsIHk6IC0wLjYsIHo6IDAsIHc6IDgsIGg6IDIuMiwgZDogMTAsIGtpbmQ6ICdncm91bmQnIH0sXG4gICAgICB7IGlkOiAndV9icmlkZ2VfdycsIHg6IC0xMC41LCB5OiAtMC44LCB6OiAwLCB3OiAzLCBoOiAxLjgsIGQ6IDMuNSwga2luZDogJ2JyaWRnZScgfSxcbiAgICAgIC8vIEVhc3QgY3J5c3RhbCB2YXVsdCBiZWhpbmQgU2hhZG93LUdhdGVcbiAgICAgIHsgaWQ6ICd1X2Vhc3QnLCB4OiAxNC41LCB5OiAtMSwgejogMCwgdzogOSwgaDogMiwgZDogMTAsIGtpbmQ6ICdncm91bmQnIH0sXG4gICAgICB7IGlkOiAndV9zZ2F0ZV9lJywgeDogOS44LCB5OiAxLjgsIHo6IDAsIHc6IDAuNSwgaDogMy42LCBkOiA4LCBraW5kOiAnc2hhZG93R2F0ZScgfSxcbiAgICAgIC8vIE5vcnRoZXJuIGFxdWVkdWN0XG4gICAgICB7IGlkOiAndV9ub3J0aCcsIHg6IDAsIHk6IC0xLCB6OiAtMTksIHc6IDE2LCBoOiAyLCBkOiAxNiwga2luZDogJ2dyb3VuZCcgfSxcbiAgICAgIC8vIFNlYWxlZCBlbmVyZ3kgZ2F0ZSByZXF1aXJpbmcgYWxsIDMgY3J5c3RhbHNcbiAgICAgIHsgaWQ6ICd1X2dhdGUnLCB4OiAwLCB5OiAyLjAsIHo6IC0yNy41LCB3OiA4LCBoOiA0LjAsIGQ6IDAuOSwga2luZDogJ2xvY2tlZERvb3InLCBzd2l0Y2hJZHM6IFsndV9jcnkxJywgJ3VfY3J5MicsICd1X2NyeTMnXSB9LFxuICAgICAgeyBpZDogJ3VfYnJpZGdlX24nLCB4OiAwLCB5OiAtMSwgejogLTMzLCB3OiA3LCBoOiAyLCBkOiAxMCwga2luZDogJ2JyaWRnZScgfSxcbiAgICAgIHsgaWQ6ICd1X2VuZCcsIHg6IDAsIHk6IC0xLCB6OiAtNDIsIHc6IDE0LCBoOiAyLCBkOiAxMCwga2luZDogJ2dyb3VuZCcgfSxcbiAgICBdLFxuICAgIHN3aXRjaGVzOiBbXG4gICAgICB7IGlkOiAndV9jcnkxJywgeDogLTE1LjUsIHk6IDAuNSwgejogMCwga2luZDogJ2NyeXN0YWwnLCBsYWJlbDogJ1dlc3QgQ3J5c3RhbCcgfSxcbiAgICAgIHsgaWQ6ICd1X2NyeTInLCB4OiAxNSwgeTogMCwgejogMCwga2luZDogJ2NyeXN0YWwnLCBsYWJlbDogJ0Vhc3QgQ3J5c3RhbCcgfSxcbiAgICAgIHsgaWQ6ICd1X2NyeTMnLCB4OiAwLCB5OiAwLCB6OiAtMjEsIGtpbmQ6ICdjcnlzdGFsJywgbGFiZWw6ICdOb3J0aCBDcnlzdGFsJyB9LFxuICAgIF0sXG4gICAgY29sbGVjdGlibGVzOiBbXG4gICAgICB7IGlkOiAndV9jMScsIHg6IDAsIHk6IDEuMSwgejogOCwga2luZDogJ2NvaW4nIH0sXG4gICAgICB7IGlkOiAndV9ydW5lJywgeDogLTE1LCB5OiAwLjUsIHo6IC0zLjUsIGtpbmQ6ICdydW5lc3RvbmUnIH0sXG4gICAgICB7IGlkOiAndV9jMicsIHg6IDE0LCB5OiAxLjEsIHo6IDMsIGtpbmQ6ICdjb2luJyB9LFxuICAgICAgeyBpZDogJ3VfdHJlcycsIHg6IDYsIHk6IDEuMCwgejogLTIyLCBraW5kOiAndHJlYXN1cmUnIH0sXG4gICAgICB7IGlkOiAndV9jMycsIHg6IDAsIHk6IDEuMSwgejogLTM0LCBraW5kOiAnY29pbicgfSxcbiAgICBdLFxuICAgIGNoZWNrcG9pbnRzOiBbXG4gICAgICB7IGlkOiAndV9jcDEnLCB4OiAtNSwgeTogMCwgejogLTEzIH0sXG4gICAgXSxcbiAgICBlbmVtaWVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAndV9zdDEnLFxuICAgICAgICB4OiAwLFxuICAgICAgICB5OiAwLFxuICAgICAgICB6OiAwLFxuICAgICAgICBwYXRyb2w6IFt7IHg6IC02LCB5OiAwLCB6OiAtNCB9LCB7IHg6IDYsIHk6IDAsIHo6IDQgfV0sXG4gICAgICAgIHNwZWVkOiA0LjIsXG4gICAgICAgIGhwOiA1NSxcbiAgICAgICAga2luZDogJ3N0YWxrZXInLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd1X3N0MicsXG4gICAgICAgIHg6IDMsXG4gICAgICAgIHk6IDAsXG4gICAgICAgIHo6IC0xOSxcbiAgICAgICAgcGF0cm9sOiBbeyB4OiAtNSwgeTogMCwgejogLTE5IH0sIHsgeDogNSwgeTogMCwgejogLTE5IH1dLFxuICAgICAgICBzcGVlZDogNC40LFxuICAgICAgICBocDogNjAsXG4gICAgICAgIGtpbmQ6ICdzdGFsa2VyJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBwcm9wczogW1xuICAgICAgeyBraW5kOiAnY3J5c3RhbCcsIHg6IC02LCB5OiAwLCB6OiAxNCwgc2NhbGU6IDEuNCB9LFxuICAgICAgeyBraW5kOiAnY3J5c3RhbCcsIHg6IDYsIHk6IDAsIHo6IDE0LCBzY2FsZTogMS4yIH0sXG4gICAgICB7IGtpbmQ6ICdjcnlzdGFsJywgeDogLTgsIHk6IDAsIHo6IC04LCBzY2FsZTogMS41IH0sXG4gICAgICB7IGtpbmQ6ICdjcnlzdGFsJywgeDogOCwgeTogMCwgejogLTgsIHNjYWxlOiAxLjMgfSxcbiAgICAgIHsga2luZDogJ2NyeXN0YWwnLCB4OiAtNiwgeTogMCwgejogLTQ0LCBzY2FsZTogMS41IH0sXG4gICAgICB7IGtpbmQ6ICdjcnlzdGFsJywgeDogNiwgeTogMCwgejogLTQ0LCBzY2FsZTogMS41IH0sXG4gICAgXSxcbiAgfSxcblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIC8vIDQuIFdPUkxEIDQgXHUyMDE0IFNIQURPVyBESU1FTlNJT05cbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICB7XG4gICAgaW5kZXg6IDQsXG4gICAgaWQ6ICdzaGFkb3dfZGltZW5zaW9uJyxcbiAgICBuYW1lOiAnU2hhZG93IERpbWVuc2lvbicsXG4gICAgc3VidGl0bGU6ICdXb3JsZCBJVicsXG4gICAgdGhlbWU6ICdzaGFkb3cnLFxuICAgIGRlc2NyaXB0aW9uOiAnRmxvYXRpbmcgb2JzaWRpYW4gaXNsYW5kcyBvdmVyIHRoZSBhYnlzcy4gU3RyZXRjaCB5b3VyIHRldGhlciBjYXJlZnVsbHkgd2hpbGUgVm9pZCBTcGVjdGVycyBodW50LicsXG4gICAgc3Bhd246IHsgeDogMCwgeTogMC4xLCB6OiAyMCB9LFxuICAgIHBvcnRhbDogeyB4OiAwLCB5OiAwLCB6OiAtNDYgfSxcbiAgICBza3lUb3A6IDB4MTYwYjJlLFxuICAgIHNreUJvdHRvbTogMHgzYjE4NjYsXG4gICAgZm9nQ29sb3I6IDB4MjYxMDQ2LFxuICAgIGZvZ05lYXI6IDI0LFxuICAgIGZvZ0ZhcjogMTA1LFxuICAgIGhlbWlTa3k6IDB4YzI5NmZmLFxuICAgIGhlbWlHcm91bmQ6IDB4MjgxMzQwLFxuICAgIGhlbWlJbnRlbnNpdHk6IDEuNDgsXG4gICAgZGlyQ29sb3I6IDB4ZDliM2ZmLFxuICAgIGRpckludGVuc2l0eTogMi4zLFxuICAgIGdyb3VuZFRleHR1cmU6ICdzaGFkb3cnLFxuICAgIG9iamVjdGl2ZTogJ0NvbGxlY3QgUnVuZXN0b25lcyB0byBzdHJldGNoIGFjcm9zcyB0aGUgdm9pZCBpc2xhbmRzIGFuZCBvcGVuIHRoZSBSaWZ0IEdhdGUnLFxuICAgIHBsYXRmb3JtczogW1xuICAgICAgeyBpZDogJ3Nfc3RhcnQnLCB4OiAwLCB5OiAtMSwgejogMTgsIHc6IDE0LCBoOiAyLCBkOiAxMiwga2luZDogJ2dyb3VuZCcgfSxcbiAgICAgIC8vIEZsb2F0aW5nIHN0ZXBwaW5nIHN0b25lc1xuICAgICAgeyBpZDogJ3Nfc3RlcDEnLCB4OiAwLCB5OiAtMC43LCB6OiA4LCB3OiA2LCBoOiAyLCBkOiA1LCBraW5kOiAnYnJpZGdlJyB9LFxuICAgICAgeyBpZDogJ3NfbWlkJywgeDogMCwgeTogLTEsIHo6IC00LCB3OiAxOCwgaDogMiwgZDogMTQsIGtpbmQ6ICdncm91bmQnIH0sXG4gICAgICAvLyBGbG9hdGluZyBsZWZ0IHZvaWQgaXNsYW5kIChTd2l0Y2ggMSAtIHN0cmV0Y2ggc2hhZG93IGFjcm9zcyBnYXAhKVxuICAgICAgeyBpZDogJ3NfaXNsX2wnLCB4OiAtMTUsIHk6IC0wLjgsIHo6IC00LCB3OiA4LCBoOiAyLCBkOiA4LCBraW5kOiAnZ3JvdW5kJyB9LFxuICAgICAgLy8gRmxvYXRpbmcgcmlnaHQgdm9pZCBpc2xhbmQgKFN3aXRjaCAyIGJlaGluZCBzaGFkb3cgZ2F0ZSlcbiAgICAgIHsgaWQ6ICdzX2lzbF9yJywgeDogMTUsIHk6IC0wLjgsIHo6IC00LCB3OiA4LCBoOiAyLCBkOiA4LCBraW5kOiAnZ3JvdW5kJyB9LFxuICAgICAgeyBpZDogJ3Nfc2dhdGVfcicsIHg6IDEwLjYsIHk6IDEuNiwgejogLTQsIHc6IDAuNSwgaDogMy40LCBkOiA3LCBraW5kOiAnc2hhZG93R2F0ZScgfSxcbiAgICAgIHsgaWQ6ICdzX2JyX3InLCB4OiAxMCwgeTogLTEsIHo6IC00LCB3OiA0LCBoOiAxLjYsIGQ6IDQsIGtpbmQ6ICdicmlkZ2UnIH0sXG4gICAgICAvLyBTZWNvbmQgZmxvYXRpbmcgd2Fsa3dheVxuICAgICAgeyBpZDogJ3Nfc3RlcDInLCB4OiAwLCB5OiAtMC44LCB6OiAtMTcsIHc6IDcsIGg6IDIsIGQ6IDgsIGtpbmQ6ICdicmlkZ2UnIH0sXG4gICAgICB7IGlkOiAnc19zYW5jdHVtJywgeDogMCwgeTogLTEsIHo6IC0zMCwgdzogMTYsIGg6IDIsIGQ6IDE0LCBraW5kOiAnZ3JvdW5kJyB9LFxuICAgICAgLy8gUmlmdCBHYXRlXG4gICAgICB7IGlkOiAnc19nYXRlJywgeDogMCwgeTogMi4wLCB6OiAtMzcuNSwgdzogOCwgaDogNC4wLCBkOiAwLjksIGtpbmQ6ICdsb2NrZWREb29yJywgc3dpdGNoSWRzOiBbJ3Nfc3cxJywgJ3Nfc3cyJ10gfSxcbiAgICAgIHsgaWQ6ICdzX2VuZCcsIHg6IDAsIHk6IC0xLCB6OiAtNDYsIHc6IDE0LCBoOiAyLCBkOiAxMiwga2luZDogJ2dyb3VuZCcgfSxcbiAgICBdLFxuICAgIHN3aXRjaGVzOiBbXG4gICAgICB7IGlkOiAnc19zdzEnLCB4OiAtMTUsIHk6IDAuMiwgejogLTQsIGtpbmQ6ICdwbGF0ZScsIGxhYmVsOiAnQWJ5c3NhbCBQbGF0ZScgfSxcbiAgICAgIHsgaWQ6ICdzX3N3MicsIHg6IDE1LjUsIHk6IDAuMiwgejogLTQsIGtpbmQ6ICdjcnlzdGFsJywgbGFiZWw6ICdWb2lkIENyeXN0YWwnIH0sXG4gICAgXSxcbiAgICBjb2xsZWN0aWJsZXM6IFtcbiAgICAgIHsgaWQ6ICdzX3J1bmUxJywgeDogLTUsIHk6IDAsIHo6IDE2LCBraW5kOiAncnVuZXN0b25lJyB9LFxuICAgICAgeyBpZDogJ3NfYzEnLCB4OiAwLCB5OiAxLjIsIHo6IDgsIGtpbmQ6ICdjb2luJyB9LFxuICAgICAgeyBpZDogJ3NfcnVuZTInLCB4OiA1LjUsIHk6IDAsIHo6IC04LCBraW5kOiAncnVuZXN0b25lJyB9LFxuICAgICAgeyBpZDogJ3NfdHJlcycsIHg6IC0xNSwgeTogMS4yLCB6OiAtNiwga2luZDogJ3RyZWFzdXJlJyB9LFxuICAgICAgeyBpZDogJ3NfYzInLCB4OiAwLCB5OiAxLjIsIHo6IC0xNywga2luZDogJ2NvaW4nIH0sXG4gICAgXSxcbiAgICBjaGVja3BvaW50czogW1xuICAgICAgeyBpZDogJ3NfY3AxJywgeDogMCwgeTogMCwgejogLTI2IH0sXG4gICAgXSxcbiAgICBlbmVtaWVzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnc19zcGVjMScsXG4gICAgICAgIHg6IC00LFxuICAgICAgICB5OiAwLFxuICAgICAgICB6OiAtNCxcbiAgICAgICAgcGF0cm9sOiBbeyB4OiAtNywgeTogMCwgejogLTEgfSwgeyB4OiA2LCB5OiAwLCB6OiAtNyB9XSxcbiAgICAgICAgc3BlZWQ6IDQuNixcbiAgICAgICAgaHA6IDY1LFxuICAgICAgICBraW5kOiAnc3BlY3RlcicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3Nfc3BlYzInLFxuICAgICAgICB4OiAyLFxuICAgICAgICB5OiAwLFxuICAgICAgICB6OiAtMzEsXG4gICAgICAgIHBhdHJvbDogW3sgeDogLTYsIHk6IDAsIHo6IC0zMSB9LCB7IHg6IDYsIHk6IDAsIHo6IC0zMSB9XSxcbiAgICAgICAgc3BlZWQ6IDQuOCxcbiAgICAgICAgaHA6IDcwLFxuICAgICAgICBraW5kOiAnc3RhbGtlcicsXG4gICAgICB9LFxuICAgIF0sXG4gICAgcHJvcHM6IFtcbiAgICAgIHsga2luZDogJ2NyeXN0YWwnLCB4OiAtNiwgeTogMCwgejogMjEsIHNjYWxlOiAxLjUgfSxcbiAgICAgIHsga2luZDogJ2NyeXN0YWwnLCB4OiA2LCB5OiAwLCB6OiAyMSwgc2NhbGU6IDEuNSB9LFxuICAgICAgeyBraW5kOiAncGlsbGFyJywgeDogLTcsIHk6IDAsIHo6IC0zNSB9LFxuICAgICAgeyBraW5kOiAncGlsbGFyJywgeDogNywgeTogMCwgejogLTM1IH0sXG4gICAgICB7IGtpbmQ6ICdjcnlzdGFsJywgeDogLTUuNSwgeTogMCwgejogLTQ4LCBzY2FsZTogMS42IH0sXG4gICAgICB7IGtpbmQ6ICdjcnlzdGFsJywgeDogNS41LCB5OiAwLCB6OiAtNDgsIHNjYWxlOiAxLjYgfSxcbiAgICBdLFxuICB9LFxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgLy8gNS4gV09STEQgNSBcdTIwMTQgVEhFIEZJTkFMIExJR0hUIChGaW5hbCBCb3NzOiBFY2xpcHNlIFNvdmVyZWlnbilcbiAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICB7XG4gICAgaW5kZXg6IDUsXG4gICAgaWQ6ICdmaW5hbF9saWdodCcsXG4gICAgbmFtZTogJ1RoZSBGaW5hbCBMaWdodCcsXG4gICAgc3VidGl0bGU6ICdXb3JsZCBWJyxcbiAgICB0aGVtZTogJ2xpZ2h0JyxcbiAgICBkZXNjcmlwdGlvbjogJ1RoZSByYWRpYW50IGNlbGVzdGlhbCBjaXRhZGVsLiBTb2x2ZSB0aGUgZWNsaXBzZSBzYW5jdHVtIGFuZCB2YW5xdWlzaCB0aGUgRWNsaXBzZSBTb3ZlcmVpZ24uJyxcbiAgICBzcGF3bjogeyB4OiAwLCB5OiAwLjEsIHo6IDIyIH0sXG4gICAgcG9ydGFsOiB7IHg6IDAsIHk6IDAsIHo6IC00OCB9LFxuICAgIHBvcnRhbFJlcXVpcmVzQm9zczogdHJ1ZSxcbiAgICBza3lUb3A6IDB4MmEyNDUwLFxuICAgIHNreUJvdHRvbTogMHhkNjlkNWUsXG4gICAgZm9nQ29sb3I6IDB4NzA1ODY4LFxuICAgIGZvZ05lYXI6IDMwLFxuICAgIGZvZ0ZhcjogMTIwLFxuICAgIGhlbWlTa3k6IDB4ZmZmMGM4LFxuICAgIGhlbWlHcm91bmQ6IDB4NTI0MjYwLFxuICAgIGhlbWlJbnRlbnNpdHk6IDEuNzUsXG4gICAgZGlyQ29sb3I6IDB4ZmZmMmNjLFxuICAgIGRpckludGVuc2l0eTogMy4wLFxuICAgIGdyb3VuZFRleHR1cmU6ICdjaXRhZGVsJyxcbiAgICBvYmplY3RpdmU6ICdVbmxvY2sgdGhlIEVjbGlwc2UgU2FuY3R1bSBhbmQgZGVmZWF0IHRoZSBFY2xpcHNlIFNvdmVyZWlnbiB0byBzYXZlIHRoZSByZWFsbScsXG4gICAgcGxhdGZvcm1zOiBbXG4gICAgICB7IGlkOiAnbF9zdGFydCcsIHg6IDAsIHk6IC0xLCB6OiAyMCwgdzogMTYsIGg6IDIsIGQ6IDE0LCBraW5kOiAnZ3JvdW5kJyB9LFxuICAgICAgeyBpZDogJ2xfZm95ZXInLCB4OiAwLCB5OiAtMSwgejogNCwgdzogMjAsIGg6IDIsIGQ6IDE2LCBraW5kOiAnZ3JvdW5kJyB9LFxuICAgICAgLy8gVHdpbiBzaGFkb3ctZ2F0ZSBjaGFtYmVyc1xuICAgICAgeyBpZDogJ2xfd2VzdCcsIHg6IC0xNCwgeTogLTEsIHo6IDQsIHc6IDgsIGg6IDIsIGQ6IDEwLCBraW5kOiAnZ3JvdW5kJyB9LFxuICAgICAgeyBpZDogJ2xfc2dfdycsIHg6IC05LjYsIHk6IDEuOCwgejogNCwgdzogMC41LCBoOiAzLjYsIGQ6IDgsIGtpbmQ6ICdzaGFkb3dHYXRlJyB9LFxuICAgICAgeyBpZDogJ2xfZWFzdCcsIHg6IDE0LCB5OiAtMSwgejogNCwgdzogOCwgaDogMiwgZDogMTAsIGtpbmQ6ICdncm91bmQnIH0sXG4gICAgICB7IGlkOiAnbF9zZ19lJywgeDogOS42LCB5OiAxLjgsIHo6IDQsIHc6IDAuNSwgaDogMy42LCBkOiA4LCBraW5kOiAnc2hhZG93R2F0ZScgfSxcbiAgICAgIC8vIEdyYW5kIFNhbmN0dW0gRG9vclxuICAgICAgeyBpZDogJ2xfZG9vcicsIHg6IDAsIHk6IDIuMiwgejogLTQuNSwgdzogOSwgaDogNC40LCBkOiAwLjksIGtpbmQ6ICdsb2NrZWREb29yJywgc3dpdGNoSWRzOiBbJ2xfc3cxJywgJ2xfc3cyJ10gfSxcbiAgICAgIHsgaWQ6ICdsX2JyaWRnZScsIHg6IDAsIHk6IC0xLCB6OiAtMTIsIHc6IDksIGg6IDIsIGQ6IDE0LCBraW5kOiAnYnJpZGdlJyB9LFxuICAgICAgLy8gUmFkaWFudCBCb3NzIENpdGFkZWwgQXJlbmFcbiAgICAgIHsgaWQ6ICdsX2FyZW5hJywgeDogMCwgeTogLTEsIHo6IC0zMiwgdzogMjgsIGg6IDIsIGQ6IDI4LCBraW5kOiAnZ3JvdW5kJyB9LFxuICAgICAgeyBpZDogJ2xfZW5kJywgeDogMCwgeTogLTEsIHo6IC00OSwgdzogMTQsIGg6IDIsIGQ6IDgsIGtpbmQ6ICdncm91bmQnIH0sXG4gICAgXSxcbiAgICBzd2l0Y2hlczogW1xuICAgICAgeyBpZDogJ2xfc3cxJywgeDogLTE0LjUsIHk6IDAsIHo6IDQsIGtpbmQ6ICdjcnlzdGFsJywgbGFiZWw6ICdEYXduIENyeXN0YWwnIH0sXG4gICAgICB7IGlkOiAnbF9zdzInLCB4OiAxNC41LCB5OiAwLCB6OiA0LCBraW5kOiAnY3J5c3RhbCcsIGxhYmVsOiAnRHVzayBDcnlzdGFsJyB9LFxuICAgIF0sXG4gICAgY29sbGVjdGlibGVzOiBbXG4gICAgICB7IGlkOiAnbF9ydW5lJywgeDogMCwgeTogMCwgejogMTIsIGtpbmQ6ICdydW5lc3RvbmUnIH0sXG4gICAgICB7IGlkOiAnbF9jMScsIHg6IC0xNCwgeTogMS4xLCB6OiAxLCBraW5kOiAnY29pbicgfSxcbiAgICAgIHsgaWQ6ICdsX2MyJywgeDogMTQsIHk6IDEuMSwgejogMSwga2luZDogJ2NvaW4nIH0sXG4gICAgICB7IGlkOiAnbF90cmVzJywgeDogLTEwLCB5OiAxLjAsIHo6IC0yMiwga2luZDogJ3RyZWFzdXJlJyB9LFxuICAgICAgeyBpZDogJ2xfYzMnLCB4OiAxMCwgeTogMS4xLCB6OiAtMjIsIGtpbmQ6ICdjb2luJyB9LFxuICAgIF0sXG4gICAgY2hlY2twb2ludHM6IFtcbiAgICAgIHsgaWQ6ICdsX2NwMScsIHg6IDAsIHk6IDAsIHo6IC0xMyB9LFxuICAgIF0sXG4gICAgZW5lbWllczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2xfc3BlYzEnLFxuICAgICAgICB4OiAwLFxuICAgICAgICB5OiAwLFxuICAgICAgICB6OiA0LFxuICAgICAgICBwYXRyb2w6IFt7IHg6IC02LCB5OiAwLCB6OiAyIH0sIHsgeDogNiwgeTogMCwgejogNiB9XSxcbiAgICAgICAgc3BlZWQ6IDQuOCxcbiAgICAgICAgaHA6IDcwLFxuICAgICAgICBraW5kOiAnc3BlY3RlcicsXG4gICAgICB9LFxuICAgIF0sXG4gICAgYm9zczoge1xuICAgICAgaWQ6ICdlY2xpcHNlX3NvdmVyZWlnbicsXG4gICAgICBuYW1lOiAnVGhlIEVjbGlwc2UgU292ZXJlaWduJyxcbiAgICAgIHg6IDAsXG4gICAgICB5OiAwLFxuICAgICAgejogLTM0LFxuICAgICAgaHA6IDI0MCxcbiAgICAgIGFyZW5hUmFkaXVzOiAxMy41LFxuICAgICAgY29sb3I6IDB4ZmZiODMzLFxuICAgIH0sXG4gICAgcHJvcHM6IFtcbiAgICAgIHsga2luZDogJ3BpbGxhcicsIHg6IC03LCB5OiAwLCB6OiAxNiB9LFxuICAgICAgeyBraW5kOiAncGlsbGFyJywgeDogNywgeTogMCwgejogMTYgfSxcbiAgICAgIHsga2luZDogJ3RvcmNoJywgeDogLTUuNSwgeTogMCwgejogLTQgfSxcbiAgICAgIHsga2luZDogJ3RvcmNoJywgeDogNS41LCB5OiAwLCB6OiAtNCB9LFxuICAgICAgeyBraW5kOiAncGlsbGFyJywgeDogLTExLCB5OiAwLCB6OiAtMjMgfSxcbiAgICAgIHsga2luZDogJ3BpbGxhcicsIHg6IDExLCB5OiAwLCB6OiAtMjMgfSxcbiAgICAgIHsga2luZDogJ3BpbGxhcicsIHg6IC0xMSwgeTogMCwgejogLTQxIH0sXG4gICAgICB7IGtpbmQ6ICdwaWxsYXInLCB4OiAxMSwgeTogMCwgejogLTQxIH0sXG4gICAgICB7IGtpbmQ6ICd0b3JjaCcsIHg6IC01LCB5OiAwLCB6OiAtNDggfSxcbiAgICAgIHsga2luZDogJ3RvcmNoJywgeDogNSwgeTogMCwgejogLTQ4IH0sXG4gICAgXSxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IHsgU2F2ZURhdGEgfSBmcm9tICcuL3R5cGVzJztcblxuY29uc3QgU0FWRV9LRVkgPSAnc2hhZG93X3N3aXRjaF9zYXZlX3YxJztcbmNvbnN0IG1lbVN0b3JlID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcblxuZXhwb3J0IGNvbnN0IERFRkFVTFRfU0FWRTogU2F2ZURhdGEgPSB7XG4gIHNjaGVtYVZlcnNpb246IDEsXG4gIHVubG9ja2VkV29ybGQ6IDAsXG4gIGNvbXBsZXRlZFdvcmxkczogW10sXG4gIGNvaW5zOiAwLFxuICBydW5lc3RvbmVzOiAwLFxuICBhbmNob3JVbmxvY2tlZDogZmFsc2UsXG4gIGhpZ2hTY29yZTogMCxcbiAgc2V0dGluZ3M6IHtcbiAgICBtdXNpY1ZvbHVtZTogMC41NSxcbiAgICBzZnhWb2x1bWU6IDAuOCxcbiAgICBjYW1lcmFTZW5zaXRpdml0eTogMS4wLFxuICAgIG11dGVkOiBmYWxzZSxcbiAgfSxcbn07XG5cbmZ1bmN0aW9uIHNhbml0aXplU2F2ZShyYXc6IHVua25vd24pOiBTYXZlRGF0YSB7XG4gIGlmICghcmF3IHx8IHR5cGVvZiByYXcgIT09ICdvYmplY3QnKSByZXR1cm4gc3RydWN0dXJlZENsb25lKERFRkFVTFRfU0FWRSk7XG4gIGNvbnN0IHIgPSByYXcgYXMgUGFydGlhbDxTYXZlRGF0YT47XG4gIGNvbnN0IHMgPSAoci5zZXR0aW5ncyAmJiB0eXBlb2Ygci5zZXR0aW5ncyA9PT0gJ29iamVjdCcgPyByLnNldHRpbmdzIDoge30pIGFzIFBhcnRpYWw8U2F2ZURhdGFbJ3NldHRpbmdzJ10+O1xuICByZXR1cm4ge1xuICAgIHNjaGVtYVZlcnNpb246IDEsXG4gICAgdW5sb2NrZWRXb3JsZDogTnVtYmVyLmlzRmluaXRlKHIudW5sb2NrZWRXb3JsZCkgPyBNYXRoLm1heCgwLCBNYXRoLm1pbig1LCBNYXRoLmZsb29yKHIudW5sb2NrZWRXb3JsZCEpKSkgOiAwLFxuICAgIGNvbXBsZXRlZFdvcmxkczogQXJyYXkuaXNBcnJheShyLmNvbXBsZXRlZFdvcmxkcylcbiAgICAgID8gci5jb21wbGV0ZWRXb3JsZHMuZmlsdGVyKChuKTogbiBpcyBudW1iZXIgPT4gTnVtYmVyLmlzRmluaXRlKG4pKVxuICAgICAgOiBbXSxcbiAgICBjb2luczogTnVtYmVyLmlzRmluaXRlKHIuY29pbnMpID8gTWF0aC5tYXgoMCwgTWF0aC5mbG9vcihyLmNvaW5zISkpIDogMCxcbiAgICBydW5lc3RvbmVzOiBOdW1iZXIuaXNGaW5pdGUoci5ydW5lc3RvbmVzKSA/IE1hdGgubWF4KDAsIE1hdGguZmxvb3Ioci5ydW5lc3RvbmVzISkpIDogMCxcbiAgICBhbmNob3JVbmxvY2tlZDogQm9vbGVhbihyLmFuY2hvclVubG9ja2VkKSxcbiAgICBoaWdoU2NvcmU6IE51bWJlci5pc0Zpbml0ZShyLmhpZ2hTY29yZSkgPyBNYXRoLm1heCgwLCBNYXRoLmZsb29yKHIuaGlnaFNjb3JlISkpIDogMCxcbiAgICBzZXR0aW5nczoge1xuICAgICAgbXVzaWNWb2x1bWU6IE51bWJlci5pc0Zpbml0ZShzLm11c2ljVm9sdW1lKSA/IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHMubXVzaWNWb2x1bWUhKSkgOiBERUZBVUxUX1NBVkUuc2V0dGluZ3MubXVzaWNWb2x1bWUsXG4gICAgICBzZnhWb2x1bWU6IE51bWJlci5pc0Zpbml0ZShzLnNmeFZvbHVtZSkgPyBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBzLnNmeFZvbHVtZSEpKSA6IERFRkFVTFRfU0FWRS5zZXR0aW5ncy5zZnhWb2x1bWUsXG4gICAgICBjYW1lcmFTZW5zaXRpdml0eTogTnVtYmVyLmlzRmluaXRlKHMuY2FtZXJhU2Vuc2l0aXZpdHkpID8gTWF0aC5tYXgoMC4zLCBNYXRoLm1pbigyLjAsIHMuY2FtZXJhU2Vuc2l0aXZpdHkhKSkgOiBERUZBVUxUX1NBVkUuc2V0dGluZ3MuY2FtZXJhU2Vuc2l0aXZpdHksXG4gICAgICBtdXRlZDogQm9vbGVhbihzLm11dGVkKSxcbiAgICB9LFxuICB9O1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFNhdmUoKTogUHJvbWlzZTxTYXZlRGF0YT4ge1xuICBjb25zdCBwZlN0b3JhZ2UgPSB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZTtcbiAgaWYgKHBmU3RvcmFnZSkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXN1bHQgPSBhd2FpdCBQcm9taXNlLnJhY2UoW1xuICAgICAgICBwZlN0b3JhZ2UuZ2V0PFNhdmVEYXRhPihTQVZFX0tFWSwgdW5kZWZpbmVkKSxcbiAgICAgICAgbmV3IFByb21pc2U8bnVsbD4oKHJlc29sdmUpID0+IHNldFRpbWVvdXQoKCkgPT4gcmVzb2x2ZShudWxsKSwgNjAwKSksXG4gICAgICBdKTtcbiAgICAgIGlmIChyZXN1bHQpIHJldHVybiBzYW5pdGl6ZVNhdmUocmVzdWx0KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGZhbGwgdGhyb3VnaFxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IHdpbmRvdy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShTQVZFX0tFWSk7XG4gICAgaWYgKHJhdykgcmV0dXJuIHNhbml0aXplU2F2ZShKU09OLnBhcnNlKHJhdykpO1xuICB9IGNhdGNoIHtcbiAgICBjb25zdCBtZW0gPSBtZW1TdG9yZS5nZXQoU0FWRV9LRVkpO1xuICAgIGlmIChtZW0pIHJldHVybiBzYW5pdGl6ZVNhdmUoSlNPTi5wYXJzZShtZW0pKTtcbiAgfVxuICByZXR1cm4gc3RydWN0dXJlZENsb25lKERFRkFVTFRfU0FWRSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwZXJzaXN0U2F2ZShkYXRhOiBTYXZlRGF0YSk6IHZvaWQge1xuICBjb25zdCBjbGVhbiA9IHNhbml0aXplU2F2ZShkYXRhKTtcbiAgY29uc3QgcGZTdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChwZlN0b3JhZ2UpIHtcbiAgICBwZlN0b3JhZ2Uuc2V0KFNBVkVfS0VZLCBjbGVhbikuY2F0Y2goKCkgPT4ge30pO1xuICB9XG4gIHRyeSB7XG4gICAgd2luZG93LmxvY2FsU3RvcmFnZS5zZXRJdGVtKFNBVkVfS0VZLCBKU09OLnN0cmluZ2lmeShjbGVhbikpO1xuICB9IGNhdGNoIHtcbiAgICBtZW1TdG9yZS5zZXQoU0FWRV9LRVksIEpTT04uc3RyaW5naWZ5KGNsZWFuKSk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoZ2V0U2F2ZTogKCkgPT4gU2F2ZURhdGEpOiB2b2lkIHtcbiAgY29uc3QgcGZTdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChwZlN0b3JhZ2U/Lm9uQXV0b1NhdmUpIHtcbiAgICBwZlN0b3JhZ2Uub25BdXRvU2F2ZSgoKSA9PiAoeyBbU0FWRV9LRVldOiBzYW5pdGl6ZVNhdmUoZ2V0U2F2ZSgpKSB9KSwgeyBpbnRlcnZhbE1zOiAxMDAwMCB9KTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hHYW1lcGFkKGFjdGl2ZTogYm9vbGVhbiwgb25Mb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQpOiB2b2lkIHtcbiAgaWYgKCFhY3RpdmUpIHtcbiAgICB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMobnVsbCk7XG4gICAgcmV0dXJuO1xuICB9XG4gIHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyh7XG4gICAgZHBhZDogJ3dhc2QnLFxuICAgIGE6IHsgbGFiZWw6ICdKdW1wJywga2V5OiAnU3BhY2UnIH0sXG4gICAgYjogeyBsYWJlbDogJ1NoYWRvdycsIGtleTogJ0YnIH0sXG4gICAgeDogeyBsYWJlbDogJ1N0cmlrZScsIGtleTogJ0onIH0sXG4gICAgeTogeyBsYWJlbDogJ1JlY2FsbCcsIGtleTogJ1InIH0sXG4gICAgbG9vazogb25Mb29rLFxuICB9KTtcbn1cbiIsICJpbXBvcnQgeyBTaGFkb3dTd2l0Y2hHYW1lIH0gZnJvbSAnLi9nYW1lJztcbmltcG9ydCB7IEF1ZGlvRW5naW5lIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBMRVZFTFMgfSBmcm9tICcuL2xldmVscyc7XG5pbXBvcnQgeyBERUZBVUxUX1NBVkUsIHBlcnNpc3RTYXZlIH0gZnJvbSAnLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBIdWRTbmFwc2hvdCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgVUlDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBnYW1lOiBTaGFkb3dTd2l0Y2hHYW1lO1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb0VuZ2luZTtcbiAgcHJpdmF0ZSB0b2FzdFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzZXR0aW5nc1JldHVyblRvOiAndGl0bGUnIHwgJ3BhdXNlJyA9ICd0aXRsZSc7XG4gIHByaXZhdGUgd29ybGRzUmV0dXJuVG86ICd0aXRsZScgfCAncGF1c2UnID0gJ3RpdGxlJztcblxuICAvLyBFbGVtZW50c1xuICBwcml2YXRlIGh1ZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQnKSE7XG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgd29ybGRzT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3b3JsZHMtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBzZXR0aW5nc092ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2V0dGluZ3Mtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBwYXVzZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGF1c2Utb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBlbmRPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1vdmVybGF5JykhO1xuICBwcml2YXRlIHRvYXN0QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvYXN0LWJhbm5lcicpITtcblxuICBwcml2YXRlIGhwVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdocC10ZXh0JykhO1xuICBwcml2YXRlIGhwRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdocC1maWxsJykhO1xuICBwcml2YXRlIHRldGhlclRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGV0aGVyLXRleHQnKSE7XG4gIHByaXZhdGUgdGV0aGVyRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0ZXRoZXItZmlsbCcpITtcbiAgcHJpdmF0ZSBjb2luc1ZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb2lucy12YWwnKSE7XG4gIHByaXZhdGUga2V5c1ZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdrZXlzLXZhbCcpITtcbiAgcHJpdmF0ZSBydW5lc1ZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdydW5lcy12YWwnKSE7XG4gIHByaXZhdGUgd29ybGRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3b3JsZC10aXRsZScpITtcbiAgcHJpdmF0ZSBvYmplY3RpdmVUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29iamVjdGl2ZS10ZXh0JykhO1xuICBwcml2YXRlIGJvc3NCYXJXcmFwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jvc3MtYmFyLXdyYXAnKSE7XG4gIHByaXZhdGUgYm9zc05hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm9zcy1uYW1lJykhO1xuICBwcml2YXRlIGJvc3NGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jvc3MtZmlsbCcpITtcbiAgcHJpdmF0ZSBtb2RlQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kZS1iYWRnZScpITtcblxuICBwcml2YXRlIGFiU3dpdGNoID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FiLXN3aXRjaCcpITtcbiAgcHJpdmF0ZSBhYlN0cmlrZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhYi1zdHJpa2UnKSE7XG4gIHByaXZhdGUgY2RTdHJpa2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2Qtc3RyaWtlJykhO1xuICBwcml2YXRlIGFiUmVjYWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FiLXJlY2FsbCcpITtcbiAgcHJpdmF0ZSBhYkFuY2hvciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhYi1hbmNob3InKSE7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpITtcblxuICBwcml2YXRlIHNldE11c2ljID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NldC1tdXNpYycpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XG4gIHByaXZhdGUgc2V0U2Z4ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NldC1zZngnKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xuICBwcml2YXRlIHNldFNlbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2V0LXNlbnMnKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xuXG4gIGNvbnN0cnVjdG9yKGdhbWU6IFNoYWRvd1N3aXRjaEdhbWUsIGF1ZGlvOiBBdWRpb0VuZ2luZSkge1xuICAgIHRoaXMuZ2FtZSA9IGdhbWU7XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuXG4gICAgdGhpcy5zeW5jU2V0dGluZ3NTbGlkZXJzKCk7XG4gICAgdGhpcy5iaW5kQnV0dG9ucygpO1xuICAgIHRoaXMuYmluZEdhbWVFdmVudHMoKTtcbiAgICB0aGlzLnJlbmRlcldvcmxkR3JpZCgpO1xuICAgIHRoaXMudXBkYXRlSHVkKHRoaXMuZ2FtZS5nZXRIdWRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY1NldHRpbmdzU2xpZGVycygpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5nYW1lLnNhdmUuc2V0dGluZ3M7XG4gICAgdGhpcy5zZXRNdXNpYy52YWx1ZSA9IFN0cmluZyhNYXRoLnJvdW5kKHMubXVzaWNWb2x1bWUgKiAxMDApKTtcbiAgICB0aGlzLnNldFNmeC52YWx1ZSA9IFN0cmluZyhNYXRoLnJvdW5kKHMuc2Z4Vm9sdW1lICogMTAwKSk7XG4gICAgdGhpcy5zZXRTZW5zLnZhbHVlID0gU3RyaW5nKE1hdGgucm91bmQocy5jYW1lcmFTZW5zaXRpdml0eSAqIDEwMCkpO1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IHMubXV0ZWQgPyAnTXV0ZWQnIDogJ1NGWCc7XG4gIH1cblxuICBwcml2YXRlIGJpbmRCdXR0b25zKCk6IHZvaWQge1xuICAgIC8vIFRpdGxlXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wbGF5JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgIHRoaXMuaGlkZUFsbE1vZGFscygpO1xuICAgICAgdGhpcy5nYW1lLnN0YXJ0V29ybGQoMCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXdvcmxkcycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMud29ybGRzUmV0dXJuVG8gPSAndGl0bGUnO1xuICAgICAgdGhpcy5yZW5kZXJXb3JsZEdyaWQoKTtcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy53b3JsZHNPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zZXR0aW5ncycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2V0dGluZ3NSZXR1cm5UbyA9ICd0aXRsZSc7XG4gICAgICB0aGlzLnN5bmNTZXR0aW5nc1NsaWRlcnMoKTtcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zZXR0aW5nc092ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICAvLyBMZXZlbCBTZWxlY3RcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXdvcmxkcy1iYWNrJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy53b3JsZHNPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgaWYgKHRoaXMud29ybGRzUmV0dXJuVG8gPT09ICdwYXVzZScpIHtcbiAgICAgICAgdGhpcy5wYXVzZU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIFNldHRpbmdzXG4gICAgY29uc3QgYXBwbHlTZXR0aW5ncyA9ICgpID0+IHtcbiAgICAgIGNvbnN0IHMgPSB0aGlzLmdhbWUuc2F2ZS5zZXR0aW5ncztcbiAgICAgIHMubXVzaWNWb2x1bWUgPSBOdW1iZXIodGhpcy5zZXRNdXNpYy52YWx1ZSkgLyAxMDA7XG4gICAgICBzLnNmeFZvbHVtZSA9IE51bWJlcih0aGlzLnNldFNmeC52YWx1ZSkgLyAxMDA7XG4gICAgICBzLmNhbWVyYVNlbnNpdGl2aXR5ID0gTnVtYmVyKHRoaXMuc2V0U2Vucy52YWx1ZSkgLyAxMDA7XG4gICAgICB0aGlzLmF1ZGlvLnNldFNldHRpbmdzKHMubXVzaWNWb2x1bWUsIHMuc2Z4Vm9sdW1lLCBzLm11dGVkKTtcbiAgICAgIHBlcnNpc3RTYXZlKHRoaXMuZ2FtZS5zYXZlKTtcbiAgICB9O1xuICAgIHRoaXMuc2V0TXVzaWMuYWRkRXZlbnRMaXN0ZW5lcignaW5wdXQnLCBhcHBseVNldHRpbmdzKTtcbiAgICB0aGlzLnNldFNmeC5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsIGFwcGx5U2V0dGluZ3MpO1xuICAgIHRoaXMuc2V0U2Vucy5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsIGFwcGx5U2V0dGluZ3MpO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXNldC1zYXZlJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgT2JqZWN0LmFzc2lnbih0aGlzLmdhbWUuc2F2ZSwgc3RydWN0dXJlZENsb25lKERFRkFVTFRfU0FWRSkpO1xuICAgICAgcGVyc2lzdFNhdmUodGhpcy5nYW1lLnNhdmUpO1xuICAgICAgdGhpcy5zeW5jU2V0dGluZ3NTbGlkZXJzKCk7XG4gICAgICB0aGlzLnJlbmRlcldvcmxkR3JpZCgpO1xuICAgICAgdGhpcy5zaG93VG9hc3QoJ1Byb2dyZXNzIHJlc2V0IHRvIEF3YWtlbmluZyBHbGFkZS4nKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc2V0dGluZ3MtY2xvc2UnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNldHRpbmdzT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIGlmICh0aGlzLnNldHRpbmdzUmV0dXJuVG8gPT09ICdwYXVzZScpIHtcbiAgICAgICAgdGhpcy5wYXVzZU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIEhVRCBidXR0b25zXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuZ2FtZS5wYXVzZSgpKTtcbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgICAgY29uc3QgcyA9IHRoaXMuZ2FtZS5zYXZlLnNldHRpbmdzO1xuICAgICAgcy5tdXRlZCA9ICFzLm11dGVkO1xuICAgICAgdGhpcy5hdWRpby5zZXRTZXR0aW5ncyhzLm11c2ljVm9sdW1lLCBzLnNmeFZvbHVtZSwgcy5tdXRlZCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBzLm11dGVkID8gJ011dGVkJyA6ICdTRlgnO1xuICAgICAgcGVyc2lzdFNhdmUodGhpcy5nYW1lLnNhdmUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5hYlN3aXRjaC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuZ2FtZS50cmlnZ2VyU2hhZG93U3dpdGNoKCkpO1xuICAgIHRoaXMuYWJTdHJpa2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmdhbWUudHJpZ2dlclNoYWRvd1N0cmlrZSgpKTtcbiAgICB0aGlzLmFiUmVjYWxsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5nYW1lLnRyaWdnZXJTaGFkb3dSZWNhbGwoKSk7XG4gICAgdGhpcy5hYkFuY2hvci5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuZ2FtZS50cmlnZ2VyU2hhZG93QW5jaG9yKCkpO1xuXG4gICAgLy8gVXBkYXRlIGFuY2hvciBrZXkgaGludCB0byBDXG4gICAgY29uc3QgYW5jaG9yS2V5RWwgPSB0aGlzLmFiQW5jaG9yLnF1ZXJ5U2VsZWN0b3IoJy5hYmlsaXR5LWtleScpO1xuICAgIGlmIChhbmNob3JLZXlFbCkgYW5jaG9yS2V5RWwudGV4dENvbnRlbnQgPSAnQyAvIDMnO1xuXG4gICAgLy8gUGF1c2UgbWVudVxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdW1lJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5nYW1lLnJlc3VtZSgpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQtd29ybGQnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmhpZGVBbGxNb2RhbHMoKTtcbiAgICAgIHRoaXMuZ2FtZS5yZXN0YXJ0Q3VycmVudFdvcmxkKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZS13b3JsZHMnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLndvcmxkc1JldHVyblRvID0gJ3BhdXNlJztcbiAgICAgIHRoaXMucmVuZGVyV29ybGRHcmlkKCk7XG4gICAgICB0aGlzLnBhdXNlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMud29ybGRzT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhdXNlLXNldHRpbmdzJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zZXR0aW5nc1JldHVyblRvID0gJ3BhdXNlJztcbiAgICAgIHRoaXMuc3luY1NldHRpbmdzU2xpZGVycygpO1xuICAgICAgdGhpcy5wYXVzZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnNldHRpbmdzT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW1haW4tbWVudScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuaGlkZUFsbE1vZGFscygpO1xuICAgICAgdGhpcy5nYW1lLnJldHVyblRvVGl0bGUoKTtcbiAgICB9KTtcblxuICAgIC8vIEVuZCBvdmVybGF5XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lbmQtcHJpbWFyeScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuaGlkZUFsbE1vZGFscygpO1xuICAgICAgaWYgKHRoaXMuZ2FtZS5zY3JlZW4gPT09ICd2aWN0b3J5Jykge1xuICAgICAgICB0aGlzLmdhbWUuc3RhcnRXb3JsZCgwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZ2FtZS5yZXN0YXJ0Q3VycmVudFdvcmxkKCk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lbmQtbWVudScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuaGlkZUFsbE1vZGFscygpO1xuICAgICAgdGhpcy5nYW1lLnJldHVyblRvVGl0bGUoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEdhbWVFdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5nYW1lLm9uKCdodWQnLCAoc25hcDogSHVkU25hcHNob3QpID0+IHRoaXMudXBkYXRlSHVkKHNuYXApKTtcbiAgICB0aGlzLmdhbWUub24oJ3RvYXN0JywgKG1zZzogc3RyaW5nKSA9PiB0aGlzLnNob3dUb2FzdChtc2cpKTtcbiAgICB0aGlzLmdhbWUub24oJ2dhbWVvdmVyJywgKGluZm86IHsgdmljdG9yeTogYm9vbGVhbjsgc2NvcmU6IG51bWJlcjsgY29pbnM6IG51bWJlcjsgcnVuZXN0b25lczogbnVtYmVyIH0pID0+IHtcbiAgICAgIGNvbnN0IHRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpITtcbiAgICAgIGNvbnN0IGRlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWRlc2MnKSE7XG4gICAgICBjb25zdCBzdGF0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3RhdHMnKSE7XG4gICAgICBjb25zdCBwcmltYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lbmQtcHJpbWFyeScpITtcblxuICAgICAgaWYgKGluZm8udmljdG9yeSkge1xuICAgICAgICB0aXRsZS50ZXh0Q29udGVudCA9ICdSZWFsbSBSZXN0b3JlZCEnO1xuICAgICAgICBkZXNjLnRleHRDb250ZW50ID0gJ1lvdSB2YW5xdWlzaGVkIHRoZSBFY2xpcHNlIFNvdmVyZWlnbiBhbmQgcmV1bml0ZWQgbGlnaHQgYW5kIHNoYWRvdyBhY3Jvc3MgYWxsIGZpdmUgd29ybGRzLic7XG4gICAgICAgIHByaW1hcnkudGV4dENvbnRlbnQgPSAnUGxheSBBZ2Fpbic7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aXRsZS50ZXh0Q29udGVudCA9ICdGYWxsZW4gaW4gU2hhZG93JztcbiAgICAgICAgZGVzYy50ZXh0Q29udGVudCA9ICdZb3VyIHNoYWRvdyBmYWRlZCBpbnRvIHRoZSBhYnlzcywgeWV0IHRoZSB0ZXRoZXIgZW5kdXJlcy4gUmlzZSBhZ2FpbiBhdCB0aGUgc3RhcnQgb2YgdGhpcyByZWFsbS4nO1xuICAgICAgICBwcmltYXJ5LnRleHRDb250ZW50ID0gJ1JldHJ5IFJlYWxtJztcbiAgICAgIH1cbiAgICAgIHN0YXRzLmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cInN0YXQtY2hpcFwiPlNjb3JlOiAke2luZm8uc2NvcmV9PC9zcGFuPjxzcGFuIGNsYXNzPVwic3RhdC1jaGlwXCI+Q29pbnM6ICR7aW5mby5jb2luc308L3NwYW4+PHNwYW4gY2xhc3M9XCJzdGF0LWNoaXBcIj5SdW5lczogJHtpbmZvLnJ1bmVzdG9uZXN9PC9zcGFuPmA7XG4gICAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcldvcmxkR3JpZCgpOiB2b2lkIHtcbiAgICBjb25zdCBncmlkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3dvcmxkLWdyaWQnKSE7XG4gICAgZ3JpZC5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IGx2bCBvZiBMRVZFTFMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnd29ybGQtY2FyZCc7XG4gICAgICAvLyBBbGxvdyBqdW1waW5nIGRpcmVjdGx5IGludG8gVHV0b3JpYWwgKyBXb3JsZCAxICsgYW55IHVubG9ja2VkIHdvcmxkIChhbGwgd29ybGRzIHBsYXlhYmxlIGZyb20gc2VsZWN0IGlmIHVubG9ja2VkLCBwbHVzIHR1dG9yaWFsICYgZm9yZXN0IGFsd2F5cyBvcGVuKVxuICAgICAgY29uc3QgdW5sb2NrZWQgPSBsdmwuaW5kZXggPD0gTWF0aC5tYXgoMSwgdGhpcy5nYW1lLnNhdmUudW5sb2NrZWRXb3JsZCk7XG4gICAgICBjb25zdCBjbGVhcmVkID0gdGhpcy5nYW1lLnNhdmUuY29tcGxldGVkV29ybGRzLmluY2x1ZGVzKGx2bC5pbmRleCk7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYFxuICAgICAgICA8c3BhbiBjbGFzcz1cIndvcmxkLWNhcmQtbnVtXCI+JHtsdmwuc3VidGl0bGV9JHtjbGVhcmVkID8gJyBcdTAwQjcgQ2xlYXJlZCcgOiAnJ308L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwid29ybGQtY2FyZC1uYW1lXCI+JHtsdmwubmFtZX08L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwid29ybGQtY2FyZC1kZXNjXCI+JHtsdmwuZGVzY3JpcHRpb259PC9zcGFuPlxuICAgICAgYDtcbiAgICAgIGlmICghdW5sb2NrZWQpIHtcbiAgICAgICAgYnRuLmlubmVySFRNTCArPSBgPHNwYW4gY2xhc3M9XCJ3b3JsZC1jYXJkLW51bVwiIHN0eWxlPVwiY29sb3I6I2E4OWVjMDttYXJnaW4tdG9wOjRweDtcIj5VbmxvY2sgYnkgY2xlYXJpbmcgcHJpb3IgcmVhbG0gKG9yIGNsaWNrIHRvIGV4cGxvcmUpPC9zcGFuPmA7XG4gICAgICB9XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuaGlkZUFsbE1vZGFscygpO1xuICAgICAgICB0aGlzLmdhbWUuc3RhcnRXb3JsZChsdmwuaW5kZXgpO1xuICAgICAgfSk7XG4gICAgICBncmlkLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBoaWRlQWxsTW9kYWxzKCk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMud29ybGRzT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnNldHRpbmdzT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnBhdXNlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUh1ZChzbmFwOiBIdWRTbmFwc2hvdCk6IHZvaWQge1xuICAgIC8vIFNjcmVlbiB2aXNpYmlsaXR5XG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLmh1ZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIGlmICh0aGlzLndvcmxkc092ZXJsYXkuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSAmJiB0aGlzLnNldHRpbmdzT3ZlcmxheS5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSB7XG4gICAgICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgfVxuICAgICAgdGhpcy5wYXVzZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5odWQuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG5cbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICdwYXVzZWQnKSB7XG4gICAgICBpZiAodGhpcy53b3JsZHNPdmVybGF5LmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykgJiYgdGhpcy5zZXR0aW5nc092ZXJsYXkuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgICB0aGlzLnBhdXNlT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5wYXVzZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gQmFycyAmIENvdW50ZXJzXG4gICAgdGhpcy5ocFRleHQudGV4dENvbnRlbnQgPSBgJHtzbmFwLmhlYWx0aH0gLyAke3NuYXAubWF4SGVhbHRofWA7XG4gICAgdGhpcy5ocEZpbGwuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIChzbmFwLmhlYWx0aCAvIHNuYXAubWF4SGVhbHRoKSAqIDEwMCkpfSVgO1xuXG4gICAgdGhpcy50ZXRoZXJUZXh0LnRleHRDb250ZW50ID0gYCR7c25hcC50ZXRoZXJEaXN0YW5jZS50b0ZpeGVkKDEpfSAvICR7c25hcC5tYXhUZXRoZXIudG9GaXhlZCgxKX1tYDtcbiAgICB0aGlzLnRldGhlckZpbGwuc3R5bGUud2lkdGggPSBgJHtNYXRoLnJvdW5kKHNuYXAudGV0aGVyVGVuc2lvbiAqIDEwMCl9JWA7XG4gICAgdGhpcy50ZXRoZXJGaWxsLnN0eWxlLmJhY2tncm91bmQgPVxuICAgICAgc25hcC50ZXRoZXJUZW5zaW9uID4gMC43NVxuICAgICAgICA/ICdsaW5lYXItZ3JhZGllbnQoOTBkZWcsICNmZjViNmUsICNmZmIzNDcpJ1xuICAgICAgICA6ICdsaW5lYXItZ3JhZGllbnQoOTBkZWcsICMzZmQ5ZmYsICNhODZiZmYpJztcblxuICAgIHRoaXMuY29pbnNWYWwudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5jb2lucyk7XG4gICAgdGhpcy5rZXlzVmFsLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAua2V5cyk7XG4gICAgdGhpcy5ydW5lc1ZhbC50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLnJ1bmVzdG9uZXMpO1xuICAgIHRoaXMud29ybGRUaXRsZS50ZXh0Q29udGVudCA9IHNuYXAud29ybGROYW1lO1xuICAgIHRoaXMub2JqZWN0aXZlVGV4dC50ZXh0Q29udGVudCA9IHNuYXAub2JqZWN0aXZlO1xuXG4gICAgLy8gQm9zcyBiYXJcbiAgICBpZiAoc25hcC5ib3NzICYmIHNuYXAuYm9zcy5hY3RpdmUpIHtcbiAgICAgIHRoaXMuYm9zc0JhcldyYXAuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICBjb25zdCBwaGFzZU51bSA9IHNuYXAuYm9zcy5waGFzZSA9PT0gMiA/ICdJSScgOiAnSSc7XG4gICAgICB0aGlzLmJvc3NOYW1lLnRleHRDb250ZW50ID0gYCR7c25hcC5ib3NzLm5hbWV9IFx1MDBCNyBQaGFzZSAke3BoYXNlTnVtfWA7XG4gICAgICB0aGlzLmJvc3NGaWxsLnN0eWxlLndpZHRoID0gYCR7TWF0aC5tYXgoMCwgKHNuYXAuYm9zcy5ocCAvIHNuYXAuYm9zcy5tYXhIcCkgKiAxMDApfSVgO1xuXG4gICAgICBjb25zdCBzdGF0dXNFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib3NzLXN0YXR1cycpO1xuICAgICAgaWYgKHNuYXAuYm9zcy5zaWdpbHNSZXF1aXJlZCA+IDApIHtcbiAgICAgICAgaWYgKHNuYXAuYm9zcy5zaGllbGRVcCkge1xuICAgICAgICAgIHRoaXMuYm9zc0ZpbGwuY2xhc3NMaXN0LnJlbW92ZSgndnVsbmVyYWJsZScpO1xuICAgICAgICAgIGlmIChzdGF0dXNFbCkge1xuICAgICAgICAgICAgc3RhdHVzRWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJywgJ3Z1bG5lcmFibGUnKTtcbiAgICAgICAgICAgIHN0YXR1c0VsLnRleHRDb250ZW50ID0gYFNoaWVsZGVkIFx1MDBCNyBTaWdpbHMgJHtzbmFwLmJvc3Muc2lnaWxzTGl0fS8ke3NuYXAuYm9zcy5zaWdpbHNSZXF1aXJlZH1gO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmJvc3NGaWxsLmNsYXNzTGlzdC5hZGQoJ3Z1bG5lcmFibGUnKTtcbiAgICAgICAgICBpZiAoc3RhdHVzRWwpIHtcbiAgICAgICAgICAgIHN0YXR1c0VsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgICAgICAgc3RhdHVzRWwuY2xhc3NMaXN0LmFkZCgndnVsbmVyYWJsZScpO1xuICAgICAgICAgICAgc3RhdHVzRWwudGV4dENvbnRlbnQgPSBgQ29yZSBFeHBvc2VkIFx1MDBCNyAke3NuYXAuYm9zcy52dWxuZXJhYmxlVGltZXIudG9GaXhlZCgxKX1zYDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuYm9zc0ZpbGwuY2xhc3NMaXN0LmFkZCgndnVsbmVyYWJsZScpO1xuICAgICAgICBpZiAoc3RhdHVzRWwpIHN0YXR1c0VsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJvc3NCYXJXcmFwLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIE1vZGUgYmFkZ2UgJiBBYmlsaXR5IGJ1dHRvbnNcbiAgICBpZiAoc25hcC5jb250cm9sbGluZyA9PT0gJ3NoYWRvdycgJiYgc25hcC5zaGFkb3dEZXRhY2hlZCkge1xuICAgICAgdGhpcy5tb2RlQmFkZ2UudGV4dENvbnRlbnQgPSAnU2hhZG93IEZvcm0nO1xuICAgICAgdGhpcy5tb2RlQmFkZ2UuY2xhc3NMaXN0LmFkZCgnc2hhZG93LW1vZGUnKTtcbiAgICAgIHRoaXMuYWJTd2l0Y2guY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubW9kZUJhZGdlLnRleHRDb250ZW50ID0gc25hcC5zaGFkb3dBbmNob3JlZCA/ICdXYW5kZXJlciAoQW5jaG9yZWQpJyA6ICdXYW5kZXJlcic7XG4gICAgICB0aGlzLm1vZGVCYWRnZS5jbGFzc0xpc3QucmVtb3ZlKCdzaGFkb3ctbW9kZScpO1xuICAgICAgdGhpcy5hYlN3aXRjaC5jbGFzc0xpc3QucmVtb3ZlKCdhY3RpdmUnKTtcbiAgICB9XG5cbiAgICBpZiAoc25hcC5zdHJpa2VDb29sZG93biA+IDAuMDUpIHtcbiAgICAgIHRoaXMuY2RTdHJpa2UudGV4dENvbnRlbnQgPSBzbmFwLnN0cmlrZUNvb2xkb3duLnRvRml4ZWQoMSk7XG4gICAgICB0aGlzLmNkU3RyaWtlLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNkU3RyaWtlLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIGlmIChzbmFwLmFuY2hvclVubG9ja2VkKSB7XG4gICAgICB0aGlzLmFiQW5jaG9yLmNsYXNzTGlzdC5yZW1vdmUoJ2xvY2tlZCcpO1xuICAgICAgdGhpcy5hYkFuY2hvci5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLnNoYWRvd0FuY2hvcmVkKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hYkFuY2hvci5jbGFzc0xpc3QuYWRkKCdsb2NrZWQnKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNob3dUb2FzdChtc2c6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMudG9hc3RCYW5uZXIudGV4dENvbnRlbnQgPSBtc2c7XG4gICAgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lciAhPT0gbnVsbCkgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZXIpO1xuICAgIHRoaXMudG9hc3RUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMudG9hc3RCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIH0sIDM2MDApO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQXNzZXRCYW5rIH0gZnJvbSAnLi9hc3NldHMnO1xuaW1wb3J0IHsgQXVkaW9FbmdpbmUgfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IFNoYWRvd1N3aXRjaEdhbWUgfSBmcm9tICcuL2dhbWUnO1xuaW1wb3J0IHsgVUlDb250cm9sbGVyIH0gZnJvbSAnLi91aSc7XG5pbXBvcnQgeyBsb2FkU2F2ZSwgcmVnaXN0ZXJBdXRvU2F2ZSB9IGZyb20gJy4vcGxhdGZvcm0nO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lLWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50IHwgbnVsbDtcbiAgaWYgKCFjYW52YXMpIHRocm93IG5ldyBFcnJvcignTWlzc2luZyAjZ2FtZS1jYW52YXMnKTtcblxuICBjb25zdCBbc2F2ZSwgYXNzZXRzXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcbiAgICBsb2FkU2F2ZSgpLFxuICAgIChhc3luYyAoKSA9PiB7XG4gICAgICBjb25zdCBiYW5rID0gbmV3IEFzc2V0QmFuaygpO1xuICAgICAgYXdhaXQgYmFuay5sb2FkQWxsKDQpO1xuICAgICAgcmV0dXJuIGJhbms7XG4gICAgfSkoKSxcbiAgXSk7XG5cbiAgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW9FbmdpbmUoKTtcbiAgYXVkaW8uc2V0U2V0dGluZ3Moc2F2ZS5zZXR0aW5ncy5tdXNpY1ZvbHVtZSwgc2F2ZS5zZXR0aW5ncy5zZnhWb2x1bWUsIHNhdmUuc2V0dGluZ3MubXV0ZWQpO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgU2hhZG93U3dpdGNoR2FtZShjYW52YXMsIGFzc2V0cywgYXVkaW8sIHNhdmUpO1xuICBuZXcgVUlDb250cm9sbGVyKGdhbWUsIGF1ZGlvKTtcblxuICByZWdpc3RlckF1dG9TYXZlKCgpID0+IGdhbWUuc2F2ZSk7XG4gIGdhbWUuc3RhcnRMb29wKCk7XG59XG5cbmJvb3RzdHJhcCgpLmNhdGNoKChlcnIpID0+IHtcbiAgY29uc29sZS5lcnJvcignU2hhZG93IFN3aXRjaCBib290c3RyYXAgZmFpbGVkOicsIGVycik7XG59KTtcbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUE7QUFFQSxRQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFFBQ0ksU0FBUztBQVNiLGFBQVMsU0FBUztBQUFBLElBQUM7QUFTbkIsUUFBSSxPQUFPLFFBQVE7QUFDakIsYUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxVQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsSUFDeEM7QUFXQSxhQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsV0FBSyxLQUFLO0FBQ1YsV0FBSyxVQUFVO0FBQ2YsV0FBSyxPQUFPLFFBQVE7QUFBQSxJQUN0QjtBQWFBLGFBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsVUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixjQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxNQUN2RDtBQUVBLFVBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxXQUFXLFNBQVMsSUFBSSxHQUM5QyxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFVBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFHLFNBQVEsUUFBUSxHQUFHLElBQUksVUFBVSxRQUFRO0FBQUEsZUFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFBQVE7QUFBQSxVQUNoRSxTQUFRLFFBQVEsR0FBRyxJQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsR0FBRyxRQUFRO0FBRTNELGFBQU87QUFBQSxJQUNUO0FBU0EsYUFBUyxXQUFXLFNBQVMsS0FBSztBQUNoQyxVQUFJLEVBQUUsUUFBUSxpQkFBaUIsRUFBRyxTQUFRLFVBQVUsSUFBSSxPQUFPO0FBQUEsVUFDMUQsUUFBTyxRQUFRLFFBQVEsR0FBRztBQUFBLElBQ2pDO0FBU0EsYUFBU0EsZ0JBQWU7QUFDdEIsV0FBSyxVQUFVLElBQUksT0FBTztBQUMxQixXQUFLLGVBQWU7QUFBQSxJQUN0QjtBQVNBLElBQUFBLGNBQWEsVUFBVSxhQUFhLFNBQVMsYUFBYTtBQUN4RCxVQUFJLFFBQVEsQ0FBQyxHQUNULFFBQ0E7QUFFSixVQUFJLEtBQUssaUJBQWlCLEVBQUcsUUFBTztBQUVwQyxXQUFLLFFBQVMsU0FBUyxLQUFLLFNBQVU7QUFDcEMsWUFBSSxJQUFJLEtBQUssUUFBUSxJQUFJLEVBQUcsT0FBTSxLQUFLLFNBQVMsS0FBSyxNQUFNLENBQUMsSUFBSSxJQUFJO0FBQUEsTUFDdEU7QUFFQSxVQUFJLE9BQU8sdUJBQXVCO0FBQ2hDLGVBQU8sTUFBTSxPQUFPLE9BQU8sc0JBQXNCLE1BQU0sQ0FBQztBQUFBLE1BQzFEO0FBRUEsYUFBTztBQUFBLElBQ1Q7QUFTQSxJQUFBQSxjQUFhLFVBQVUsWUFBWSxTQUFTLFVBQVUsT0FBTztBQUMzRCxVQUFJLE1BQU0sU0FBUyxTQUFTLFFBQVEsT0FDaEMsV0FBVyxLQUFLLFFBQVEsR0FBRztBQUUvQixVQUFJLENBQUMsU0FBVSxRQUFPLENBQUM7QUFDdkIsVUFBSSxTQUFTLEdBQUksUUFBTyxDQUFDLFNBQVMsRUFBRTtBQUVwQyxlQUFTLElBQUksR0FBRyxJQUFJLFNBQVMsUUFBUSxLQUFLLElBQUksTUFBTSxDQUFDLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDbEUsV0FBRyxDQUFDLElBQUksU0FBUyxDQUFDLEVBQUU7QUFBQSxNQUN0QjtBQUVBLGFBQU87QUFBQSxJQUNUO0FBU0EsSUFBQUEsY0FBYSxVQUFVLGdCQUFnQixTQUFTLGNBQWMsT0FBTztBQUNuRSxVQUFJLE1BQU0sU0FBUyxTQUFTLFFBQVEsT0FDaEMsWUFBWSxLQUFLLFFBQVEsR0FBRztBQUVoQyxVQUFJLENBQUMsVUFBVyxRQUFPO0FBQ3ZCLFVBQUksVUFBVSxHQUFJLFFBQU87QUFDekIsYUFBTyxVQUFVO0FBQUEsSUFDbkI7QUFTQSxJQUFBQSxjQUFhLFVBQVUsT0FBTyxTQUFTLEtBQUssT0FBTyxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7QUFDckUsVUFBSSxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFVBQUksQ0FBQyxLQUFLLFFBQVEsR0FBRyxFQUFHLFFBQU87QUFFL0IsVUFBSSxZQUFZLEtBQUssUUFBUSxHQUFHLEdBQzVCLE1BQU0sVUFBVSxRQUNoQixNQUNBO0FBRUosVUFBSSxVQUFVLElBQUk7QUFDaEIsWUFBSSxVQUFVLEtBQU0sTUFBSyxlQUFlLE9BQU8sVUFBVSxJQUFJLFFBQVcsSUFBSTtBQUU1RSxnQkFBUSxLQUFLO0FBQUEsVUFDWCxLQUFLO0FBQUcsbUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxPQUFPLEdBQUc7QUFBQSxVQUNyRCxLQUFLO0FBQUcsbUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLEVBQUUsR0FBRztBQUFBLFVBQ3pELEtBQUs7QUFBRyxtQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxFQUFFLEdBQUc7QUFBQSxVQUM3RCxLQUFLO0FBQUcsbUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLElBQUksSUFBSSxFQUFFLEdBQUc7QUFBQSxVQUNqRSxLQUFLO0FBQUcsbUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLElBQUksSUFBSSxJQUFJLEVBQUUsR0FBRztBQUFBLFVBQ3JFLEtBQUs7QUFBRyxtQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxJQUFJLElBQUksSUFBSSxFQUFFLEdBQUc7QUFBQSxRQUMzRTtBQUVBLGFBQUssSUFBSSxHQUFHLE9BQU8sSUFBSSxNQUFNLE1BQUssQ0FBQyxHQUFHLElBQUksS0FBSyxLQUFLO0FBQ2xELGVBQUssSUFBSSxDQUFDLElBQUksVUFBVSxDQUFDO0FBQUEsUUFDM0I7QUFFQSxrQkFBVSxHQUFHLE1BQU0sVUFBVSxTQUFTLElBQUk7QUFBQSxNQUM1QyxPQUFPO0FBQ0wsWUFBSSxTQUFTLFVBQVUsUUFDbkI7QUFFSixhQUFLLElBQUksR0FBRyxJQUFJLFFBQVEsS0FBSztBQUMzQixjQUFJLFVBQVUsQ0FBQyxFQUFFLEtBQU0sTUFBSyxlQUFlLE9BQU8sVUFBVSxDQUFDLEVBQUUsSUFBSSxRQUFXLElBQUk7QUFFbEYsa0JBQVEsS0FBSztBQUFBLFlBQ1gsS0FBSztBQUFHLHdCQUFVLENBQUMsRUFBRSxHQUFHLEtBQUssVUFBVSxDQUFDLEVBQUUsT0FBTztBQUFHO0FBQUEsWUFDcEQsS0FBSztBQUFHLHdCQUFVLENBQUMsRUFBRSxHQUFHLEtBQUssVUFBVSxDQUFDLEVBQUUsU0FBUyxFQUFFO0FBQUc7QUFBQSxZQUN4RCxLQUFLO0FBQUcsd0JBQVUsQ0FBQyxFQUFFLEdBQUcsS0FBSyxVQUFVLENBQUMsRUFBRSxTQUFTLElBQUksRUFBRTtBQUFHO0FBQUEsWUFDNUQsS0FBSztBQUFHLHdCQUFVLENBQUMsRUFBRSxHQUFHLEtBQUssVUFBVSxDQUFDLEVBQUUsU0FBUyxJQUFJLElBQUksRUFBRTtBQUFHO0FBQUEsWUFDaEU7QUFDRSxrQkFBSSxDQUFDLEtBQU0sTUFBSyxJQUFJLEdBQUcsT0FBTyxJQUFJLE1BQU0sTUFBSyxDQUFDLEdBQUcsSUFBSSxLQUFLLEtBQUs7QUFDN0QscUJBQUssSUFBSSxDQUFDLElBQUksVUFBVSxDQUFDO0FBQUEsY0FDM0I7QUFFQSx3QkFBVSxDQUFDLEVBQUUsR0FBRyxNQUFNLFVBQVUsQ0FBQyxFQUFFLFNBQVMsSUFBSTtBQUFBLFVBQ3BEO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFFQSxhQUFPO0FBQUEsSUFDVDtBQVdBLElBQUFBLGNBQWEsVUFBVSxLQUFLLFNBQVMsR0FBRyxPQUFPLElBQUksU0FBUztBQUMxRCxhQUFPLFlBQVksTUFBTSxPQUFPLElBQUksU0FBUyxLQUFLO0FBQUEsSUFDcEQ7QUFXQSxJQUFBQSxjQUFhLFVBQVUsT0FBTyxTQUFTLEtBQUssT0FBTyxJQUFJLFNBQVM7QUFDOUQsYUFBTyxZQUFZLE1BQU0sT0FBTyxJQUFJLFNBQVMsSUFBSTtBQUFBLElBQ25EO0FBWUEsSUFBQUEsY0FBYSxVQUFVLGlCQUFpQixTQUFTLGVBQWUsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN4RixVQUFJLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsVUFBSSxDQUFDLEtBQUssUUFBUSxHQUFHLEVBQUcsUUFBTztBQUMvQixVQUFJLENBQUMsSUFBSTtBQUNQLG1CQUFXLE1BQU0sR0FBRztBQUNwQixlQUFPO0FBQUEsTUFDVDtBQUVBLFVBQUksWUFBWSxLQUFLLFFBQVEsR0FBRztBQUVoQyxVQUFJLFVBQVUsSUFBSTtBQUNoQixZQUNFLFVBQVUsT0FBTyxPQUNoQixDQUFDLFFBQVEsVUFBVSxVQUNuQixDQUFDLFdBQVcsVUFBVSxZQUFZLFVBQ25DO0FBQ0EscUJBQVcsTUFBTSxHQUFHO0FBQUEsUUFDdEI7QUFBQSxNQUNGLE9BQU87QUFDTCxpQkFBUyxJQUFJLEdBQUcsU0FBUyxDQUFDLEdBQUcsU0FBUyxVQUFVLFFBQVEsSUFBSSxRQUFRLEtBQUs7QUFDdkUsY0FDRSxVQUFVLENBQUMsRUFBRSxPQUFPLE1BQ25CLFFBQVEsQ0FBQyxVQUFVLENBQUMsRUFBRSxRQUN0QixXQUFXLFVBQVUsQ0FBQyxFQUFFLFlBQVksU0FDckM7QUFDQSxtQkFBTyxLQUFLLFVBQVUsQ0FBQyxDQUFDO0FBQUEsVUFDMUI7QUFBQSxRQUNGO0FBS0EsWUFBSSxPQUFPLE9BQVEsTUFBSyxRQUFRLEdBQUcsSUFBSSxPQUFPLFdBQVcsSUFBSSxPQUFPLENBQUMsSUFBSTtBQUFBLFlBQ3BFLFlBQVcsTUFBTSxHQUFHO0FBQUEsTUFDM0I7QUFFQSxhQUFPO0FBQUEsSUFDVDtBQVNBLElBQUFBLGNBQWEsVUFBVSxxQkFBcUIsU0FBUyxtQkFBbUIsT0FBTztBQUM3RSxVQUFJO0FBRUosVUFBSSxPQUFPO0FBQ1QsY0FBTSxTQUFTLFNBQVMsUUFBUTtBQUNoQyxZQUFJLEtBQUssUUFBUSxHQUFHLEVBQUcsWUFBVyxNQUFNLEdBQUc7QUFBQSxNQUM3QyxPQUFPO0FBQ0wsYUFBSyxVQUFVLElBQUksT0FBTztBQUMxQixhQUFLLGVBQWU7QUFBQSxNQUN0QjtBQUVBLGFBQU87QUFBQSxJQUNUO0FBS0EsSUFBQUEsY0FBYSxVQUFVLE1BQU1BLGNBQWEsVUFBVTtBQUNwRCxJQUFBQSxjQUFhLFVBQVUsY0FBY0EsY0FBYSxVQUFVO0FBSzVELElBQUFBLGNBQWEsV0FBVztBQUt4QixJQUFBQSxjQUFhLGVBQWVBO0FBSzVCLFFBQUksZ0JBQWdCLE9BQU8sUUFBUTtBQUNqQyxhQUFPLFVBQVVBO0FBQUEsSUFDbkI7QUFBQTtBQUFBOzs7QUMvVUEsWUFBWSxXQUFXO0FBQ3ZCLFNBQVMsa0JBQWtCO0FBYzNCLElBQU0sY0FBd0M7QUFBQSxFQUM1QyxVQUFVO0FBQUEsRUFDVixhQUFhO0FBQUEsRUFDYixTQUFTO0FBQUEsRUFDVCxnQkFBZ0I7QUFBQSxFQUNoQixzQkFBc0I7QUFBQSxFQUN0QixXQUFXO0FBQUEsRUFDWCxZQUFZO0FBQUEsRUFDWixjQUFjO0FBQ2hCO0FBRUEsSUFBTSxnQkFBNEM7QUFBQSxFQUNoRCxRQUFRO0FBQUEsRUFDUixRQUFRO0FBQUEsRUFDUixRQUFRO0FBQUEsRUFDUixTQUFTO0FBQ1g7QUFFTyxJQUFNLFlBQU4sTUFBZ0I7QUFBQSxFQUNiLFNBQVMsb0JBQUksSUFBMkI7QUFBQSxFQUN4QyxXQUFXLG9CQUFJLElBQStCO0FBQUEsRUFDOUMsU0FBUztBQUFBLEVBRWpCLE1BQU0sUUFBUSxnQkFBZ0IsR0FBa0I7QUFDOUMsUUFBSSxLQUFLLE9BQVE7QUFDakIsVUFBTSxhQUFhLElBQUksV0FBVztBQUNsQyxVQUFNLFlBQVksSUFBVSxvQkFBYztBQUUxQyxVQUFNLGdCQUFpQixPQUFPLFFBQVEsV0FBVyxFQUEyQjtBQUFBLE1BQzFFLE9BQU8sQ0FBQyxLQUFLLEdBQUcsTUFBTTtBQUNwQixZQUFJO0FBQ0YsZ0JBQU0sT0FBTyxNQUFNLFdBQVcsVUFBVSxHQUFHO0FBQzNDLGdCQUFNLE9BQU8sS0FBSztBQUNsQixlQUFLLFNBQVMsQ0FBQyxRQUFRO0FBQ3JCLGdCQUFLLElBQW1CLFFBQVE7QUFDOUIsb0JBQU0sT0FBTztBQUNiLG1CQUFLLGFBQWE7QUFDbEIsbUJBQUssZ0JBQWdCO0FBQUEsWUFDdkI7QUFBQSxVQUNGLENBQUM7QUFFRCxnQkFBTSxNQUFNLElBQVUsV0FBSyxFQUFFLGNBQWMsSUFBSTtBQUMvQyxjQUFJLE9BQU8sU0FBUyxJQUFJLElBQUksQ0FBQyxHQUFHO0FBQzlCLGlCQUFLLFNBQVMsS0FBSyxJQUFJLElBQUk7QUFBQSxVQUM3QjtBQUNBLGdCQUFNLFVBQVUsSUFBVSxZQUFNO0FBQ2hDLGtCQUFRLElBQUksSUFBSTtBQUNoQixlQUFLLE9BQU8sSUFBSSxLQUFLLE9BQU87QUFBQSxRQUM5QixTQUFTLEtBQUs7QUFDWixrQkFBUSxLQUFLLHdCQUF3QixHQUFHLEtBQUssR0FBRztBQUFBLFFBQ2xEO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSxVQUFNLGNBQWUsT0FBTyxRQUFRLGFBQWEsRUFBNkI7QUFBQSxNQUM1RSxPQUFPLENBQUMsS0FBSyxHQUFHLE1BQU07QUFDcEIsWUFBSTtBQUNGLGdCQUFNLE1BQU0sTUFBTSxVQUFVLFVBQVUsR0FBRztBQUN6QyxjQUFJLGFBQW1CO0FBQ3ZCLGNBQUksUUFBYztBQUNsQixjQUFJLFFBQWM7QUFDbEIsY0FBSSxhQUFhO0FBQ2pCLGVBQUssU0FBUyxJQUFJLEtBQUssR0FBRztBQUFBLFFBQzVCLFNBQVMsS0FBSztBQUNaLGtCQUFRLEtBQUssMEJBQTBCLEdBQUcsS0FBSyxHQUFHO0FBQUEsUUFDcEQ7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUVBLFVBQU0sUUFBUSxJQUFJLENBQUMsR0FBRyxlQUFlLEdBQUcsV0FBVyxDQUFDO0FBQ3BELFNBQUssU0FBUztBQUFBLEVBQ2hCO0FBQUEsRUFFQSxXQUFXLEtBQWUsUUFBUSxHQUFnQjtBQUNoRCxVQUFNLE1BQU0sS0FBSyxPQUFPLElBQUksR0FBRztBQUMvQixRQUFJLENBQUMsS0FBSztBQUVSLFlBQU0sSUFBSSxJQUFVLFlBQU07QUFDMUIsWUFBTSxJQUFJLElBQVU7QUFBQSxRQUNsQixJQUFVLHNCQUFnQixNQUFNLEdBQUssR0FBRyxFQUFFO0FBQUEsUUFDMUMsSUFBVSwyQkFBcUIsRUFBRSxPQUFPLFNBQVUsV0FBVyxJQUFJLENBQUM7QUFBQSxNQUNwRTtBQUNBLFFBQUUsU0FBUyxJQUFJO0FBQ2YsUUFBRSxhQUFhO0FBQ2YsUUFBRSxJQUFJLENBQUM7QUFDUCxRQUFFLE1BQU0sVUFBVSxLQUFLO0FBQ3ZCLGFBQU87QUFBQSxJQUNUO0FBQ0EsVUFBTSxRQUFRLElBQUksTUFBTSxJQUFJO0FBRTVCLFVBQU0sU0FBUyxDQUFDLFFBQVE7QUFDdEIsVUFBSyxJQUFtQixRQUFRO0FBQzlCLGNBQU0sT0FBTztBQUNiLFlBQUksTUFBTSxRQUFRLEtBQUssUUFBUSxHQUFHO0FBQ2hDLGVBQUssV0FBVyxLQUFLLFNBQVMsSUFBSSxDQUFDLE1BQU0sRUFBRSxNQUFNLENBQUM7QUFBQSxRQUNwRCxXQUFXLEtBQUssVUFBVTtBQUN4QixlQUFLLFdBQVcsS0FBSyxTQUFTLE1BQU07QUFBQSxRQUN0QztBQUFBLE1BQ0Y7QUFBQSxJQUNGLENBQUM7QUFDRCxVQUFNLE1BQU0sVUFBVSxLQUFLO0FBQzNCLFdBQU87QUFBQSxFQUNUO0FBQUEsRUFFQSxXQUFXLEtBQWlCLFVBQVUsR0FBRyxVQUFVLEdBQXlCO0FBQzFFLFVBQU0sT0FBTyxLQUFLLFNBQVMsSUFBSSxHQUFHO0FBQ2xDLFFBQUksQ0FBQyxLQUFNLFFBQU87QUFDbEIsVUFBTSxJQUFJLEtBQUssTUFBTTtBQUNyQixNQUFFLGNBQWM7QUFDaEIsTUFBRSxPQUFPLElBQUksU0FBUyxPQUFPO0FBQzdCLE1BQUUsUUFBYztBQUNoQixNQUFFLFFBQWM7QUFDaEIsTUFBRSxhQUFtQjtBQUNyQixXQUFPO0FBQUEsRUFDVDtBQUNGOzs7QUNuSEEsSUFBTSxZQUFxQztBQUFBLEVBQ3pDLE1BQU07QUFBQSxFQUNOLE1BQU07QUFBQSxFQUNOLGVBQWU7QUFBQSxFQUNmLFFBQVE7QUFBQSxFQUNSLE1BQU07QUFBQSxFQUNOLFFBQVE7QUFBQSxFQUNSLE1BQU07QUFBQSxFQUNOLFdBQVc7QUFBQSxFQUNYLEtBQUs7QUFBQSxFQUNMLFNBQVM7QUFBQSxFQUNULGNBQWM7QUFBQSxFQUNkLGNBQWM7QUFBQSxFQUNkLGVBQWU7QUFDakI7QUFFTyxJQUFNLGNBQU4sTUFBa0I7QUFBQSxFQUNmLE1BQTJCO0FBQUEsRUFDM0IsVUFBMkI7QUFBQSxFQUMzQixVQUFVLG9CQUFJLElBQTBCO0FBQUEsRUFDeEMsUUFBaUM7QUFBQSxFQUNqQyxXQUFXO0FBQUEsRUFDWCxpQkFBaUI7QUFBQSxFQUV6QixjQUFjO0FBQUEsRUFDZCxZQUFZO0FBQUEsRUFDWixRQUFRO0FBQUEsRUFFUixTQUFlO0FBQ2IsUUFBSSxDQUFDLEtBQUssS0FBSztBQUNiLFlBQU0sS0FBSyxPQUFPLGdCQUFpQixPQUFrRTtBQUNyRyxVQUFJLElBQUk7QUFDTixhQUFLLE1BQU0sSUFBSSxHQUFHO0FBQ2xCLGFBQUssVUFBVSxLQUFLLElBQUksV0FBVztBQUNuQyxhQUFLLFFBQVEsUUFBUSxLQUFLLElBQUksV0FBVztBQUN6QyxhQUFLLGFBQWE7QUFBQSxNQUNwQjtBQUFBLElBQ0Y7QUFDQSxRQUFJLEtBQUssT0FBTyxLQUFLLElBQUksVUFBVSxhQUFhO0FBQzlDLFdBQUssSUFBSSxPQUFPLEVBQUUsTUFBTSxNQUFNO0FBQUEsTUFBQyxDQUFDO0FBQUEsSUFDbEM7QUFDQSxRQUFJLENBQUMsS0FBSyxPQUFPO0FBQ2YsV0FBSyxRQUFRLElBQUksTUFBTSxnQ0FBZ0M7QUFDdkQsV0FBSyxNQUFNLE9BQU87QUFDbEIsV0FBSyxNQUFNLFVBQVU7QUFDckIsV0FBSyxhQUFhO0FBQUEsSUFDcEI7QUFDQSxRQUFJLENBQUMsS0FBSyxVQUFVO0FBQ2xCLFdBQUssV0FBVztBQUNoQixXQUFLLE1BQU0sS0FBSyxFQUFFLE1BQU0sTUFBTTtBQUFBLE1BQUMsQ0FBQztBQUFBLElBQ2xDO0FBQ0EsUUFBSSxDQUFDLEtBQUssa0JBQWtCLEtBQUssS0FBSztBQUNwQyxXQUFLLGlCQUFpQjtBQUN0QixXQUFLLFdBQVc7QUFBQSxJQUNsQjtBQUFBLEVBQ0Y7QUFBQSxFQUVBLE1BQWMsYUFBNEI7QUFDeEMsUUFBSSxDQUFDLEtBQUssSUFBSztBQUNmLFVBQU0sVUFBVSxPQUFPLFFBQVEsU0FBUztBQUN4QyxVQUFNLFFBQVE7QUFBQSxNQUNaLFFBQVEsSUFBSSxPQUFPLENBQUMsTUFBTSxHQUFHLE1BQU07QUFDakMsWUFBSTtBQUNGLGdCQUFNLE9BQU8sTUFBTSxNQUFNLEdBQUc7QUFDNUIsY0FBSSxDQUFDLEtBQUssR0FBSTtBQUNkLGdCQUFNLE1BQU0sTUFBTSxLQUFLLFlBQVk7QUFDbkMsY0FBSSxLQUFLLEtBQUs7QUFDWixrQkFBTSxVQUFVLE1BQU0sS0FBSyxJQUFJLGdCQUFnQixHQUFHO0FBQ2xELGlCQUFLLFFBQVEsSUFBSSxNQUFNLE9BQU87QUFBQSxVQUNoQztBQUFBLFFBQ0YsUUFBUTtBQUFBLFFBRVI7QUFBQSxNQUNGLENBQUM7QUFBQSxJQUNIO0FBQUEsRUFDRjtBQUFBLEVBRUEsZUFBcUI7QUFDbkIsVUFBTSxPQUFPLEtBQUssUUFBUSxJQUFJLEtBQUs7QUFDbkMsVUFBTSxPQUFPLEtBQUssUUFBUSxJQUFJLEtBQUs7QUFDbkMsUUFBSSxLQUFLLE9BQU87QUFDZCxXQUFLLE1BQU0sU0FBUyxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxPQUFPLElBQUksQ0FBQztBQUFBLElBQzFEO0FBQ0EsUUFBSSxLQUFLLFdBQVcsS0FBSyxLQUFLO0FBQzVCLFdBQUssUUFBUSxLQUFLLGVBQWUsTUFBTSxLQUFLLElBQUksV0FBVztBQUFBLElBQzdEO0FBQUEsRUFDRjtBQUFBLEVBRUEsWUFBWSxhQUFxQixXQUFtQixPQUFzQjtBQUN4RSxTQUFLLGNBQWM7QUFDbkIsU0FBSyxZQUFZO0FBQ2pCLFNBQUssUUFBUTtBQUNiLFNBQUssYUFBYTtBQUFBLEVBQ3BCO0FBQUEsRUFFQSxLQUFLLE1BQWUsU0FBUyxHQUFLLGNBQWMsTUFBWTtBQUMxRCxRQUFJLEtBQUssU0FBUyxDQUFDLEtBQUssT0FBTyxDQUFDLEtBQUssUUFBUztBQUM5QyxVQUFNLE1BQU0sS0FBSyxRQUFRLElBQUksSUFBSTtBQUNqQyxRQUFJLENBQUMsSUFBSztBQUNWLFFBQUk7QUFDRixZQUFNLE1BQU0sS0FBSyxJQUFJLG1CQUFtQjtBQUN4QyxVQUFJLFNBQVM7QUFDYixVQUFJLGFBQWEsUUFBUSxLQUFLLEtBQUssT0FBTyxJQUFJLElBQUksS0FBSztBQUN2RCxZQUFNLElBQUksS0FBSyxJQUFJLFdBQVc7QUFDOUIsUUFBRSxLQUFLLFFBQVE7QUFDZixVQUFJLFFBQVEsQ0FBQztBQUNiLFFBQUUsUUFBUSxLQUFLLE9BQU87QUFDdEIsVUFBSSxNQUFNO0FBQUEsSUFDWixRQUFRO0FBQUEsSUFFUjtBQUFBLEVBQ0Y7QUFDRjs7O0FDL0hBLFlBQVlDLFlBQVc7QUFDdkIsU0FBUyxzQkFBc0I7QUFDL0IsU0FBUyxrQkFBa0I7QUFDM0IsU0FBUyx1QkFBdUI7QUFDaEMsU0FBUyxrQkFBa0I7OztBQ0ozQixtQkFBeUI7QUFHekIsSUFBTyx3QkFBUSxhQUFBQzs7O0FDRFIsSUFBTSxTQUFxQjtBQUFBO0FBQUE7QUFBQTtBQUFBLEVBSWhDO0FBQUEsSUFDRSxPQUFPO0FBQUEsSUFDUCxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPO0FBQUEsSUFDUCxhQUFhO0FBQUEsSUFDYixPQUFPLEVBQUUsR0FBRyxHQUFHLEdBQUcsS0FBSyxHQUFHLEdBQUc7QUFBQSxJQUM3QixRQUFRLEVBQUUsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLElBQUk7QUFBQSxJQUM3QixRQUFRO0FBQUEsSUFDUixXQUFXO0FBQUEsSUFDWCxVQUFVO0FBQUEsSUFDVixTQUFTO0FBQUEsSUFDVCxRQUFRO0FBQUEsSUFDUixTQUFTO0FBQUEsSUFDVCxZQUFZO0FBQUEsSUFDWixlQUFlO0FBQUEsSUFDZixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsSUFDZCxlQUFlO0FBQUEsSUFDZixXQUFXO0FBQUEsSUFDWCxlQUFlO0FBQUEsTUFDYjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsV0FBVztBQUFBO0FBQUEsTUFFVCxFQUFFLElBQUksYUFBYSxHQUFHLEdBQUcsR0FBRyxJQUFJLEdBQUcsSUFBSSxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQTtBQUFBLE1BRTFFLEVBQUUsSUFBSSxZQUFZLEdBQUcsR0FBRyxHQUFHLE1BQU0sR0FBRyxJQUFJLEdBQUcsSUFBSSxHQUFHLEtBQUssR0FBRyxHQUFHLE1BQU0sU0FBUztBQUFBO0FBQUEsTUFFNUUsRUFBRSxJQUFJLFdBQVcsR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLEtBQUssR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLElBQUksTUFBTSxTQUFTO0FBQUE7QUFBQSxNQUV6RSxFQUFFLElBQUksWUFBWSxHQUFHLElBQUksR0FBRyxJQUFJLEdBQUcsS0FBSyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQTtBQUFBLE1BRTFFLEVBQUUsSUFBSSxhQUFhLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxHQUFHLE1BQU0sYUFBYTtBQUFBO0FBQUEsTUFFcEYsRUFBRSxJQUFJLFVBQVUsR0FBRyxJQUFJLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxHQUFHLEdBQUcsS0FBSyxHQUFHLEtBQUssTUFBTSxPQUFPO0FBQUEsTUFDMUUsRUFBRSxJQUFJLFVBQVUsR0FBRyxJQUFJLEdBQUcsS0FBSyxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsS0FBSyxHQUFHLEtBQUssTUFBTSxPQUFPO0FBQUEsTUFDekUsRUFBRSxJQUFJLFVBQVUsR0FBRyxJQUFJLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsS0FBSyxHQUFHLElBQUksTUFBTSxPQUFPO0FBQUE7QUFBQSxNQUUzRSxFQUFFLElBQUksaUJBQWlCLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxPQUFPLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxLQUFLLE1BQU0sY0FBYyxXQUFXLENBQUMsU0FBUyxFQUFFO0FBQUE7QUFBQSxNQUVoSCxFQUFFLElBQUksY0FBYyxHQUFHLEdBQUcsR0FBRyxJQUFJLEdBQUcsS0FBSyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQSxNQUMzRSxFQUFFLElBQUksV0FBVyxHQUFHLEdBQUcsR0FBRyxJQUFJLEdBQUcsS0FBSyxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQSxJQUMzRTtBQUFBLElBQ0EsVUFBVTtBQUFBLE1BQ1IsRUFBRSxJQUFJLFdBQVcsR0FBRyxNQUFNLEdBQUcsR0FBRyxHQUFHLEtBQUssTUFBTSxTQUFTLE9BQU8sY0FBYztBQUFBLElBQzlFO0FBQUEsSUFDQSxjQUFjO0FBQUEsTUFDWixFQUFFLElBQUksVUFBVSxHQUFHLEdBQUcsR0FBRyxLQUFLLEdBQUcsR0FBRyxNQUFNLE9BQU87QUFBQSxNQUNqRCxFQUFFLElBQUksVUFBVSxHQUFHLEdBQUcsR0FBRyxLQUFLLEdBQUcsSUFBSSxNQUFNLE9BQU87QUFBQSxNQUNsRCxFQUFFLElBQUksVUFBVSxHQUFHLE1BQU0sR0FBRyxLQUFLLEdBQUcsS0FBSyxNQUFNLE9BQU87QUFBQSxNQUN0RCxFQUFFLElBQUksYUFBYSxHQUFHLE1BQU0sR0FBRyxHQUFHLEdBQUcsS0FBSyxNQUFNLFlBQVk7QUFBQSxNQUM1RCxFQUFFLElBQUksVUFBVSxHQUFHLEdBQUcsR0FBRyxLQUFLLEdBQUcsS0FBSyxNQUFNLE9BQU87QUFBQSxJQUNyRDtBQUFBLElBQ0EsYUFBYTtBQUFBLE1BQ1gsRUFBRSxJQUFJLFdBQVcsR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLEdBQUc7QUFBQSxJQUN0QztBQUFBLElBQ0EsU0FBUyxDQUFDO0FBQUEsSUFDVixPQUFPO0FBQUEsTUFDTCxFQUFFLE1BQU0sUUFBUSxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSSxPQUFPLElBQUk7QUFBQSxNQUMvQyxFQUFFLE1BQU0sUUFBUSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxPQUFPLEVBQUk7QUFBQSxNQUM5QyxFQUFFLE1BQU0sUUFBUSxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsS0FBSyxPQUFPLElBQUk7QUFBQSxNQUNoRCxFQUFFLE1BQU0sUUFBUSxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsS0FBSyxPQUFPLEtBQUs7QUFBQSxNQUNqRCxFQUFFLE1BQU0sUUFBUSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsS0FBSyxPQUFPLEtBQUs7QUFBQSxNQUNoRCxFQUFFLE1BQU0sU0FBUyxHQUFHLE1BQU0sR0FBRyxHQUFHLEdBQUcsSUFBSTtBQUFBLE1BQ3ZDLEVBQUUsTUFBTSxTQUFTLEdBQUcsS0FBSyxHQUFHLEdBQUcsR0FBRyxJQUFJO0FBQUEsSUFDeEM7QUFBQSxFQUNGO0FBQUE7QUFBQTtBQUFBO0FBQUEsRUFLQTtBQUFBLElBQ0UsT0FBTztBQUFBLElBQ1AsSUFBSTtBQUFBLElBQ0osTUFBTTtBQUFBLElBQ04sVUFBVTtBQUFBLElBQ1YsT0FBTztBQUFBLElBQ1AsYUFBYTtBQUFBLElBQ2IsT0FBTyxFQUFFLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxHQUFHO0FBQUEsSUFDN0IsUUFBUSxFQUFFLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxJQUFJO0FBQUEsSUFDN0IsbUJBQW1CO0FBQUEsSUFDbkIsUUFBUTtBQUFBLElBQ1IsV0FBVztBQUFBLElBQ1gsVUFBVTtBQUFBLElBQ1YsU0FBUztBQUFBLElBQ1QsUUFBUTtBQUFBLElBQ1IsU0FBUztBQUFBLElBQ1QsWUFBWTtBQUFBLElBQ1osZUFBZTtBQUFBLElBQ2YsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLElBQ2QsZUFBZTtBQUFBLElBQ2YsV0FBVztBQUFBLElBQ1gsV0FBVztBQUFBLE1BQ1QsRUFBRSxJQUFJLFdBQVcsR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLElBQUksR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLElBQUksTUFBTSxTQUFTO0FBQUEsTUFDeEUsRUFBRSxJQUFJLFdBQVcsR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLElBQUksTUFBTSxTQUFTO0FBQUE7QUFBQSxNQUV2RSxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQSxNQUN4RSxFQUFFLElBQUksYUFBYSxHQUFHLE1BQU0sR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsR0FBRyxNQUFNLGFBQWE7QUFBQTtBQUFBLE1BRW5GLEVBQUUsSUFBSSxlQUFlLEdBQUcsR0FBRyxHQUFHLE1BQU0sR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxHQUFHLE1BQU0sU0FBUztBQUFBLE1BQzdFLEVBQUUsSUFBSSxjQUFjLEdBQUcsSUFBSSxHQUFHLEtBQUssR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxHQUFHLE1BQU0sU0FBUztBQUFBO0FBQUEsTUFFNUUsRUFBRSxJQUFJLFNBQVMsR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLEtBQUssR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLElBQUksTUFBTSxTQUFTO0FBQUE7QUFBQSxNQUV2RSxFQUFFLElBQUksVUFBVSxHQUFHLEdBQUcsR0FBRyxHQUFLLEdBQUcsT0FBTyxHQUFHLEdBQUcsR0FBRyxHQUFLLEdBQUcsS0FBSyxNQUFNLGNBQWMsV0FBVyxDQUFDLFNBQVMsT0FBTyxFQUFFO0FBQUE7QUFBQSxNQUVoSCxFQUFFLElBQUksWUFBWSxHQUFHLEdBQUcsR0FBRyxJQUFJLEdBQUcsS0FBSyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQSxNQUN6RSxFQUFFLElBQUksU0FBUyxHQUFHLEdBQUcsR0FBRyxJQUFJLEdBQUcsS0FBSyxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQSxJQUN6RTtBQUFBLElBQ0EsVUFBVTtBQUFBLE1BQ1IsRUFBRSxJQUFJLFNBQVMsR0FBRyxPQUFPLEdBQUcsR0FBRyxHQUFHLEdBQUcsTUFBTSxTQUFTLE9BQU8sY0FBYztBQUFBLE1BQ3pFLEVBQUUsSUFBSSxTQUFTLEdBQUcsS0FBSyxHQUFHLEdBQUcsR0FBRyxLQUFLLE1BQU0sV0FBVyxPQUFPLGNBQWM7QUFBQSxJQUM3RTtBQUFBLElBQ0EsY0FBYztBQUFBLE1BQ1osRUFBRSxJQUFJLFFBQVEsR0FBRyxHQUFHLEdBQUcsS0FBSyxHQUFHLEdBQUcsTUFBTSxPQUFPO0FBQUEsTUFDL0MsRUFBRSxJQUFJLFFBQVEsR0FBRyxLQUFLLEdBQUcsS0FBSyxHQUFHLElBQUksTUFBTSxPQUFPO0FBQUEsTUFDbEQsRUFBRSxJQUFJLFVBQVUsR0FBRyxNQUFNLEdBQUcsS0FBSyxHQUFHLEdBQUcsTUFBTSxZQUFZO0FBQUEsTUFDekQsRUFBRSxJQUFJLFNBQVMsR0FBRyxNQUFNLEdBQUcsS0FBSyxHQUFHLEtBQUssTUFBTSxNQUFNO0FBQUEsTUFDcEQsRUFBRSxJQUFJLFVBQVUsR0FBRyxHQUFHLEdBQUcsR0FBSyxHQUFHLEtBQUssTUFBTSxXQUFXO0FBQUEsTUFDdkQsRUFBRSxJQUFJLFFBQVEsR0FBRyxHQUFHLEdBQUcsS0FBSyxHQUFHLEtBQUssTUFBTSxPQUFPO0FBQUEsSUFDbkQ7QUFBQSxJQUNBLGFBQWE7QUFBQSxNQUNYLEVBQUUsSUFBSSxTQUFTLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHO0FBQUEsSUFDbkM7QUFBQSxJQUNBLFNBQVM7QUFBQSxNQUNQO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixHQUFHO0FBQUEsUUFDSCxHQUFHO0FBQUEsUUFDSCxHQUFHO0FBQUEsUUFDSCxRQUFRLENBQUMsRUFBRSxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLEVBQUUsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLElBQUksQ0FBQztBQUFBLFFBQ3hELE9BQU87QUFBQSxRQUNQLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxNQUNSO0FBQUEsTUFDQTtBQUFBLFFBQ0UsSUFBSTtBQUFBLFFBQ0osR0FBRztBQUFBLFFBQ0gsR0FBRztBQUFBLFFBQ0gsR0FBRztBQUFBLFFBQ0gsUUFBUSxDQUFDLEVBQUUsR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLElBQUksR0FBRyxFQUFFLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxJQUFJLENBQUM7QUFBQSxRQUN4RCxPQUFPO0FBQUEsUUFDUCxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsTUFDUjtBQUFBLElBQ0Y7QUFBQSxJQUNBLE9BQU87QUFBQSxNQUNMLEVBQUUsTUFBTSxRQUFRLEdBQUcsTUFBTSxHQUFHLEdBQUcsR0FBRyxJQUFJLE9BQU8sSUFBSTtBQUFBLE1BQ2pELEVBQUUsTUFBTSxRQUFRLEdBQUcsS0FBSyxHQUFHLEdBQUcsR0FBRyxJQUFJLE9BQU8sSUFBSTtBQUFBLE1BQ2hELEVBQUUsTUFBTSxRQUFRLEdBQUcsTUFBTSxHQUFHLEdBQUcsR0FBRyxLQUFLLE9BQU8sS0FBSztBQUFBLE1BQ25ELEVBQUUsTUFBTSxRQUFRLEdBQUcsS0FBSyxHQUFHLEdBQUcsR0FBRyxLQUFLLE9BQU8sS0FBSztBQUFBLE1BQ2xELEVBQUUsTUFBTSxRQUFRLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxLQUFLLE9BQU8sSUFBSTtBQUFBLE1BQ2hELEVBQUUsTUFBTSxRQUFRLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxLQUFLLE9BQU8sSUFBSTtBQUFBLE1BQy9DLEVBQUUsTUFBTSxTQUFTLEdBQUcsTUFBTSxHQUFHLEdBQUcsR0FBRyxJQUFJO0FBQUEsTUFDdkMsRUFBRSxNQUFNLFNBQVMsR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLElBQUk7QUFBQSxJQUN4QztBQUFBLEVBQ0Y7QUFBQTtBQUFBO0FBQUE7QUFBQSxFQUtBO0FBQUEsSUFDRSxPQUFPO0FBQUEsSUFDUCxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPO0FBQUEsSUFDUCxhQUFhO0FBQUEsSUFDYixPQUFPLEVBQUUsR0FBRyxHQUFHLEdBQUcsS0FBSyxHQUFHLEdBQUc7QUFBQSxJQUM3QixRQUFRLEVBQUUsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLE1BQU07QUFBQSxJQUMvQixvQkFBb0I7QUFBQSxJQUNwQixRQUFRO0FBQUEsSUFDUixXQUFXO0FBQUEsSUFDWCxVQUFVO0FBQUEsSUFDVixTQUFTO0FBQUEsSUFDVCxRQUFRO0FBQUEsSUFDUixTQUFTO0FBQUEsSUFDVCxZQUFZO0FBQUEsSUFDWixlQUFlO0FBQUEsSUFDZixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsSUFDZCxlQUFlO0FBQUEsSUFDZixXQUFXO0FBQUEsSUFDWCxXQUFXO0FBQUEsTUFDVCxFQUFFLElBQUksV0FBVyxHQUFHLEdBQUcsR0FBRyxJQUFJLEdBQUcsSUFBSSxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQSxNQUN4RSxFQUFFLElBQUksVUFBVSxHQUFHLEdBQUcsR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQTtBQUFBLE1BRXRFLEVBQUUsSUFBSSxXQUFXLEdBQUcsSUFBSSxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxJQUFJLE1BQU0sU0FBUztBQUFBLE1BQ3ZFLEVBQUUsSUFBSSxXQUFXLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxHQUFHLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxHQUFHLE1BQU0sYUFBYTtBQUFBO0FBQUEsTUFFaEYsRUFBRSxJQUFJLFVBQVUsR0FBRyxHQUFHLEdBQUcsR0FBSyxHQUFHLE1BQU0sR0FBRyxHQUFHLEdBQUcsR0FBSyxHQUFHLEtBQUssTUFBTSxjQUFjLFdBQVcsQ0FBQyxPQUFPLEVBQUU7QUFBQTtBQUFBLE1BRXRHLEVBQUUsSUFBSSxZQUFZLEdBQUcsR0FBRyxHQUFHLElBQUksR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxJQUFJLE1BQU0sU0FBUztBQUFBO0FBQUEsTUFFekUsRUFBRSxJQUFJLFdBQVcsR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLEtBQUssR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLElBQUksTUFBTSxTQUFTO0FBQUE7QUFBQSxNQUV6RSxFQUFFLElBQUksY0FBYyxHQUFHLE9BQU8sR0FBRyxJQUFJLEdBQUcsS0FBSyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxNQUFNLFNBQVM7QUFBQSxNQUM5RSxFQUFFLElBQUksZUFBZSxHQUFHLE9BQU8sR0FBRyxLQUFLLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsS0FBSyxNQUFNLGFBQWE7QUFBQSxNQUMxRixFQUFFLElBQUksYUFBYSxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsT0FBTyxHQUFHLEtBQUssR0FBRyxHQUFLLEdBQUcsR0FBRyxNQUFNLE9BQU87QUFBQSxNQUNoRixFQUFFLElBQUksYUFBYSxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsT0FBTyxHQUFHLEtBQUssR0FBRyxHQUFLLEdBQUcsR0FBRyxNQUFNLE9BQU87QUFBQSxNQUNoRixFQUFFLElBQUksbUJBQW1CLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsS0FBSyxHQUFHLEdBQUssR0FBRyxLQUFLLE1BQU0sT0FBTztBQUFBLE1BQ3RGLEVBQUUsSUFBSSxnQkFBZ0IsR0FBRyxPQUFPLEdBQUcsS0FBSyxHQUFHLE9BQU8sR0FBRyxLQUFLLEdBQUcsR0FBSyxHQUFHLEtBQUssTUFBTSxPQUFPO0FBQUEsTUFDdkYsRUFBRSxJQUFJLGdCQUFnQixHQUFHLE9BQU8sR0FBRyxLQUFLLEdBQUcsT0FBTyxHQUFHLEtBQUssR0FBRyxHQUFLLEdBQUcsS0FBSyxNQUFNLE9BQU87QUFBQTtBQUFBLE1BRXZGLEVBQUUsSUFBSSxjQUFjLEdBQUcsTUFBTSxHQUFHLElBQUksR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLE1BQU0sU0FBUztBQUFBLE1BQzdFLEVBQUUsSUFBSSxlQUFlLEdBQUcsTUFBTSxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxLQUFLLE1BQU0sYUFBYTtBQUFBLE1BQ3pGLEVBQUUsSUFBSSxhQUFhLEdBQUcsSUFBSSxHQUFHLEtBQUssR0FBRyxPQUFPLEdBQUcsS0FBSyxHQUFHLEdBQUssR0FBRyxHQUFHLE1BQU0sT0FBTztBQUFBLE1BQy9FLEVBQUUsSUFBSSxhQUFhLEdBQUcsSUFBSSxHQUFHLEtBQUssR0FBRyxPQUFPLEdBQUcsS0FBSyxHQUFHLEdBQUssR0FBRyxHQUFHLE1BQU0sT0FBTztBQUFBLE1BQy9FLEVBQUUsSUFBSSxtQkFBbUIsR0FBRyxJQUFJLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsR0FBSyxHQUFHLEtBQUssTUFBTSxPQUFPO0FBQUEsTUFDckYsRUFBRSxJQUFJLGdCQUFnQixHQUFHLE1BQU0sR0FBRyxLQUFLLEdBQUcsT0FBTyxHQUFHLEtBQUssR0FBRyxHQUFLLEdBQUcsS0FBSyxNQUFNLE9BQU87QUFBQSxNQUN0RixFQUFFLElBQUksZ0JBQWdCLEdBQUcsTUFBTSxHQUFHLEtBQUssR0FBRyxPQUFPLEdBQUcsS0FBSyxHQUFHLEdBQUssR0FBRyxLQUFLLE1BQU0sT0FBTztBQUFBO0FBQUEsTUFFdEYsRUFBRSxJQUFJLFNBQVMsR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLEtBQUssR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLEdBQUcsTUFBTSxTQUFTO0FBQUEsSUFDeEU7QUFBQSxJQUNBLFVBQVU7QUFBQSxNQUNSLEVBQUUsSUFBSSxTQUFTLEdBQUcsTUFBTSxHQUFHLEdBQUcsR0FBRyxHQUFHLE1BQU0sU0FBUyxPQUFPLG1CQUFtQjtBQUFBO0FBQUEsTUFFN0UsRUFBRSxJQUFJLGFBQWEsR0FBRyxPQUFPLEdBQUcsR0FBRyxHQUFHLEtBQUssTUFBTSxhQUFhLFlBQVksTUFBTSxPQUFPLG9CQUFvQjtBQUFBLE1BQzNHLEVBQUUsSUFBSSxhQUFhLEdBQUcsTUFBTSxHQUFHLEdBQUcsR0FBRyxLQUFLLE1BQU0sYUFBYSxZQUFZLE1BQU0sT0FBTyxvQkFBb0I7QUFBQSxNQUMxRyxFQUFFLElBQUksYUFBYSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsT0FBTyxNQUFNLGFBQWEsT0FBTyxzQkFBc0I7QUFBQSxJQUMzRjtBQUFBLElBQ0EsY0FBYztBQUFBLE1BQ1osRUFBRSxJQUFJLFFBQVEsR0FBRyxHQUFHLEdBQUcsS0FBSyxHQUFHLElBQUksTUFBTSxPQUFPO0FBQUEsTUFDaEQsRUFBRSxJQUFJLFVBQVUsR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLEdBQUcsTUFBTSxZQUFZO0FBQUEsTUFDckQsRUFBRSxJQUFJLFFBQVEsR0FBRyxJQUFJLEdBQUcsS0FBSyxHQUFHLEdBQUcsTUFBTSxPQUFPO0FBQUEsTUFDaEQsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFLLEdBQUcsR0FBSyxHQUFHLEtBQUssTUFBTSxXQUFXO0FBQUEsTUFDekQsRUFBRSxJQUFJLFFBQVEsR0FBRyxJQUFJLEdBQUcsS0FBSyxHQUFHLEtBQUssTUFBTSxPQUFPO0FBQUEsSUFDcEQ7QUFBQSxJQUNBLGFBQWE7QUFBQSxNQUNYLEVBQUUsSUFBSSxTQUFTLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxJQUFJO0FBQUEsSUFDckM7QUFBQSxJQUNBLFNBQVM7QUFBQSxNQUNQO0FBQUEsUUFDRSxJQUFJO0FBQUEsUUFDSixHQUFHO0FBQUEsUUFDSCxHQUFHO0FBQUEsUUFDSCxHQUFHO0FBQUEsUUFDSCxRQUFRLENBQUMsRUFBRSxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEVBQUUsQ0FBQztBQUFBLFFBQ3BELE9BQU87QUFBQSxRQUNQLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxNQUNSO0FBQUEsSUFDRjtBQUFBLElBQ0EsTUFBTTtBQUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sR0FBRztBQUFBLE1BQ0gsR0FBRztBQUFBLE1BQ0gsR0FBRztBQUFBLE1BQ0gsSUFBSTtBQUFBLE1BQ0osYUFBYTtBQUFBLE1BQ2IsT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsbUJBQW1CO0FBQUEsTUFDbkIsZ0JBQWdCLENBQUMsR0FBRyxDQUFDO0FBQUEsTUFDckIsZ0JBQWdCO0FBQUEsSUFDbEI7QUFBQSxJQUNBLE9BQU87QUFBQSxNQUNMLEVBQUUsTUFBTSxTQUFTLEdBQUcsTUFBTSxHQUFHLEdBQUcsR0FBRyxHQUFHO0FBQUEsTUFDdEMsRUFBRSxNQUFNLFNBQVMsR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLEdBQUc7QUFBQSxNQUNyQyxFQUFFLE1BQU0sU0FBUyxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsR0FBRztBQUFBLE1BQ3BDLEVBQUUsTUFBTSxTQUFTLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHO0FBQUEsTUFDbkMsRUFBRSxNQUFNLFNBQVMsR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLElBQUk7QUFBQSxNQUN0QyxFQUFFLE1BQU0sU0FBUyxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSTtBQUFBLE1BQ3JDLEVBQUUsTUFBTSxTQUFTLEdBQUcsS0FBSyxHQUFHLEdBQUcsR0FBRyxJQUFJO0FBQUEsTUFDdEMsRUFBRSxNQUFNLFNBQVMsR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLElBQUk7QUFBQSxNQUNyQyxFQUFFLE1BQU0sVUFBVSxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSTtBQUFBLE1BQ3RDLEVBQUUsTUFBTSxVQUFVLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxJQUFJO0FBQUEsTUFDckMsRUFBRSxNQUFNLFVBQVUsR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLElBQUk7QUFBQSxNQUN0QyxFQUFFLE1BQU0sVUFBVSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSTtBQUFBLElBQ3ZDO0FBQUEsRUFDRjtBQUFBO0FBQUE7QUFBQTtBQUFBLEVBS0E7QUFBQSxJQUNFLE9BQU87QUFBQSxJQUNQLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLE9BQU87QUFBQSxJQUNQLGFBQWE7QUFBQSxJQUNiLE9BQU8sRUFBRSxHQUFHLEdBQUcsR0FBRyxLQUFLLEdBQUcsR0FBRztBQUFBLElBQzdCLFFBQVEsRUFBRSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSTtBQUFBLElBQzdCLFFBQVE7QUFBQSxJQUNSLFdBQVc7QUFBQSxJQUNYLFVBQVU7QUFBQSxJQUNWLFNBQVM7QUFBQSxJQUNULFFBQVE7QUFBQSxJQUNSLFNBQVM7QUFBQSxJQUNULFlBQVk7QUFBQSxJQUNaLGVBQWU7QUFBQSxJQUNmLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxJQUNkLGVBQWU7QUFBQSxJQUNmLFdBQVc7QUFBQSxJQUNYLFdBQVc7QUFBQSxNQUNULEVBQUUsSUFBSSxXQUFXLEdBQUcsR0FBRyxHQUFHLElBQUksR0FBRyxJQUFJLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxJQUFJLE1BQU0sU0FBUztBQUFBLE1BQ3hFLEVBQUUsSUFBSSxXQUFXLEdBQUcsR0FBRyxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxJQUFJLE1BQU0sU0FBUztBQUFBO0FBQUEsTUFFdkUsRUFBRSxJQUFJLFVBQVUsR0FBRyxLQUFLLEdBQUcsTUFBTSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsS0FBSyxHQUFHLElBQUksTUFBTSxTQUFTO0FBQUEsTUFDM0UsRUFBRSxJQUFJLGNBQWMsR0FBRyxPQUFPLEdBQUcsTUFBTSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsS0FBSyxHQUFHLEtBQUssTUFBTSxTQUFTO0FBQUE7QUFBQSxNQUVsRixFQUFFLElBQUksVUFBVSxHQUFHLE1BQU0sR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQSxNQUN4RSxFQUFFLElBQUksYUFBYSxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsR0FBRyxNQUFNLGFBQWE7QUFBQTtBQUFBLE1BRWxGLEVBQUUsSUFBSSxXQUFXLEdBQUcsR0FBRyxHQUFHLElBQUksR0FBRyxLQUFLLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxJQUFJLE1BQU0sU0FBUztBQUFBO0FBQUEsTUFFekUsRUFBRSxJQUFJLFVBQVUsR0FBRyxHQUFHLEdBQUcsR0FBSyxHQUFHLE9BQU8sR0FBRyxHQUFHLEdBQUcsR0FBSyxHQUFHLEtBQUssTUFBTSxjQUFjLFdBQVcsQ0FBQyxVQUFVLFVBQVUsUUFBUSxFQUFFO0FBQUEsTUFDNUgsRUFBRSxJQUFJLGNBQWMsR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLEtBQUssR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLElBQUksTUFBTSxTQUFTO0FBQUEsTUFDM0UsRUFBRSxJQUFJLFNBQVMsR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLEtBQUssR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLElBQUksTUFBTSxTQUFTO0FBQUEsSUFDekU7QUFBQSxJQUNBLFVBQVU7QUFBQSxNQUNSLEVBQUUsSUFBSSxVQUFVLEdBQUcsT0FBTyxHQUFHLEtBQUssR0FBRyxHQUFHLE1BQU0sV0FBVyxPQUFPLGVBQWU7QUFBQSxNQUMvRSxFQUFFLElBQUksVUFBVSxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsR0FBRyxNQUFNLFdBQVcsT0FBTyxlQUFlO0FBQUEsTUFDMUUsRUFBRSxJQUFJLFVBQVUsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEtBQUssTUFBTSxXQUFXLE9BQU8sZ0JBQWdCO0FBQUEsSUFDOUU7QUFBQSxJQUNBLGNBQWM7QUFBQSxNQUNaLEVBQUUsSUFBSSxRQUFRLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxHQUFHLE1BQU0sT0FBTztBQUFBLE1BQy9DLEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxNQUFNLE1BQU0sWUFBWTtBQUFBLE1BQzNELEVBQUUsSUFBSSxRQUFRLEdBQUcsSUFBSSxHQUFHLEtBQUssR0FBRyxHQUFHLE1BQU0sT0FBTztBQUFBLE1BQ2hELEVBQUUsSUFBSSxVQUFVLEdBQUcsR0FBRyxHQUFHLEdBQUssR0FBRyxLQUFLLE1BQU0sV0FBVztBQUFBLE1BQ3ZELEVBQUUsSUFBSSxRQUFRLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxLQUFLLE1BQU0sT0FBTztBQUFBLElBQ25EO0FBQUEsSUFDQSxhQUFhO0FBQUEsTUFDWCxFQUFFLElBQUksU0FBUyxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSTtBQUFBLElBQ3JDO0FBQUEsSUFDQSxTQUFTO0FBQUEsTUFDUDtBQUFBLFFBQ0UsSUFBSTtBQUFBLFFBQ0osR0FBRztBQUFBLFFBQ0gsR0FBRztBQUFBLFFBQ0gsR0FBRztBQUFBLFFBQ0gsUUFBUSxDQUFDLEVBQUUsR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxFQUFFLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxFQUFFLENBQUM7QUFBQSxRQUNyRCxPQUFPO0FBQUEsUUFDUCxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsTUFDUjtBQUFBLE1BQ0E7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLEdBQUc7QUFBQSxRQUNILEdBQUc7QUFBQSxRQUNILEdBQUc7QUFBQSxRQUNILFFBQVEsQ0FBQyxFQUFFLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxJQUFJLEdBQUcsRUFBRSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxDQUFDO0FBQUEsUUFDeEQsT0FBTztBQUFBLFFBQ1AsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLE1BQ1I7QUFBQSxJQUNGO0FBQUEsSUFDQSxPQUFPO0FBQUEsTUFDTCxFQUFFLE1BQU0sV0FBVyxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSSxPQUFPLElBQUk7QUFBQSxNQUNsRCxFQUFFLE1BQU0sV0FBVyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxPQUFPLElBQUk7QUFBQSxNQUNqRCxFQUFFLE1BQU0sV0FBVyxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSSxPQUFPLElBQUk7QUFBQSxNQUNsRCxFQUFFLE1BQU0sV0FBVyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxPQUFPLElBQUk7QUFBQSxNQUNqRCxFQUFFLE1BQU0sV0FBVyxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsS0FBSyxPQUFPLElBQUk7QUFBQSxNQUNuRCxFQUFFLE1BQU0sV0FBVyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsS0FBSyxPQUFPLElBQUk7QUFBQSxJQUNwRDtBQUFBLEVBQ0Y7QUFBQTtBQUFBO0FBQUE7QUFBQSxFQUtBO0FBQUEsSUFDRSxPQUFPO0FBQUEsSUFDUCxJQUFJO0FBQUEsSUFDSixNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixPQUFPO0FBQUEsSUFDUCxhQUFhO0FBQUEsSUFDYixPQUFPLEVBQUUsR0FBRyxHQUFHLEdBQUcsS0FBSyxHQUFHLEdBQUc7QUFBQSxJQUM3QixRQUFRLEVBQUUsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLElBQUk7QUFBQSxJQUM3QixRQUFRO0FBQUEsSUFDUixXQUFXO0FBQUEsSUFDWCxVQUFVO0FBQUEsSUFDVixTQUFTO0FBQUEsSUFDVCxRQUFRO0FBQUEsSUFDUixTQUFTO0FBQUEsSUFDVCxZQUFZO0FBQUEsSUFDWixlQUFlO0FBQUEsSUFDZixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsSUFDZCxlQUFlO0FBQUEsSUFDZixXQUFXO0FBQUEsSUFDWCxXQUFXO0FBQUEsTUFDVCxFQUFFLElBQUksV0FBVyxHQUFHLEdBQUcsR0FBRyxJQUFJLEdBQUcsSUFBSSxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQTtBQUFBLE1BRXhFLEVBQUUsSUFBSSxXQUFXLEdBQUcsR0FBRyxHQUFHLE1BQU0sR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLE1BQU0sU0FBUztBQUFBLE1BQ3ZFLEVBQUUsSUFBSSxTQUFTLEdBQUcsR0FBRyxHQUFHLElBQUksR0FBRyxJQUFJLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxJQUFJLE1BQU0sU0FBUztBQUFBO0FBQUEsTUFFdEUsRUFBRSxJQUFJLFdBQVcsR0FBRyxLQUFLLEdBQUcsTUFBTSxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsTUFBTSxTQUFTO0FBQUE7QUFBQSxNQUUxRSxFQUFFLElBQUksV0FBVyxHQUFHLElBQUksR0FBRyxNQUFNLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxNQUFNLFNBQVM7QUFBQSxNQUN6RSxFQUFFLElBQUksYUFBYSxHQUFHLE1BQU0sR0FBRyxLQUFLLEdBQUcsSUFBSSxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsR0FBRyxNQUFNLGFBQWE7QUFBQSxNQUNwRixFQUFFLElBQUksVUFBVSxHQUFHLElBQUksR0FBRyxJQUFJLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxLQUFLLEdBQUcsR0FBRyxNQUFNLFNBQVM7QUFBQTtBQUFBLE1BRXhFLEVBQUUsSUFBSSxXQUFXLEdBQUcsR0FBRyxHQUFHLE1BQU0sR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLE1BQU0sU0FBUztBQUFBLE1BQ3pFLEVBQUUsSUFBSSxhQUFhLEdBQUcsR0FBRyxHQUFHLElBQUksR0FBRyxLQUFLLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxJQUFJLE1BQU0sU0FBUztBQUFBO0FBQUEsTUFFM0UsRUFBRSxJQUFJLFVBQVUsR0FBRyxHQUFHLEdBQUcsR0FBSyxHQUFHLE9BQU8sR0FBRyxHQUFHLEdBQUcsR0FBSyxHQUFHLEtBQUssTUFBTSxjQUFjLFdBQVcsQ0FBQyxTQUFTLE9BQU8sRUFBRTtBQUFBLE1BQ2hILEVBQUUsSUFBSSxTQUFTLEdBQUcsR0FBRyxHQUFHLElBQUksR0FBRyxLQUFLLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxJQUFJLE1BQU0sU0FBUztBQUFBLElBQ3pFO0FBQUEsSUFDQSxVQUFVO0FBQUEsTUFDUixFQUFFLElBQUksU0FBUyxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsSUFBSSxNQUFNLFNBQVMsT0FBTyxnQkFBZ0I7QUFBQSxNQUM1RSxFQUFFLElBQUksU0FBUyxHQUFHLE1BQU0sR0FBRyxLQUFLLEdBQUcsSUFBSSxNQUFNLFdBQVcsT0FBTyxlQUFlO0FBQUEsSUFDaEY7QUFBQSxJQUNBLGNBQWM7QUFBQSxNQUNaLEVBQUUsSUFBSSxXQUFXLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxJQUFJLE1BQU0sWUFBWTtBQUFBLE1BQ3ZELEVBQUUsSUFBSSxRQUFRLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxHQUFHLE1BQU0sT0FBTztBQUFBLE1BQy9DLEVBQUUsSUFBSSxXQUFXLEdBQUcsS0FBSyxHQUFHLEdBQUcsR0FBRyxJQUFJLE1BQU0sWUFBWTtBQUFBLE1BQ3hELEVBQUUsSUFBSSxVQUFVLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxJQUFJLE1BQU0sV0FBVztBQUFBLE1BQ3hELEVBQUUsSUFBSSxRQUFRLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxLQUFLLE1BQU0sT0FBTztBQUFBLElBQ25EO0FBQUEsSUFDQSxhQUFhO0FBQUEsTUFDWCxFQUFFLElBQUksU0FBUyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSTtBQUFBLElBQ3BDO0FBQUEsSUFDQSxTQUFTO0FBQUEsTUFDUDtBQUFBLFFBQ0UsSUFBSTtBQUFBLFFBQ0osR0FBRztBQUFBLFFBQ0gsR0FBRztBQUFBLFFBQ0gsR0FBRztBQUFBLFFBQ0gsUUFBUSxDQUFDLEVBQUUsR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxFQUFFLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFBQSxRQUN0RCxPQUFPO0FBQUEsUUFDUCxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsTUFDUjtBQUFBLE1BQ0E7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLEdBQUc7QUFBQSxRQUNILEdBQUc7QUFBQSxRQUNILEdBQUc7QUFBQSxRQUNILFFBQVEsQ0FBQyxFQUFFLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxJQUFJLEdBQUcsRUFBRSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxDQUFDO0FBQUEsUUFDeEQsT0FBTztBQUFBLFFBQ1AsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLE1BQ1I7QUFBQSxJQUNGO0FBQUEsSUFDQSxPQUFPO0FBQUEsTUFDTCxFQUFFLE1BQU0sV0FBVyxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSSxPQUFPLElBQUk7QUFBQSxNQUNsRCxFQUFFLE1BQU0sV0FBVyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxPQUFPLElBQUk7QUFBQSxNQUNqRCxFQUFFLE1BQU0sVUFBVSxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSTtBQUFBLE1BQ3RDLEVBQUUsTUFBTSxVQUFVLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxJQUFJO0FBQUEsTUFDckMsRUFBRSxNQUFNLFdBQVcsR0FBRyxNQUFNLEdBQUcsR0FBRyxHQUFHLEtBQUssT0FBTyxJQUFJO0FBQUEsTUFDckQsRUFBRSxNQUFNLFdBQVcsR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLEtBQUssT0FBTyxJQUFJO0FBQUEsSUFDdEQ7QUFBQSxFQUNGO0FBQUE7QUFBQTtBQUFBO0FBQUEsRUFLQTtBQUFBLElBQ0UsT0FBTztBQUFBLElBQ1AsSUFBSTtBQUFBLElBQ0osTUFBTTtBQUFBLElBQ04sVUFBVTtBQUFBLElBQ1YsT0FBTztBQUFBLElBQ1AsYUFBYTtBQUFBLElBQ2IsT0FBTyxFQUFFLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxHQUFHO0FBQUEsSUFDN0IsUUFBUSxFQUFFLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxJQUFJO0FBQUEsSUFDN0Isb0JBQW9CO0FBQUEsSUFDcEIsUUFBUTtBQUFBLElBQ1IsV0FBVztBQUFBLElBQ1gsVUFBVTtBQUFBLElBQ1YsU0FBUztBQUFBLElBQ1QsUUFBUTtBQUFBLElBQ1IsU0FBUztBQUFBLElBQ1QsWUFBWTtBQUFBLElBQ1osZUFBZTtBQUFBLElBQ2YsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLElBQ2QsZUFBZTtBQUFBLElBQ2YsV0FBVztBQUFBLElBQ1gsV0FBVztBQUFBLE1BQ1QsRUFBRSxJQUFJLFdBQVcsR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLElBQUksR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLElBQUksTUFBTSxTQUFTO0FBQUEsTUFDeEUsRUFBRSxJQUFJLFdBQVcsR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLElBQUksTUFBTSxTQUFTO0FBQUE7QUFBQSxNQUV2RSxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQSxNQUN2RSxFQUFFLElBQUksVUFBVSxHQUFHLE1BQU0sR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsR0FBRyxNQUFNLGFBQWE7QUFBQSxNQUNoRixFQUFFLElBQUksVUFBVSxHQUFHLElBQUksR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQSxNQUN0RSxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsR0FBRyxNQUFNLGFBQWE7QUFBQTtBQUFBLE1BRS9FLEVBQUUsSUFBSSxVQUFVLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxNQUFNLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxLQUFLLE1BQU0sY0FBYyxXQUFXLENBQUMsU0FBUyxPQUFPLEVBQUU7QUFBQSxNQUMvRyxFQUFFLElBQUksWUFBWSxHQUFHLEdBQUcsR0FBRyxJQUFJLEdBQUcsS0FBSyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQTtBQUFBLE1BRXpFLEVBQUUsSUFBSSxXQUFXLEdBQUcsR0FBRyxHQUFHLElBQUksR0FBRyxLQUFLLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxJQUFJLE1BQU0sU0FBUztBQUFBLE1BQ3pFLEVBQUUsSUFBSSxTQUFTLEdBQUcsR0FBRyxHQUFHLElBQUksR0FBRyxLQUFLLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxHQUFHLE1BQU0sU0FBUztBQUFBLElBQ3hFO0FBQUEsSUFDQSxVQUFVO0FBQUEsTUFDUixFQUFFLElBQUksU0FBUyxHQUFHLE9BQU8sR0FBRyxHQUFHLEdBQUcsR0FBRyxNQUFNLFdBQVcsT0FBTyxlQUFlO0FBQUEsTUFDNUUsRUFBRSxJQUFJLFNBQVMsR0FBRyxNQUFNLEdBQUcsR0FBRyxHQUFHLEdBQUcsTUFBTSxXQUFXLE9BQU8sZUFBZTtBQUFBLElBQzdFO0FBQUEsSUFDQSxjQUFjO0FBQUEsTUFDWixFQUFFLElBQUksVUFBVSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxNQUFNLFlBQVk7QUFBQSxNQUNyRCxFQUFFLElBQUksUUFBUSxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsR0FBRyxNQUFNLE9BQU87QUFBQSxNQUNqRCxFQUFFLElBQUksUUFBUSxHQUFHLElBQUksR0FBRyxLQUFLLEdBQUcsR0FBRyxNQUFNLE9BQU87QUFBQSxNQUNoRCxFQUFFLElBQUksVUFBVSxHQUFHLEtBQUssR0FBRyxHQUFLLEdBQUcsS0FBSyxNQUFNLFdBQVc7QUFBQSxNQUN6RCxFQUFFLElBQUksUUFBUSxHQUFHLElBQUksR0FBRyxLQUFLLEdBQUcsS0FBSyxNQUFNLE9BQU87QUFBQSxJQUNwRDtBQUFBLElBQ0EsYUFBYTtBQUFBLE1BQ1gsRUFBRSxJQUFJLFNBQVMsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLElBQUk7QUFBQSxJQUNwQztBQUFBLElBQ0EsU0FBUztBQUFBLE1BQ1A7QUFBQSxRQUNFLElBQUk7QUFBQSxRQUNKLEdBQUc7QUFBQSxRQUNILEdBQUc7QUFBQSxRQUNILEdBQUc7QUFBQSxRQUNILFFBQVEsQ0FBQyxFQUFFLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsRUFBRSxDQUFDO0FBQUEsUUFDcEQsT0FBTztBQUFBLFFBQ1AsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLE1BQ1I7QUFBQSxJQUNGO0FBQUEsSUFDQSxNQUFNO0FBQUEsTUFDSixJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixHQUFHO0FBQUEsTUFDSCxHQUFHO0FBQUEsTUFDSCxHQUFHO0FBQUEsTUFDSCxJQUFJO0FBQUEsTUFDSixhQUFhO0FBQUEsTUFDYixPQUFPO0FBQUEsSUFDVDtBQUFBLElBQ0EsT0FBTztBQUFBLE1BQ0wsRUFBRSxNQUFNLFVBQVUsR0FBRyxJQUFJLEdBQUcsR0FBRyxHQUFHLEdBQUc7QUFBQSxNQUNyQyxFQUFFLE1BQU0sVUFBVSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRztBQUFBLE1BQ3BDLEVBQUUsTUFBTSxTQUFTLEdBQUcsTUFBTSxHQUFHLEdBQUcsR0FBRyxHQUFHO0FBQUEsTUFDdEMsRUFBRSxNQUFNLFNBQVMsR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLEdBQUc7QUFBQSxNQUNyQyxFQUFFLE1BQU0sVUFBVSxHQUFHLEtBQUssR0FBRyxHQUFHLEdBQUcsSUFBSTtBQUFBLE1BQ3ZDLEVBQUUsTUFBTSxVQUFVLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxJQUFJO0FBQUEsTUFDdEMsRUFBRSxNQUFNLFVBQVUsR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLElBQUk7QUFBQSxNQUN2QyxFQUFFLE1BQU0sVUFBVSxHQUFHLElBQUksR0FBRyxHQUFHLEdBQUcsSUFBSTtBQUFBLE1BQ3RDLEVBQUUsTUFBTSxTQUFTLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxJQUFJO0FBQUEsTUFDckMsRUFBRSxNQUFNLFNBQVMsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLElBQUk7QUFBQSxJQUN0QztBQUFBLEVBQ0Y7QUFDRjs7O0FDbGlCQSxJQUFNLFdBQVc7QUFDakIsSUFBTSxXQUFXLG9CQUFJLElBQW9CO0FBRWxDLElBQU0sZUFBeUI7QUFBQSxFQUNwQyxlQUFlO0FBQUEsRUFDZixlQUFlO0FBQUEsRUFDZixpQkFBaUIsQ0FBQztBQUFBLEVBQ2xCLE9BQU87QUFBQSxFQUNQLFlBQVk7QUFBQSxFQUNaLGdCQUFnQjtBQUFBLEVBQ2hCLFdBQVc7QUFBQSxFQUNYLFVBQVU7QUFBQSxJQUNSLGFBQWE7QUFBQSxJQUNiLFdBQVc7QUFBQSxJQUNYLG1CQUFtQjtBQUFBLElBQ25CLE9BQU87QUFBQSxFQUNUO0FBQ0Y7QUFFQSxTQUFTLGFBQWEsS0FBd0I7QUFDNUMsTUFBSSxDQUFDLE9BQU8sT0FBTyxRQUFRLFNBQVUsUUFBTyxnQkFBZ0IsWUFBWTtBQUN4RSxRQUFNLElBQUk7QUFDVixRQUFNLElBQUssRUFBRSxZQUFZLE9BQU8sRUFBRSxhQUFhLFdBQVcsRUFBRSxXQUFXLENBQUM7QUFDeEUsU0FBTztBQUFBLElBQ0wsZUFBZTtBQUFBLElBQ2YsZUFBZSxPQUFPLFNBQVMsRUFBRSxhQUFhLElBQUksS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLEVBQUUsYUFBYyxDQUFDLENBQUMsSUFBSTtBQUFBLElBQzNHLGlCQUFpQixNQUFNLFFBQVEsRUFBRSxlQUFlLElBQzVDLEVBQUUsZ0JBQWdCLE9BQU8sQ0FBQyxNQUFtQixPQUFPLFNBQVMsQ0FBQyxDQUFDLElBQy9ELENBQUM7QUFBQSxJQUNMLE9BQU8sT0FBTyxTQUFTLEVBQUUsS0FBSyxJQUFJLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxFQUFFLEtBQU0sQ0FBQyxJQUFJO0FBQUEsSUFDdEUsWUFBWSxPQUFPLFNBQVMsRUFBRSxVQUFVLElBQUksS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLEVBQUUsVUFBVyxDQUFDLElBQUk7QUFBQSxJQUNyRixnQkFBZ0IsUUFBUSxFQUFFLGNBQWM7QUFBQSxJQUN4QyxXQUFXLE9BQU8sU0FBUyxFQUFFLFNBQVMsSUFBSSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sRUFBRSxTQUFVLENBQUMsSUFBSTtBQUFBLElBQ2xGLFVBQVU7QUFBQSxNQUNSLGFBQWEsT0FBTyxTQUFTLEVBQUUsV0FBVyxJQUFJLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxHQUFHLEVBQUUsV0FBWSxDQUFDLElBQUksYUFBYSxTQUFTO0FBQUEsTUFDL0csV0FBVyxPQUFPLFNBQVMsRUFBRSxTQUFTLElBQUksS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsRUFBRSxTQUFVLENBQUMsSUFBSSxhQUFhLFNBQVM7QUFBQSxNQUN6RyxtQkFBbUIsT0FBTyxTQUFTLEVBQUUsaUJBQWlCLElBQUksS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJLEdBQUssRUFBRSxpQkFBa0IsQ0FBQyxJQUFJLGFBQWEsU0FBUztBQUFBLE1BQ3JJLE9BQU8sUUFBUSxFQUFFLEtBQUs7QUFBQSxJQUN4QjtBQUFBLEVBQ0Y7QUFDRjtBQUVBLGVBQXNCLFdBQThCO0FBQ2xELFFBQU0sWUFBWSxPQUFPLFlBQVk7QUFDckMsTUFBSSxXQUFXO0FBQ2IsUUFBSTtBQUNGLFlBQU0sU0FBUyxNQUFNLFFBQVEsS0FBSztBQUFBLFFBQ2hDLFVBQVUsSUFBYyxVQUFVLE1BQVM7QUFBQSxRQUMzQyxJQUFJLFFBQWMsQ0FBQyxZQUFZLFdBQVcsTUFBTSxRQUFRLElBQUksR0FBRyxHQUFHLENBQUM7QUFBQSxNQUNyRSxDQUFDO0FBQ0QsVUFBSSxPQUFRLFFBQU8sYUFBYSxNQUFNO0FBQUEsSUFDeEMsUUFBUTtBQUFBLElBRVI7QUFBQSxFQUNGO0FBQ0EsTUFBSTtBQUNGLFVBQU0sTUFBTSxPQUFPLGFBQWEsUUFBUSxRQUFRO0FBQ2hELFFBQUksSUFBSyxRQUFPLGFBQWEsS0FBSyxNQUFNLEdBQUcsQ0FBQztBQUFBLEVBQzlDLFFBQVE7QUFDTixVQUFNLE1BQU0sU0FBUyxJQUFJLFFBQVE7QUFDakMsUUFBSSxJQUFLLFFBQU8sYUFBYSxLQUFLLE1BQU0sR0FBRyxDQUFDO0FBQUEsRUFDOUM7QUFDQSxTQUFPLGdCQUFnQixZQUFZO0FBQ3JDO0FBRU8sU0FBUyxZQUFZLE1BQXNCO0FBQ2hELFFBQU0sUUFBUSxhQUFhLElBQUk7QUFDL0IsUUFBTSxZQUFZLE9BQU8sWUFBWTtBQUNyQyxNQUFJLFdBQVc7QUFDYixjQUFVLElBQUksVUFBVSxLQUFLLEVBQUUsTUFBTSxNQUFNO0FBQUEsSUFBQyxDQUFDO0FBQUEsRUFDL0M7QUFDQSxNQUFJO0FBQ0YsV0FBTyxhQUFhLFFBQVEsVUFBVSxLQUFLLFVBQVUsS0FBSyxDQUFDO0FBQUEsRUFDN0QsUUFBUTtBQUNOLGFBQVMsSUFBSSxVQUFVLEtBQUssVUFBVSxLQUFLLENBQUM7QUFBQSxFQUM5QztBQUNGO0FBRU8sU0FBUyxpQkFBaUIsU0FBK0I7QUFDOUQsUUFBTSxZQUFZLE9BQU8sWUFBWTtBQUNyQyxNQUFJLFdBQVcsWUFBWTtBQUN6QixjQUFVLFdBQVcsT0FBTyxFQUFFLENBQUMsUUFBUSxHQUFHLGFBQWEsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLFlBQVksSUFBTSxDQUFDO0FBQUEsRUFDN0Y7QUFDRjtBQUVPLFNBQVMsZ0JBQWdCLFFBQWlCLFFBQWlEO0FBQ2hHLE1BQUksQ0FBQyxRQUFRO0FBQ1gsV0FBTyxZQUFZLFNBQVMsWUFBWSxJQUFJO0FBQzVDO0FBQUEsRUFDRjtBQUNBLFNBQU8sWUFBWSxTQUFTLFlBQVk7QUFBQSxJQUN0QyxNQUFNO0FBQUEsSUFDTixHQUFHLEVBQUUsT0FBTyxRQUFRLEtBQUssUUFBUTtBQUFBLElBQ2pDLEdBQUcsRUFBRSxPQUFPLFVBQVUsS0FBSyxJQUFJO0FBQUEsSUFDL0IsR0FBRyxFQUFFLE9BQU8sVUFBVSxLQUFLLElBQUk7QUFBQSxJQUMvQixHQUFHLEVBQUUsT0FBTyxVQUFVLEtBQUssSUFBSTtBQUFBLElBQy9CLE1BQU07QUFBQSxFQUNSLENBQUM7QUFDSDs7O0FIU0EsSUFBTSxjQUFjO0FBQ3BCLElBQU0sdUJBQXVCO0FBRXRCLElBQU0sbUJBQU4sY0FBK0Isc0JBQWE7QUFBQSxFQUN6QztBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQSxRQUFRLElBQVUsYUFBTTtBQUFBLEVBRXhCO0FBQUEsRUFDQTtBQUFBLEVBQ0Q7QUFBQSxFQUVDLFlBQVksSUFBVSxhQUFNO0FBQUEsRUFDNUIsVUFBNkI7QUFBQSxFQUM3QjtBQUFBLEVBQ0E7QUFBQSxFQUNBLGVBQW9DO0FBQUE7QUFBQSxFQUdwQyxhQUFpQztBQUFBLEVBQ2pDLGFBQWlDO0FBQUEsRUFDakMsWUFBWSxJQUFVLGVBQVEsR0FBRyxHQUFHLEVBQUU7QUFBQSxFQUN0QyxZQUFZLElBQVUsZUFBUTtBQUFBLEVBQzlCLFlBQVk7QUFBQSxFQUNaLGlCQUFpQjtBQUFBLEVBQ2pCLGNBQWM7QUFBQSxFQUNkLGFBQWE7QUFBQSxFQUViLFlBQVksSUFBVSxlQUFRLEdBQUcsR0FBRyxFQUFFO0FBQUEsRUFDdEMsWUFBWSxJQUFVLGVBQVE7QUFBQSxFQUM5QixZQUFZO0FBQUEsRUFDWixpQkFBaUI7QUFBQSxFQUNqQixpQkFBaUI7QUFBQSxFQUNqQixjQUE2QjtBQUFBLEVBQzdCLGlCQUFpQjtBQUFBLEVBQ2pCLGFBQWdDO0FBQUEsRUFDaEM7QUFBQTtBQUFBLEVBR0EsZ0JBQW1DO0FBQUEsRUFDbkMsaUJBQWlCO0FBQUEsRUFDakIsaUJBQWlCO0FBQUEsRUFDakIsWUFBWTtBQUFBLEVBQ1osVUFBVSxJQUFVLGVBQVE7QUFBQTtBQUFBLEVBRzVCLFFBQWtCLE9BQU8sQ0FBQztBQUFBLEVBQzFCLFlBQStCLENBQUM7QUFBQSxFQUNoQyxXQUE0QixDQUFDO0FBQUEsRUFDN0IsZUFBcUMsQ0FBQztBQUFBLEVBQ3RDLGNBQW1DLENBQUM7QUFBQSxFQUNwQyxVQUEwQixDQUFDO0FBQUEsRUFDM0IsT0FBMkI7QUFBQSxFQUMzQixjQUFrQztBQUFBLEVBQ2xDLGNBQXVDO0FBQUEsRUFDdkMsaUJBQWlCO0FBQUEsRUFDakIsWUFBNkIsQ0FBQztBQUFBO0FBQUEsRUFHL0IsU0FBc0I7QUFBQSxFQUNyQixTQUFTO0FBQUEsRUFDVCxZQUFZO0FBQUEsRUFDWixRQUFRO0FBQUEsRUFDUixjQUFjO0FBQUEsRUFDZCxRQUFRO0FBQUEsRUFDUixhQUFhLElBQVUsZUFBUTtBQUFBLEVBQy9CLGNBQWM7QUFBQSxFQUNkLFlBQVk7QUFBQSxFQUNaLFVBQVU7QUFBQSxFQUNWLG9CQUFvQixvQkFBSSxJQUFZO0FBQUE7QUFBQSxFQUdwQyxTQUFTO0FBQUEsRUFDVCxXQUFXO0FBQUEsRUFDWCxVQUFVO0FBQUEsRUFDVixXQUFXLElBQVUsZUFBUTtBQUFBLEVBQzdCLFdBQVc7QUFBQSxFQUNYLGFBQWE7QUFBQSxFQUNiLFlBQVk7QUFBQSxFQUNaLGVBQWU7QUFBQSxFQUNmLGVBQWU7QUFBQTtBQUFBLEVBR2YsV0FBVyxvQkFBSSxJQUFZO0FBQUEsRUFDM0IsUUFBUTtBQUFBLEVBQ1IsZUFBZTtBQUFBLEVBQ2Y7QUFBQTtBQUFBLEVBR0EsVUFBVSxJQUFVLDBCQUFtQixNQUFNLENBQUM7QUFBQSxFQUV0RCxZQUFZLFFBQTJCLFFBQW1CLE9BQW9CLE1BQWdCO0FBQzVGLFVBQU07QUFDTixTQUFLLFNBQVM7QUFDZCxTQUFLLFNBQVM7QUFDZCxTQUFLLFFBQVE7QUFDYixTQUFLLE9BQU87QUFFWixTQUFLLFdBQVcsSUFBVSxxQkFBYyxFQUFFLFFBQVEsV0FBVyxNQUFNLGlCQUFpQixtQkFBbUIsQ0FBQztBQUN4RyxTQUFLLFNBQVMsY0FBYyxLQUFLLElBQUksT0FBTyxvQkFBb0IsR0FBRyxDQUFDLENBQUM7QUFDckUsU0FBSyxTQUFTLG1CQUF5QjtBQUN2QyxTQUFLLFNBQVMsY0FBb0I7QUFDbEMsU0FBSyxTQUFTLHNCQUFzQjtBQUNwQyxTQUFLLFNBQVMsVUFBVSxVQUFVO0FBQ2xDLFNBQUssU0FBUyxVQUFVLE9BQWE7QUFFckMsU0FBSyxRQUFRLElBQVUsYUFBTTtBQUM3QixTQUFLLE1BQU0sSUFBSSxLQUFLLFNBQVM7QUFFN0IsU0FBSyxTQUFTLElBQVUseUJBQWtCLElBQUksS0FBSyxHQUFHLEtBQUssR0FBRztBQUU5RCxTQUFLLFlBQVksSUFBVSx1QkFBZ0IsVUFBVSxTQUFVLEdBQUc7QUFDbEUsU0FBSyxNQUFNLElBQUksS0FBSyxTQUFTO0FBRTdCLFNBQUssV0FBVyxJQUFVLHdCQUFpQixVQUFVLEdBQUc7QUFDeEQsU0FBSyxTQUFTLFNBQVMsSUFBSSxJQUFJLElBQUksRUFBRTtBQUNyQyxTQUFLLFNBQVMsYUFBYTtBQUMzQixTQUFLLFNBQVMsT0FBTyxRQUFRLElBQUksTUFBTSxJQUFJO0FBQzNDLFNBQUssU0FBUyxPQUFPLE9BQU8sT0FBTztBQUNuQyxTQUFLLFNBQVMsT0FBTyxPQUFPLE1BQU07QUFDbEMsVUFBTSxJQUFJO0FBQ1YsU0FBSyxTQUFTLE9BQU8sT0FBTyxPQUFPLENBQUM7QUFDcEMsU0FBSyxTQUFTLE9BQU8sT0FBTyxRQUFRO0FBQ3BDLFNBQUssU0FBUyxPQUFPLE9BQU8sTUFBTTtBQUNsQyxTQUFLLFNBQVMsT0FBTyxPQUFPLFNBQVMsQ0FBQztBQUN0QyxTQUFLLFNBQVMsT0FBTyxPQUFPO0FBQzVCLFNBQUssTUFBTSxJQUFJLEtBQUssUUFBUTtBQUM1QixTQUFLLE1BQU0sSUFBSSxLQUFLLFNBQVMsTUFBTTtBQUVuQyxTQUFLLFlBQVksSUFBVSw0QkFBcUI7QUFBQSxNQUM5QyxPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixtQkFBbUI7QUFBQSxNQUNuQixXQUFXO0FBQUEsTUFDWCxhQUFhO0FBQUEsTUFDYixTQUFTO0FBQUEsSUFDWCxDQUFDO0FBR0QsU0FBSyxXQUFXLElBQUksZUFBZSxLQUFLLFFBQVE7QUFDaEQsU0FBSyxTQUFTLFFBQVEsSUFBSSxXQUFXLEtBQUssT0FBTyxLQUFLLE1BQU0sQ0FBQztBQUM3RCxTQUFLLFlBQVksSUFBSSxnQkFBZ0IsSUFBVSxlQUFRLE1BQU0sR0FBRyxHQUFHLE1BQU0sTUFBTSxHQUFHO0FBQ2xGLFNBQUssU0FBUyxRQUFRLEtBQUssU0FBUztBQUNwQyxTQUFLLFNBQVMsUUFBUSxJQUFJLFdBQVcsQ0FBQztBQUV0QyxTQUFLLGdCQUFnQixNQUFNLEtBQUssYUFBYTtBQUM3QyxXQUFPLGlCQUFpQixVQUFVLEtBQUssYUFBYTtBQUNwRCxTQUFLLE9BQU8saUJBQWlCLG9CQUFvQixDQUFDLE1BQU07QUFDdEQsUUFBRSxlQUFlO0FBQUEsSUFDbkIsQ0FBQztBQUVELFNBQUssVUFBVTtBQUNmLFNBQUssYUFBYTtBQUNsQixTQUFLLFVBQVUsR0FBRyxLQUFLO0FBQ3ZCLFNBQUsscUJBQXFCO0FBQUEsRUFDNUI7QUFBQSxFQUVRLGVBQXFCO0FBQzNCLFVBQU0sSUFBSSxLQUFLLElBQUksR0FBRyxPQUFPLFVBQVU7QUFDdkMsVUFBTSxJQUFJLEtBQUssSUFBSSxHQUFHLE9BQU8sV0FBVztBQUN4QyxTQUFLLE9BQU8sU0FBUyxJQUFJO0FBQ3pCLFNBQUssT0FBTyx1QkFBdUI7QUFDbkMsU0FBSyxTQUFTLFFBQVEsR0FBRyxHQUFHLEtBQUs7QUFDakMsU0FBSyxTQUFTLFFBQVEsR0FBRyxDQUFDO0FBQzFCLFNBQUssVUFBVSxXQUFXLElBQUksR0FBRyxDQUFDO0FBQUEsRUFDcEM7QUFBQSxFQUVPLFlBQWtCO0FBQ3ZCLFVBQU0sT0FBTyxDQUFDLFNBQWlCO0FBQzdCLFdBQUssUUFBUSxzQkFBc0IsSUFBSTtBQUN2QyxXQUFLLE1BQU0sT0FBTyxJQUFJO0FBQ3RCLFlBQU0sS0FBSyxLQUFLLElBQUksTUFBTSxLQUFLLElBQUksTUFBTyxLQUFLLE1BQU0sU0FBUyxDQUFDLENBQUM7QUFDaEUsV0FBSyxLQUFLLEVBQUU7QUFDWixXQUFLLFNBQVMsT0FBTztBQUFBLElBQ3ZCO0FBQ0EsU0FBSyxRQUFRLHNCQUFzQixJQUFJO0FBQUEsRUFDekM7QUFBQSxFQUVPLGVBQXVCO0FBQzVCLFdBQU8sY0FBYyxLQUFLLEtBQUssYUFBYTtBQUFBLEVBQzlDO0FBQUEsRUFFTyxXQUFXLE9BQXFCO0FBQ3JDLFVBQU0sVUFBVSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksT0FBTyxTQUFTLEdBQUcsS0FBSyxDQUFDO0FBQzlELFNBQUssTUFBTSxPQUFPO0FBQ2xCLFNBQUssVUFBVSxTQUFTLElBQUk7QUFDNUIsU0FBSyxTQUFTO0FBQ2QsU0FBSyxrQkFBa0I7QUFDdkIsU0FBSyxRQUFRO0FBQ2IsUUFBSSxLQUFLLE1BQU0saUJBQWlCLEtBQUssTUFBTSxjQUFjLFNBQVMsR0FBRztBQUNuRSxXQUFLLEtBQUssU0FBUyxLQUFLLE1BQU0sY0FBYyxDQUFDLENBQUM7QUFBQSxJQUNoRCxPQUFPO0FBQ0wsV0FBSyxLQUFLLFNBQVMsR0FBRyxLQUFLLE1BQU0sUUFBUSxLQUFLLEtBQUssTUFBTSxJQUFJLEVBQUU7QUFBQSxJQUNqRTtBQUFBLEVBQ0Y7QUFBQSxFQUVPLFFBQWM7QUFDbkIsUUFBSSxLQUFLLFdBQVcsVUFBVztBQUMvQixTQUFLLFNBQVM7QUFDZCxTQUFLLFNBQVMsTUFBTTtBQUNwQixTQUFLLGtCQUFrQjtBQUN2QixTQUFLLFFBQVE7QUFBQSxFQUNmO0FBQUEsRUFFTyxTQUFlO0FBQ3BCLFFBQUksS0FBSyxXQUFXLFNBQVU7QUFDOUIsU0FBSyxTQUFTO0FBQ2QsU0FBSyxrQkFBa0I7QUFDdkIsU0FBSyxRQUFRO0FBQUEsRUFDZjtBQUFBLEVBRU8sZ0JBQXNCO0FBQzNCLFNBQUssU0FBUztBQUNkLFNBQUssU0FBUyxNQUFNO0FBQ3BCLFNBQUssa0JBQWtCO0FBQ3ZCLFNBQUssUUFBUTtBQUFBLEVBQ2Y7QUFBQSxFQUVPLHNCQUE0QjtBQUNqQyxTQUFLLFdBQVcsS0FBSyxNQUFNLEtBQUs7QUFBQSxFQUNsQztBQUFBLEVBRVEsb0JBQTBCO0FBQ2hDLFVBQU0sU0FBUyxLQUFLLFdBQVc7QUFDL0Isb0JBQWdCLFFBQVEsQ0FBQyxJQUFJLE9BQU87QUFDbEMsWUFBTSxPQUFPLFFBQVMsS0FBSyxLQUFLLFNBQVM7QUFDekMsV0FBSyxVQUFVLEtBQUs7QUFDcEIsV0FBSyxXQUFXLEtBQUssSUFBSSxNQUFNLEtBQUssSUFBSSxNQUFNLEtBQUssV0FBVyxLQUFLLElBQUksQ0FBQztBQUFBLElBQzFFLENBQUM7QUFBQSxFQUNIO0FBQUEsRUFFUSxhQUFtQjtBQUN6QixXQUFPLEtBQUssVUFBVSxTQUFTLFNBQVMsR0FBRztBQUN6QyxZQUFNLFFBQVEsS0FBSyxVQUFVLFNBQVMsQ0FBQztBQUN2QyxXQUFLLFVBQVUsT0FBTyxLQUFLO0FBQUEsSUFDN0I7QUFDQSxTQUFLLFlBQVksQ0FBQztBQUNsQixTQUFLLFdBQVcsQ0FBQztBQUNqQixTQUFLLGVBQWUsQ0FBQztBQUNyQixTQUFLLGNBQWMsQ0FBQztBQUNwQixTQUFLLFVBQVUsQ0FBQztBQUNoQixTQUFLLE9BQU87QUFDWixTQUFLLFlBQVksQ0FBQztBQUNsQixTQUFLLGNBQWM7QUFDbkIsU0FBSyxjQUFjO0FBQ25CLFNBQUssYUFBYTtBQUNsQixTQUFLLGdCQUFnQjtBQUNyQixTQUFLLGVBQWU7QUFDcEIsU0FBSyxVQUFVO0FBQUEsRUFDakI7QUFBQSxFQUVRLGFBQWEsUUFBZ0IsV0FBK0I7QUFDbEUsVUFBTSxNQUFNLElBQVUsc0JBQWUsS0FBSyxJQUFJLEVBQUU7QUFDaEQsVUFBTSxNQUFNLElBQVUsc0JBQWU7QUFBQSxNQUNuQyxNQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixVQUFVO0FBQUEsUUFDUixVQUFVLEVBQUUsT0FBTyxJQUFVLGFBQU0sTUFBTSxFQUFFO0FBQUEsUUFDM0MsYUFBYSxFQUFFLE9BQU8sSUFBVSxhQUFNLFNBQVMsRUFBRTtBQUFBLE1BQ25EO0FBQUEsTUFDQSxjQUFjO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxNQVFkLGdCQUFnQjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBVWxCLENBQUM7QUFDRCxXQUFPLElBQVUsWUFBSyxLQUFLLEdBQUc7QUFBQSxFQUNoQztBQUFBLEVBRVEsa0JBQWtCLFVBQWdDO0FBQ3hELFVBQU0sUUFBUTtBQUNkLFVBQU0sTUFBTSxJQUFJLGFBQWEsUUFBUSxDQUFDO0FBQ3RDLGFBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLFVBQUksSUFBSSxDQUFDLEtBQUssS0FBSyxPQUFPLElBQUksT0FBTztBQUNyQyxVQUFJLElBQUksSUFBSSxDQUFDLElBQUksTUFBTSxLQUFLLE9BQU8sSUFBSTtBQUN2QyxVQUFJLElBQUksSUFBSSxDQUFDLElBQUksTUFBTSxLQUFLLE9BQU8sSUFBSTtBQUFBLElBQ3pDO0FBQ0EsVUFBTSxNQUFNLElBQVUsc0JBQWU7QUFDckMsUUFBSSxhQUFhLFlBQVksSUFBVSx1QkFBZ0IsS0FBSyxDQUFDLENBQUM7QUFFOUQsVUFBTSxJQUFJLFNBQVMsY0FBYyxRQUFRO0FBQ3pDLE1BQUUsUUFBUTtBQUNWLE1BQUUsU0FBUztBQUNYLFVBQU0sTUFBTSxFQUFFLFdBQVcsSUFBSTtBQUM3QixRQUFJLEtBQUs7QUFDUCxZQUFNLE9BQU8sSUFBSSxxQkFBcUIsSUFBSSxJQUFJLEdBQUcsSUFBSSxJQUFJLEVBQUU7QUFDM0QsV0FBSyxhQUFhLEdBQUcscUJBQXFCO0FBQzFDLFdBQUssYUFBYSxNQUFNLHdCQUF3QjtBQUNoRCxXQUFLLGFBQWEsR0FBRyxxQkFBcUI7QUFDMUMsVUFBSSxZQUFZO0FBQ2hCLFVBQUksU0FBUyxHQUFHLEdBQUcsSUFBSSxFQUFFO0FBQUEsSUFDM0I7QUFDQSxVQUFNLFlBQVksSUFBVSxxQkFBYyxDQUFDO0FBRTNDLFVBQU0sTUFBTSxJQUFVLHNCQUFlO0FBQUEsTUFDbkMsT0FBTztBQUFBLE1BQ1AsS0FBSztBQUFBLE1BQ0wsTUFBTTtBQUFBLE1BQ04sYUFBYTtBQUFBLE1BQ2IsU0FBUztBQUFBLE1BQ1QsWUFBWTtBQUFBLE1BQ1osVUFBZ0I7QUFBQSxJQUNsQixDQUFDO0FBQ0QsV0FBTyxJQUFVLGNBQU8sS0FBSyxHQUFHO0FBQUEsRUFDbEM7QUFBQSxFQUVRLFVBQVUsT0FBZSxhQUE0QjtBQUMzRCxTQUFLLFdBQVc7QUFDaEIsU0FBSyxRQUFRLE9BQU8sS0FBSztBQUN6QixTQUFLLGtCQUFrQixNQUFNO0FBQzdCLFNBQUssY0FBYztBQUNuQixTQUFLLGlCQUFpQjtBQUN0QixTQUFLLGlCQUFpQjtBQUN0QixTQUFLLGlCQUFpQjtBQUN0QixTQUFLLGNBQWM7QUFDbkIsU0FBSyxpQkFBaUI7QUFDdEIsU0FBSyxpQkFBaUI7QUFDdEIsU0FBSyxZQUFZO0FBQ2pCLFFBQUksYUFBYTtBQUNmLFdBQUssU0FBUyxLQUFLO0FBQ25CLFdBQUssUUFBUTtBQUFBLElBQ2Y7QUFHQSxTQUFLLE1BQU0sTUFBTSxJQUFVLFdBQUksS0FBSyxNQUFNLFVBQVUsS0FBSyxNQUFNLFNBQVMsS0FBSyxNQUFNLE1BQU07QUFDekYsU0FBSyxVQUFVLE1BQU0sT0FBTyxLQUFLLE1BQU0sT0FBTztBQUM5QyxTQUFLLFVBQVUsWUFBWSxPQUFPLEtBQUssTUFBTSxVQUFVO0FBQ3ZELFNBQUssVUFBVSxZQUFZLEtBQUssTUFBTTtBQUN0QyxTQUFLLFNBQVMsTUFBTSxPQUFPLEtBQUssTUFBTSxRQUFRO0FBQzlDLFNBQUssU0FBUyxZQUFZLEtBQUssTUFBTTtBQUVyQyxTQUFLLFVBQVUsS0FBSyxhQUFhLEtBQUssTUFBTSxRQUFRLEtBQUssTUFBTSxTQUFTO0FBQ3hFLFNBQUssVUFBVSxJQUFJLEtBQUssT0FBTztBQUUvQixVQUFNLFlBQ0osS0FBSyxNQUFNLFVBQVUsWUFBWSxLQUFLLE1BQU0sVUFBVSxhQUNsRCxVQUNBLEtBQUssTUFBTSxVQUFVLFdBQ3JCLFdBQ0EsS0FBSyxNQUFNLFVBQVUsZ0JBQ3JCLFVBQ0EsS0FBSyxNQUFNLFVBQVUsV0FDckIsV0FDQTtBQUNOLFNBQUssZUFBZSxLQUFLLGtCQUFrQixTQUFTO0FBQ3BELFNBQUssVUFBVSxJQUFJLEtBQUssWUFBWTtBQUdwQyxlQUFXLEtBQUssS0FBSyxNQUFNLFdBQVc7QUFDcEMsWUFBTSxNQUFNLEtBQUssbUJBQW1CLENBQUM7QUFDckMsV0FBSyxVQUFVLElBQUksR0FBRztBQUN0QixXQUFLLFVBQVUsS0FBSztBQUFBLFFBQ2xCLEtBQUs7QUFBQSxRQUNMLE1BQU07QUFBQSxRQUNOLGNBQWM7QUFBQSxRQUNkLE9BQU8sRUFBRTtBQUFBLFFBQ1QsUUFBUTtBQUFBLE1BQ1YsQ0FBQztBQUFBLElBQ0g7QUFHQSxlQUFXLEtBQUssS0FBSyxNQUFNLFVBQVU7QUFDbkMsWUFBTSxFQUFFLE9BQU8sS0FBSyxNQUFNLElBQUksS0FBSyxpQkFBaUIsQ0FBQztBQUNyRCxXQUFLLFVBQVUsSUFBSSxLQUFLO0FBQ3hCLFdBQUssU0FBUyxLQUFLLEVBQUUsS0FBSyxHQUFHLE1BQU0sT0FBTyxTQUFTLEtBQUssT0FBTyxVQUFVLE1BQU0sUUFBUSxPQUFPLE9BQU8sRUFBRSxDQUFDO0FBQUEsSUFDMUc7QUFHQSxlQUFXLEtBQUssS0FBSyxNQUFNLGNBQWM7QUFDdkMsWUFBTSxPQUFPLEtBQUssc0JBQXNCLEVBQUUsSUFBSTtBQUM5QyxXQUFLLFNBQVMsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsQ0FBQztBQUMvQixXQUFLLFVBQVUsSUFBSSxJQUFJO0FBQ3ZCLFdBQUssYUFBYSxLQUFLO0FBQUEsUUFDckIsSUFBSSxFQUFFO0FBQUEsUUFDTixNQUFNLEVBQUU7QUFBQSxRQUNSLEtBQUssSUFBVSxlQUFRLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDO0FBQUEsUUFDcEM7QUFBQSxRQUNBLFdBQVc7QUFBQSxNQUNiLENBQUM7QUFBQSxJQUNIO0FBR0EsZUFBVyxNQUFNLEtBQUssTUFBTSxhQUFhO0FBQ3ZDLFlBQU0sT0FBTyxLQUFLLE9BQU8sV0FBVyxjQUFjLENBQUc7QUFDckQsV0FBSyxTQUFTLElBQUksR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFDbEMsWUFBTSxRQUFRLElBQVUsa0JBQVcsU0FBVSxLQUFLLENBQUM7QUFDbkQsWUFBTSxTQUFTLElBQUksR0FBRyxHQUFLLENBQUM7QUFDNUIsV0FBSyxJQUFJLEtBQUs7QUFDZCxXQUFLLFVBQVUsSUFBSSxJQUFJO0FBQ3ZCLFdBQUssWUFBWSxLQUFLO0FBQUEsUUFDcEIsSUFBSSxHQUFHO0FBQUEsUUFDUCxLQUFLLElBQVUsZUFBUSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUFBLFFBQ3ZDO0FBQUEsUUFDQTtBQUFBLFFBQ0EsV0FBVztBQUFBLE1BQ2IsQ0FBQztBQUFBLElBQ0g7QUFHQSxlQUFXLEtBQUssS0FBSyxNQUFNLFNBQVM7QUFDbEMsWUFBTSxPQUFPLEtBQUssT0FBTyxXQUFXLFdBQVcsRUFBRSxTQUFTLFlBQVksT0FBTyxDQUFHO0FBQ2hGLFdBQUssU0FBUyxJQUFJLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDO0FBQy9CLFlBQU0sT0FBTyxJQUFVLGtCQUFXLEVBQUUsU0FBUyxZQUFZLFdBQVcsVUFBVSxLQUFLLENBQUM7QUFDcEYsV0FBSyxTQUFTLElBQUksR0FBRyxLQUFLLENBQUM7QUFDM0IsV0FBSyxJQUFJLElBQUk7QUFDYixXQUFLLFVBQVUsSUFBSSxJQUFJO0FBQ3ZCLFdBQUssUUFBUSxLQUFLO0FBQUEsUUFDaEIsSUFBSSxFQUFFO0FBQUEsUUFDTixNQUFNLEVBQUU7QUFBQSxRQUNSLEtBQUssSUFBVSxlQUFRLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDO0FBQUEsUUFDcEMsS0FBSyxJQUFVLGVBQVE7QUFBQSxRQUN2QixRQUFRLEVBQUUsT0FBTyxJQUFJLENBQUMsT0FBTyxJQUFVLGVBQVEsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLENBQUMsQ0FBQztBQUFBLFFBQ2hFLFdBQVc7QUFBQSxRQUNYLE9BQU8sRUFBRTtBQUFBLFFBQ1QsSUFBSSxFQUFFO0FBQUEsUUFDTixPQUFPLEVBQUU7QUFBQSxRQUNUO0FBQUEsUUFDQSxhQUFhO0FBQUEsUUFDYixVQUFVO0FBQUEsUUFDVixVQUFVO0FBQUEsUUFDVixPQUFPO0FBQUEsTUFDVCxDQUFDO0FBQUEsSUFDSDtBQUdBLFFBQUksS0FBSyxNQUFNLE1BQU07QUFDbkIsWUFBTSxJQUFJLEtBQUssTUFBTTtBQUNyQixZQUFNLFdBQVcsRUFBRSxZQUFZO0FBQy9CLFlBQU0sT0FBTyxLQUFLLE9BQU8sV0FBVyxVQUFVLElBQUk7QUFDbEQsV0FBSyxTQUFTLElBQUksRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLENBQUM7QUFDL0IsWUFBTSxjQUFjLEtBQUssZ0JBQWdCLGFBQWEsS0FBSztBQUMzRCxZQUFNLFlBQVksS0FBSyxnQkFBZ0IsZUFBZSxLQUFLLEtBQUssZ0JBQWdCLFVBQVUsS0FBSztBQUUvRixZQUFNLFlBQVksSUFBVSxrQkFBVyxFQUFFLE9BQU8sS0FBSyxFQUFFO0FBQ3ZELGdCQUFVLFNBQVMsSUFBSSxHQUFHLEtBQUssQ0FBQztBQUNoQyxXQUFLLElBQUksU0FBUztBQUVsQixZQUFNLFlBQVksSUFBVSxrQkFBVyxVQUFVLEVBQUUsb0JBQW9CLE1BQU0sS0FBSyxFQUFFO0FBQ3BGLGdCQUFVLFNBQVMsSUFBSSxHQUFHLE1BQU0sSUFBSTtBQUNwQyxXQUFLLElBQUksU0FBUztBQUdsQixVQUFJLGNBQWtDO0FBQ3RDLFVBQUksaUJBQW9EO0FBQ3hELFVBQUksZ0JBQWdEO0FBQ3BELFVBQUksRUFBRSxtQkFBbUI7QUFDdkIsc0JBQWMsSUFBVSxhQUFNO0FBQzlCLG9CQUFZLFNBQVMsSUFBSSxHQUFHLE1BQU0sQ0FBQztBQUVuQyx5QkFBaUIsSUFBVSw0QkFBcUI7QUFBQSxVQUM5QyxPQUFPO0FBQUEsVUFDUCxVQUFVO0FBQUEsVUFDVixtQkFBbUI7QUFBQSxVQUNuQixXQUFXO0FBQUEsVUFDWCxXQUFXO0FBQUEsVUFDWCxhQUFhO0FBQUEsVUFDYixTQUFTO0FBQUEsVUFDVCxNQUFZO0FBQUEsVUFDWixZQUFZO0FBQUEsUUFDZCxDQUFDO0FBQ0QsY0FBTSxRQUFRLElBQVUsWUFBSyxJQUFVLDJCQUFvQixNQUFNLENBQUMsR0FBRyxjQUFjO0FBQ25GLG9CQUFZLElBQUksS0FBSztBQUVyQix3QkFBZ0IsSUFBVSx5QkFBa0I7QUFBQSxVQUMxQyxPQUFPO0FBQUEsVUFDUCxXQUFXO0FBQUEsVUFDWCxhQUFhO0FBQUEsVUFDYixTQUFTO0FBQUEsUUFDWCxDQUFDO0FBQ0QsY0FBTSxPQUFPLElBQVUsWUFBSyxJQUFVLDJCQUFvQixNQUFNLENBQUMsR0FBRyxhQUFhO0FBQ2pGLG9CQUFZLElBQUksSUFBSTtBQUVwQixhQUFLLElBQUksV0FBVztBQUFBLE1BQ3RCO0FBRUEsV0FBSyxVQUFVLElBQUksSUFBSTtBQUd2QixZQUFNLFVBQVUsSUFBVSxvQkFBYSxLQUFLLE1BQU0sRUFBRTtBQUNwRCxjQUFRLFFBQVEsQ0FBQyxLQUFLLEtBQUssQ0FBQztBQUM1QixZQUFNLFVBQVUsSUFBVSx5QkFBa0I7QUFBQSxRQUMxQyxPQUFPLEVBQUU7QUFBQSxRQUNULGFBQWE7QUFBQSxRQUNiLFNBQVM7QUFBQSxRQUNULE1BQVk7QUFBQSxNQUNkLENBQUM7QUFDRCxZQUFNLFdBQVcsSUFBVSxZQUFLLFNBQVMsT0FBTztBQUNoRCxlQUFTLFNBQVMsSUFBSSxFQUFFLEdBQUcsRUFBRSxJQUFJLE1BQU0sRUFBRSxDQUFDO0FBQzFDLFdBQUssVUFBVSxJQUFJLFFBQVE7QUFFM0IsV0FBSyxPQUFPO0FBQUEsUUFDVixLQUFLO0FBQUEsUUFDTCxTQUFTLElBQVUsZUFBUSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsQ0FBQztBQUFBLFFBQ3hDLEtBQUssSUFBVSxlQUFRLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDO0FBQUEsUUFDcEMsSUFBSSxFQUFFO0FBQUEsUUFDTixPQUFPLEVBQUU7QUFBQSxRQUNUO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0EsT0FBTztBQUFBLFFBQ1AsWUFBWTtBQUFBLFFBQ1osT0FBTztBQUFBLFFBQ1AsVUFBVSxRQUFRLEVBQUUsaUJBQWlCO0FBQUEsUUFDckMsZ0JBQWdCLEVBQUUsb0JBQXFCLEVBQUUsaUJBQWlCLENBQUMsS0FBSyxJQUFLO0FBQUEsUUFDckUsaUJBQWlCO0FBQUEsUUFDakIsZ0JBQWdCO0FBQUEsUUFDaEIsYUFBYTtBQUFBLFFBQ2IsZUFBZTtBQUFBLFFBQ2YsVUFBVTtBQUFBLFFBQ1YsT0FBTztBQUFBLFFBQ1AsUUFBUTtBQUFBLE1BQ1Y7QUFBQSxJQUNGO0FBR0EsZUFBVyxNQUFNLEtBQUssTUFBTSxPQUFPO0FBQ2pDLFlBQU0sTUFBTSxLQUFLLGVBQWUsR0FBRyxNQUFNLEdBQUcsU0FBUyxDQUFHO0FBQ3hELFVBQUksU0FBUyxJQUFJLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQ2pDLFVBQUksR0FBRyxLQUFNLEtBQUksU0FBUyxJQUFJLEdBQUc7QUFDakMsV0FBSyxVQUFVLElBQUksR0FBRztBQUFBLElBQ3hCO0FBR0EsU0FBSyxpQkFBaUIsS0FBSyxNQUFNLE1BQU07QUFHdkMsU0FBSyxhQUFhLEtBQUssT0FBTyxXQUFXLFlBQVksQ0FBRztBQUN4RCxTQUFLLFVBQVUsSUFBSSxLQUFLLE1BQU0sTUFBTSxHQUFHLEtBQUssTUFBTSxNQUFNLEdBQUcsS0FBSyxNQUFNLE1BQU0sQ0FBQztBQUM3RSxTQUFLLFdBQVcsS0FBSyxLQUFLLFNBQVM7QUFDbkMsU0FBSyxVQUFVLElBQUksR0FBRyxHQUFHLENBQUM7QUFDMUIsU0FBSyxZQUFZO0FBQ2pCLFNBQUssV0FBVyxTQUFTLEtBQUssS0FBSyxTQUFTO0FBQzVDLFVBQU0sU0FBUyxJQUFVLGtCQUFXLFNBQVUsS0FBSyxHQUFHO0FBQ3RELFdBQU8sU0FBUyxJQUFJLEdBQUcsS0FBSyxDQUFDO0FBQzdCLFNBQUssV0FBVyxJQUFJLE1BQU07QUFDMUIsU0FBSyxVQUFVLElBQUksS0FBSyxVQUFVO0FBRWxDLFNBQUssYUFBYSxLQUFLLE9BQU8sV0FBVyxlQUFlLENBQUc7QUFDM0QsU0FBSyxVQUFVLEtBQUssS0FBSyxTQUFTO0FBQ2xDLFNBQUssVUFBVSxJQUFJLEdBQUcsR0FBRyxDQUFDO0FBQzFCLFNBQUssWUFBWTtBQUNqQixTQUFLLFdBQVcsVUFBVTtBQUMxQixVQUFNLFNBQVMsSUFBVSxrQkFBVyxVQUFVLEtBQUssR0FBRztBQUN0RCxXQUFPLFNBQVMsSUFBSSxHQUFHLEtBQUssQ0FBQztBQUM3QixTQUFLLFdBQVcsSUFBSSxNQUFNO0FBQzFCLFNBQUssVUFBVSxJQUFJLEtBQUssVUFBVTtBQUdsQyxVQUFNLFNBQVMsSUFBVSxvQkFBYSxLQUFLLEtBQUssSUFBSSxHQUFHLENBQUMsS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEdBQUc7QUFDcEYsV0FBTyxRQUFRLENBQUMsS0FBSyxLQUFLLENBQUM7QUFDM0IsVUFBTSxTQUFTLElBQVUseUJBQWtCO0FBQUEsTUFDekMsT0FBTztBQUFBLE1BQ1AsYUFBYTtBQUFBLE1BQ2IsU0FBUztBQUFBLE1BQ1QsTUFBWTtBQUFBLElBQ2QsQ0FBQztBQUNELFNBQUssZ0JBQWdCLElBQVUsWUFBSyxRQUFRLE1BQU07QUFDbEQsU0FBSyxjQUFjLFVBQVU7QUFDN0IsU0FBSyxVQUFVLElBQUksS0FBSyxhQUFhO0FBR3JDLFNBQUssU0FBUztBQUNkLFNBQUssV0FBVztBQUNoQixTQUFLLFNBQVMsS0FBSyxLQUFLLFNBQVMsRUFBRSxJQUFJLElBQVUsZUFBUSxHQUFHLEtBQUssQ0FBQyxDQUFDO0FBQ25FLFNBQUssYUFBYSxDQUFHO0FBQ3JCLFNBQUssUUFBUTtBQUFBLEVBQ2Y7QUFBQSxFQUVRLG1CQUFtQixHQUFnQztBQUN6RCxRQUFJLEVBQUUsU0FBUyxjQUFjO0FBRTNCLFlBQU0sUUFBUSxJQUFVLGFBQU07QUFDOUIsWUFBTSxTQUFTLElBQUksRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLENBQUM7QUFDaEMsWUFBTSxXQUFXLElBQVUsNEJBQXFCO0FBQUEsUUFDOUMsT0FBTztBQUFBLFFBQ1AsV0FBVztBQUFBLFFBQ1gsV0FBVztBQUFBLFFBQ1gsVUFBVTtBQUFBLFFBQ1YsbUJBQW1CO0FBQUEsTUFDckIsQ0FBQztBQUNELFlBQU0sVUFBVSxJQUFVLDRCQUFxQjtBQUFBLFFBQzdDLE9BQU87QUFBQSxRQUNQLFVBQVU7QUFBQSxRQUNWLG1CQUFtQjtBQUFBLFFBQ25CLGFBQWE7QUFBQSxRQUNiLFNBQVM7QUFBQSxNQUNYLENBQUM7QUFFRCxZQUFNLFVBQVUsSUFBVSxtQkFBWSxFQUFFLEdBQUcsTUFBTSxFQUFFLENBQUM7QUFDcEQsWUFBTSxVQUFVLElBQVUsWUFBSyxTQUFTLFFBQVE7QUFDaEQsY0FBUSxTQUFTLElBQUksRUFBRSxJQUFJLE1BQU07QUFDakMsWUFBTSxVQUFVLElBQVUsWUFBSyxTQUFTLFFBQVE7QUFDaEQsY0FBUSxTQUFTLElBQUksQ0FBQyxFQUFFLElBQUksTUFBTTtBQUNsQyxZQUFNLElBQUksU0FBUyxPQUFPO0FBRzFCLFlBQU0sT0FBTyxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sS0FBSyxJQUFJLEVBQUUsR0FBRyxFQUFFLENBQUMsSUFBSSxJQUFJLENBQUM7QUFDOUQsWUFBTSxTQUFTLElBQVUsd0JBQWlCLE1BQU0sTUFBTSxFQUFFLEdBQUcsQ0FBQztBQUM1RCxlQUFTLElBQUksR0FBRyxJQUFJLE1BQU0sS0FBSztBQUM3QixjQUFNLElBQUksU0FBUyxJQUFJLElBQUksS0FBSyxPQUFPLEtBQUs7QUFDNUMsY0FBTSxNQUFNLElBQVUsWUFBSyxRQUFRLFFBQVE7QUFDM0MsWUFBSSxFQUFFLEtBQUssRUFBRSxFQUFHLEtBQUksU0FBUyxJQUFJLEtBQUssRUFBRSxJQUFJO0FBQUEsWUFDdkMsS0FBSSxTQUFTLElBQUksS0FBSyxFQUFFLElBQUk7QUFDakMsWUFBSSxhQUFhO0FBQ2pCLGNBQU0sSUFBSSxHQUFHO0FBQUEsTUFDZjtBQUVBLFlBQU0sT0FBTyxJQUFVLFlBQUssSUFBVSxtQkFBWSxFQUFFLElBQUksS0FBSyxFQUFFLElBQUksS0FBSyxFQUFFLElBQUksR0FBRyxHQUFHLE9BQU87QUFDM0YsWUFBTSxJQUFJLElBQUk7QUFDZCxhQUFPO0FBQUEsSUFDVDtBQUVBLFFBQUksRUFBRSxTQUFTLGNBQWM7QUFDM0IsWUFBTSxRQUFRLElBQVUsYUFBTTtBQUM5QixZQUFNLFNBQVMsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsQ0FBQztBQUNoQyxZQUFNQyxPQUFNLEtBQUssT0FBTyxXQUFXLFVBQVUsS0FBSyxJQUFJLEdBQUcsRUFBRSxJQUFJLENBQUMsR0FBRyxLQUFLLElBQUksR0FBRyxFQUFFLElBQUksQ0FBQyxDQUFDO0FBQ3ZGLFlBQU1DLE9BQU0sSUFBVSw0QkFBcUI7QUFBQSxRQUN6QyxLQUFLRCxRQUFPO0FBQUEsUUFDWixPQUFPO0FBQUEsUUFDUCxXQUFXO0FBQUEsUUFDWCxXQUFXO0FBQUEsTUFDYixDQUFDO0FBQ0QsWUFBTSxPQUFPLElBQVUsWUFBSyxJQUFVLG1CQUFZLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDLEdBQUdDLElBQUc7QUFDckUsV0FBSyxhQUFhO0FBQ2xCLFdBQUssZ0JBQWdCO0FBQ3JCLFlBQU0sSUFBSSxJQUFJO0FBR2QsWUFBTSxPQUFPLElBQVU7QUFBQSxRQUNyQixJQUFVLDBCQUFtQixNQUFNLENBQUM7QUFBQSxRQUNwQyxJQUFVLDRCQUFxQjtBQUFBLFVBQzdCLE9BQU87QUFBQSxVQUNQLFVBQVU7QUFBQSxVQUNWLG1CQUFtQjtBQUFBLFVBQ25CLFdBQVc7QUFBQSxRQUNiLENBQUM7QUFBQSxNQUNIO0FBQ0EsV0FBSyxTQUFTLElBQUksRUFBRSxJQUFJLE1BQU07QUFDOUIsWUFBTSxJQUFJLElBQUk7QUFDZCxhQUFPO0FBQUEsSUFDVDtBQUVBLFVBQU0sT0FBTyxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sRUFBRSxJQUFJLENBQUMsQ0FBQztBQUM1QyxVQUFNLE9BQU8sS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLEVBQUUsSUFBSSxDQUFDLENBQUM7QUFDNUMsVUFBTSxTQUFTLEVBQUUsU0FBUyxTQUFTLFdBQVcsS0FBSyxNQUFNO0FBQ3pELFVBQU0sTUFBTSxLQUFLLE9BQU8sV0FBVyxRQUFRLE1BQU0sSUFBSTtBQUNyRCxVQUFNLE1BQU0sSUFBVSw0QkFBcUI7QUFBQSxNQUN6QyxLQUFLLE9BQU87QUFBQSxNQUNaLE9BQU8sRUFBRSxVQUFVLEVBQUUsU0FBUyxXQUFXLFdBQVc7QUFBQSxNQUNwRCxXQUFXLEVBQUUsU0FBUyxXQUFXLE9BQU87QUFBQSxNQUN4QyxXQUFXLEVBQUUsU0FBUyxXQUFXLE9BQU87QUFBQSxJQUMxQyxDQUFDO0FBQ0QsVUFBTSxPQUFPLElBQVUsWUFBSyxJQUFVLG1CQUFZLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDLEdBQUcsR0FBRztBQUNyRSxTQUFLLFNBQVMsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsQ0FBQztBQUMvQixTQUFLLGdCQUFnQjtBQUNyQixTQUFLLGFBQWEsRUFBRSxTQUFTLFVBQVUsRUFBRSxTQUFTO0FBQ2xELFdBQU87QUFBQSxFQUNUO0FBQUEsRUFFUSxpQkFBaUIsR0FBZ0Y7QUFDdkcsVUFBTSxRQUFRLElBQVUsYUFBTTtBQUM5QixVQUFNLFNBQVMsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsQ0FBQztBQUVoQyxRQUFJLEVBQUUsU0FBUyxhQUFhO0FBQzFCLFlBQU1DLFFBQU8sSUFBVTtBQUFBLFFBQ3JCLElBQVUsd0JBQWlCLEdBQUssTUFBTSxNQUFNLENBQUM7QUFBQSxRQUM3QyxJQUFVLDRCQUFxQixFQUFFLE9BQU8sU0FBVSxXQUFXLE1BQU0sV0FBVyxLQUFLLENBQUM7QUFBQSxNQUN0RjtBQUNBLE1BQUFBLE1BQUssU0FBUyxJQUFJO0FBQ2xCLE1BQUFBLE1BQUssZ0JBQWdCO0FBQ3JCLFlBQU0sSUFBSUEsS0FBSTtBQUVkLFlBQU0sV0FBVyxJQUFVO0FBQUEsUUFDekIsSUFBVSxxQkFBYyxNQUFNLE9BQU8sR0FBRyxFQUFFO0FBQUEsUUFDMUMsSUFBVSw0QkFBcUI7QUFBQSxVQUM3QixPQUFPO0FBQUEsVUFDUCxVQUFVO0FBQUEsVUFDVixtQkFBbUI7QUFBQSxVQUNuQixXQUFXO0FBQUEsUUFDYixDQUFDO0FBQUEsTUFDSDtBQUNBLGVBQVMsU0FBUyxJQUFJLEtBQUssS0FBSztBQUNoQyxlQUFTLFNBQVMsSUFBSTtBQUN0QixZQUFNLElBQUksUUFBUTtBQUVsQixZQUFNQyxPQUFNLElBQVU7QUFBQSxRQUNwQixJQUFVLDBCQUFtQixNQUFNLENBQUM7QUFBQSxRQUNwQyxJQUFVLDRCQUFxQjtBQUFBLFVBQzdCLE9BQU87QUFBQSxVQUNQLFVBQVU7QUFBQSxVQUNWLG1CQUFtQjtBQUFBLFVBQ25CLFdBQVc7QUFBQSxVQUNYLFdBQVc7QUFBQSxRQUNiLENBQUM7QUFBQSxNQUNIO0FBQ0EsTUFBQUEsS0FBSSxTQUFTLElBQUk7QUFDakIsWUFBTSxJQUFJQSxJQUFHO0FBRWIsWUFBTUMsTUFBSyxJQUFVLGtCQUFXLFVBQVUsS0FBSyxFQUFFO0FBQ2pELE1BQUFBLElBQUcsU0FBUyxJQUFJO0FBQ2hCLFlBQU0sSUFBSUEsR0FBRTtBQUVaLGFBQU8sRUFBRSxPQUFPLEtBQUFELE1BQUssT0FBT0MsSUFBRztBQUFBLElBQ2pDO0FBRUEsVUFBTSxPQUFPLElBQVU7QUFBQSxNQUNyQixJQUFVLHdCQUFpQixNQUFNLEtBQUssTUFBTSxFQUFFO0FBQUEsTUFDOUMsSUFBVSw0QkFBcUIsRUFBRSxPQUFPLFNBQVUsV0FBVyxLQUFLLFdBQVcsSUFBSSxDQUFDO0FBQUEsSUFDcEY7QUFDQSxTQUFLLFNBQVMsSUFBSTtBQUNsQixTQUFLLGdCQUFnQjtBQUNyQixVQUFNLElBQUksSUFBSTtBQUVkLFVBQU0sWUFBWSxFQUFFLFNBQVM7QUFDN0IsVUFBTSxTQUFTLFlBQVksSUFBVSwwQkFBbUIsTUFBTSxDQUFDLElBQUksSUFBVSx3QkFBaUIsTUFBTSxNQUFNLE1BQU0sRUFBRTtBQUNsSCxVQUFNLFNBQVMsSUFBVSw0QkFBcUI7QUFBQSxNQUM1QyxPQUFPLFlBQVksVUFBVztBQUFBLE1BQzlCLFVBQVUsWUFBWSxVQUFXO0FBQUEsTUFDakMsbUJBQW1CO0FBQUEsTUFDbkIsV0FBVztBQUFBLElBQ2IsQ0FBQztBQUNELFVBQU0sTUFBTSxJQUFVLFlBQUssUUFBUSxNQUFNO0FBQ3pDLFFBQUksU0FBUyxJQUFJLFlBQVksT0FBTztBQUNwQyxVQUFNLElBQUksR0FBRztBQUViLFVBQU0sS0FBSyxJQUFVLGtCQUFXLFlBQVksVUFBVyxVQUFVLEtBQUssQ0FBQztBQUN2RSxPQUFHLFNBQVMsSUFBSTtBQUNoQixVQUFNLElBQUksRUFBRTtBQUVaLFdBQU8sRUFBRSxPQUFPLEtBQUssT0FBTyxHQUFHO0FBQUEsRUFDakM7QUFBQSxFQUVRLHNCQUFzQixNQUFpRTtBQUM3RixRQUFJLFNBQVMsYUFBYTtBQUN4QixZQUFNLElBQUksS0FBSyxPQUFPLFdBQVcsYUFBYSxDQUFHO0FBQ2pELFlBQU0sSUFBSSxJQUFVLGtCQUFXLFNBQVUsR0FBSyxDQUFDO0FBQy9DLFFBQUUsU0FBUyxJQUFJO0FBQ2YsUUFBRSxJQUFJLENBQUM7QUFDUCxhQUFPO0FBQUEsSUFDVDtBQUNBLFVBQU0sSUFBSSxJQUFVLGFBQU07QUFDMUIsUUFBSSxTQUFTLFFBQVE7QUFDbkIsWUFBTSxPQUFPLElBQVU7QUFBQSxRQUNyQixJQUFVLHdCQUFpQixNQUFNLE1BQU0sTUFBTSxFQUFFO0FBQUEsUUFDL0MsSUFBVSw0QkFBcUI7QUFBQSxVQUM3QixPQUFPO0FBQUEsVUFDUCxVQUFVO0FBQUEsVUFDVixtQkFBbUI7QUFBQSxVQUNuQixXQUFXO0FBQUEsVUFDWCxXQUFXO0FBQUEsUUFDYixDQUFDO0FBQUEsTUFDSDtBQUNBLFdBQUssU0FBUyxJQUFJLEtBQUssS0FBSztBQUM1QixRQUFFLElBQUksSUFBSTtBQUFBLElBQ1osV0FBVyxTQUFTLE9BQU87QUFDekIsWUFBTSxNQUFNLElBQVUsNEJBQXFCO0FBQUEsUUFDekMsT0FBTztBQUFBLFFBQ1AsVUFBVTtBQUFBLFFBQ1YsbUJBQW1CO0FBQUEsUUFDbkIsV0FBVztBQUFBLFFBQ1gsV0FBVztBQUFBLE1BQ2IsQ0FBQztBQUNELFlBQU0sT0FBTyxJQUFVLFlBQUssSUFBVSxxQkFBYyxNQUFNLE1BQU0sR0FBRyxFQUFFLEdBQUcsR0FBRztBQUMzRSxXQUFLLFNBQVMsSUFBSTtBQUNsQixZQUFNLFFBQVEsSUFBVSxZQUFLLElBQVUsbUJBQVksTUFBTSxNQUFNLElBQUksR0FBRyxHQUFHO0FBQ3pFLFlBQU0sU0FBUyxJQUFJO0FBQ25CLFlBQU0sUUFBUSxJQUFVLFlBQUssSUFBVSxtQkFBWSxNQUFNLE1BQU0sSUFBSSxHQUFHLEdBQUc7QUFDekUsWUFBTSxTQUFTLElBQUksTUFBTSxPQUFPLENBQUM7QUFDakMsUUFBRSxJQUFJLE1BQU0sT0FBTyxLQUFLO0FBQ3hCLFlBQU0sSUFBSSxJQUFVLGtCQUFXLFVBQVUsS0FBSyxDQUFDO0FBQy9DLFFBQUUsSUFBSSxDQUFDO0FBQUEsSUFDVCxPQUFPO0FBRUwsWUFBTSxRQUFRLElBQVU7QUFBQSxRQUN0QixJQUFVLG1CQUFZLE1BQU0sTUFBTSxJQUFJO0FBQUEsUUFDdEMsSUFBVSw0QkFBcUIsRUFBRSxPQUFPLFNBQVUsV0FBVyxNQUFNLFdBQVcsS0FBSyxDQUFDO0FBQUEsTUFDdEY7QUFDQSxZQUFNLE9BQU8sSUFBVTtBQUFBLFFBQ3JCLElBQVUsbUJBQVksS0FBTSxNQUFNLElBQUk7QUFBQSxRQUN0QyxJQUFVLDRCQUFxQjtBQUFBLFVBQzdCLE9BQU87QUFBQSxVQUNQLFVBQVU7QUFBQSxVQUNWLG1CQUFtQjtBQUFBLFVBQ25CLFdBQVc7QUFBQSxVQUNYLFdBQVc7QUFBQSxRQUNiLENBQUM7QUFBQSxNQUNIO0FBQ0EsV0FBSyxTQUFTLElBQUk7QUFDbEIsUUFBRSxJQUFJLE9BQU8sSUFBSTtBQUFBLElBQ25CO0FBQ0EsV0FBTztBQUFBLEVBQ1Q7QUFBQSxFQUVRLGVBQWUsTUFBYyxPQUErQjtBQUNsRSxRQUFJLFNBQVMsUUFBUTtBQUNuQixhQUFPLEtBQUssT0FBTyxXQUFXLGdCQUFnQixLQUFLO0FBQUEsSUFDckQ7QUFDQSxVQUFNLElBQUksSUFBVSxhQUFNO0FBQzFCLFFBQUksU0FBUyxTQUFTO0FBQ3BCLFlBQU0sT0FBTyxJQUFVO0FBQUEsUUFDckIsSUFBVSx3QkFBaUIsTUFBTSxLQUFLLEtBQUssQ0FBQztBQUFBLFFBQzVDLElBQVUsNEJBQXFCLEVBQUUsT0FBTyxTQUFVLFdBQVcsS0FBSyxXQUFXLElBQUksQ0FBQztBQUFBLE1BQ3BGO0FBQ0EsV0FBSyxTQUFTLElBQUk7QUFDbEIsWUFBTSxRQUFRLElBQVU7QUFBQSxRQUN0QixJQUFVLDBCQUFtQixNQUFNLENBQUM7QUFBQSxRQUNwQyxJQUFVLDRCQUFxQjtBQUFBLFVBQzdCLE9BQU87QUFBQSxVQUNQLFVBQVU7QUFBQSxVQUNWLG1CQUFtQjtBQUFBLFFBQ3JCLENBQUM7QUFBQSxNQUNIO0FBQ0EsWUFBTSxTQUFTLElBQUk7QUFDbkIsWUFBTSxJQUFJLElBQVUsa0JBQVcsVUFBVSxLQUFLLEVBQUU7QUFDaEQsUUFBRSxTQUFTLElBQUk7QUFDZixRQUFFLElBQUksTUFBTSxPQUFPLENBQUM7QUFBQSxJQUN0QixXQUFXLFNBQVMsV0FBVztBQUM3QixZQUFNLE1BQU0sSUFBVSw0QkFBcUI7QUFBQSxRQUN6QyxPQUFPO0FBQUEsUUFDUCxVQUFVO0FBQUEsUUFDVixtQkFBbUI7QUFBQSxRQUNuQixXQUFXO0FBQUEsTUFDYixDQUFDO0FBQ0QsWUFBTSxLQUFLLElBQVUsWUFBSyxJQUFVLG9CQUFhLE1BQU0sS0FBSyxDQUFDLEdBQUcsR0FBRztBQUNuRSxTQUFHLFNBQVMsSUFBSTtBQUNoQixZQUFNLEtBQUssSUFBVSxZQUFLLElBQVUsb0JBQWEsTUFBTSxLQUFLLENBQUMsR0FBRyxHQUFHO0FBQ25FLFNBQUcsU0FBUyxJQUFJLE1BQU0sS0FBSyxHQUFHO0FBQzlCLFNBQUcsU0FBUyxJQUFJO0FBQ2hCLFlBQU0sSUFBSSxJQUFVLGtCQUFXLFNBQVUsS0FBSyxFQUFFO0FBQ2hELFFBQUUsU0FBUyxJQUFJO0FBQ2YsUUFBRSxJQUFJLElBQUksSUFBSSxDQUFDO0FBQUEsSUFDakIsT0FBTztBQUVMLFlBQU0sTUFBTSxJQUFVO0FBQUEsUUFDcEIsSUFBVSx3QkFBaUIsTUFBTSxNQUFNLEtBQUssRUFBRTtBQUFBLFFBQzlDLElBQVUsNEJBQXFCO0FBQUEsVUFDN0IsS0FBSyxLQUFLLE9BQU8sV0FBVyxVQUFVLEdBQUcsQ0FBQyxLQUFLO0FBQUEsVUFDL0MsT0FBTztBQUFBLFVBQ1AsV0FBVztBQUFBLFFBQ2IsQ0FBQztBQUFBLE1BQ0g7QUFDQSxVQUFJLFNBQVMsSUFBSTtBQUNqQixVQUFJLGFBQWE7QUFDakIsVUFBSSxnQkFBZ0I7QUFDcEIsUUFBRSxJQUFJLEdBQUc7QUFBQSxJQUNYO0FBQ0EsTUFBRSxNQUFNLFVBQVUsS0FBSztBQUN2QixXQUFPO0FBQUEsRUFDVDtBQUFBLEVBRVEsaUJBQWlCLEtBQWlCO0FBQ3hDLFVBQU0sSUFBSSxJQUFVLGFBQU07QUFDMUIsTUFBRSxTQUFTLElBQUksSUFBSSxHQUFHLElBQUksR0FBRyxJQUFJLENBQUM7QUFDbEMsVUFBTSxVQUFVLElBQVUsNEJBQXFCLEVBQUUsT0FBTyxTQUFVLFdBQVcsTUFBTSxXQUFXLElBQUksQ0FBQztBQUNuRyxVQUFNLE9BQU8sSUFBVSxZQUFLLElBQVUscUJBQWMsS0FBSyxNQUFNLElBQUksSUFBSSxLQUFLLEVBQUUsR0FBRyxPQUFPO0FBQ3hGLFNBQUssU0FBUyxJQUFJO0FBQ2xCLFVBQU0sS0FBSyxJQUFVLFlBQUssSUFBVSxtQkFBWSxNQUFNLEtBQUssSUFBSSxHQUFHLE9BQU87QUFDekUsT0FBRyxTQUFTLElBQUksTUFBTSxLQUFLLENBQUM7QUFDNUIsVUFBTSxLQUFLLElBQVUsWUFBSyxJQUFVLG1CQUFZLE1BQU0sS0FBSyxJQUFJLEdBQUcsT0FBTztBQUN6RSxPQUFHLFNBQVMsSUFBSSxLQUFLLEtBQUssQ0FBQztBQUUzQixVQUFNLE9BQU8sSUFBVTtBQUFBLE1BQ3JCLElBQVUsc0JBQWUsTUFBTSxFQUFFO0FBQUEsTUFDakMsSUFBVSw0QkFBcUI7QUFBQSxRQUM3QixPQUFPO0FBQUEsUUFDUCxVQUFVO0FBQUEsUUFDVixtQkFBbUI7QUFBQSxRQUNuQixhQUFhO0FBQUEsUUFDYixTQUFTO0FBQUEsUUFDVCxNQUFZO0FBQUEsTUFDZCxDQUFDO0FBQUEsSUFDSDtBQUNBLFNBQUssT0FBTztBQUNaLFNBQUssU0FBUyxJQUFJO0FBRWxCLFVBQU0sUUFBUSxJQUFVLGtCQUFXLFNBQVUsS0FBSyxFQUFFO0FBQ3BELFVBQU0sU0FBUyxJQUFJO0FBQ25CLE1BQUUsSUFBSSxNQUFNLElBQUksSUFBSSxNQUFNLEtBQUs7QUFDL0IsU0FBSyxVQUFVLElBQUksQ0FBQztBQUNwQixTQUFLLGNBQWM7QUFDbkIsU0FBSyxjQUFjO0FBQUEsRUFDckI7QUFBQSxFQUVRLGVBQWUsS0FBb0IsVUFBa0IsUUFBUSxJQUFJLFFBQVEsS0FBVztBQUMxRixVQUFNLE1BQU0sSUFBVSx5QkFBa0IsRUFBRSxPQUFPLFVBQVUsYUFBYSxNQUFNLFNBQVMsRUFBRSxDQUFDO0FBQzFGLGFBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLFlBQU0sSUFBSSxJQUFVLFlBQUssS0FBSyxTQUFTLElBQUksTUFBTSxDQUFDO0FBQ2xELFFBQUUsU0FBUyxLQUFLLEdBQUc7QUFDbkIsWUFBTSxNQUFNLEtBQUssT0FBTyxJQUFJLEtBQUssS0FBSztBQUN0QyxZQUFNLE9BQU8sT0FBTyxLQUFLLE9BQU8sSUFBSSxRQUFRO0FBQzVDLFlBQU0sTUFBTSxJQUFVLGVBQVEsS0FBSyxJQUFJLEdBQUcsSUFBSSxLQUFLLE1BQU0sS0FBSyxPQUFPLElBQUksUUFBUSxLQUFLLEtBQUssSUFBSSxHQUFHLElBQUksR0FBRztBQUN6RyxXQUFLLFVBQVUsSUFBSSxDQUFDO0FBQ3BCLFdBQUssVUFBVSxLQUFLLEVBQUUsTUFBTSxHQUFHLEtBQUssTUFBTSxPQUFPLEtBQUssT0FBTyxJQUFJLE1BQU0sU0FBUyxJQUFJLENBQUM7QUFBQSxJQUN2RjtBQUFBLEVBQ0Y7QUFBQTtBQUFBO0FBQUE7QUFBQSxFQUtPLHNCQUE0QjtBQUNqQyxRQUFJLEtBQUssV0FBVyxVQUFXO0FBQy9CLFNBQUssTUFBTSxPQUFPO0FBQ2xCLFFBQUksQ0FBQyxLQUFLLGdCQUFnQjtBQUN4QixXQUFLLGlCQUFpQjtBQUN0QixXQUFLLGlCQUFpQjtBQUN0QixXQUFLLGNBQWM7QUFFbkIsWUFBTSxPQUFPLENBQUMsS0FBSyxJQUFJLEtBQUssU0FBUztBQUNyQyxZQUFNLE9BQU8sQ0FBQyxLQUFLLElBQUksS0FBSyxTQUFTO0FBQ3JDLFdBQUssVUFBVTtBQUFBLFFBQ2IsS0FBSyxVQUFVLElBQUksT0FBTztBQUFBLFFBQzFCLEtBQUssVUFBVTtBQUFBLFFBQ2YsS0FBSyxVQUFVLElBQUksT0FBTztBQUFBLE1BQzVCO0FBQ0EsV0FBSyxZQUFZLEtBQUs7QUFDdEIsVUFBSSxLQUFLLFdBQVksTUFBSyxXQUFXLFVBQVU7QUFDL0MsV0FBSyxNQUFNLEtBQUssaUJBQWlCLEdBQUc7QUFDcEMsV0FBSyxlQUFlLEtBQUssVUFBVSxNQUFNLEVBQUUsSUFBSSxJQUFVLGVBQVEsR0FBRyxHQUFHLENBQUMsQ0FBQyxHQUFHLFVBQVUsSUFBSSxHQUFHO0FBQUEsSUFDL0YsT0FBTztBQUNMLFdBQUssY0FBYyxLQUFLLGdCQUFnQixXQUFXLFdBQVc7QUFDOUQsV0FBSyxNQUFNLEtBQUssaUJBQWlCLEdBQUc7QUFBQSxJQUN0QztBQUNBLFNBQUssUUFBUTtBQUFBLEVBQ2Y7QUFBQSxFQUVPLHNCQUE0QjtBQUNqQyxRQUFJLEtBQUssV0FBVyxhQUFhLENBQUMsS0FBSyxlQUFnQjtBQUN2RCxTQUFLLE1BQU0sT0FBTztBQUNsQixTQUFLLGVBQWUsS0FBSyxVQUFVLE1BQU0sRUFBRSxJQUFJLElBQVUsZUFBUSxHQUFHLEdBQUcsQ0FBQyxDQUFDLEdBQUcsU0FBVSxJQUFJLENBQUc7QUFDN0YsU0FBSyxpQkFBaUI7QUFDdEIsU0FBSyxpQkFBaUI7QUFDdEIsU0FBSyxjQUFjO0FBQ25CLFNBQUssaUJBQWlCO0FBQ3RCLFNBQUssVUFBVSxLQUFLLEtBQUssU0FBUztBQUNsQyxRQUFJLEtBQUssV0FBWSxNQUFLLFdBQVcsVUFBVTtBQUMvQyxRQUFJLEtBQUssV0FBWSxNQUFLLFdBQVcsVUFBVTtBQUMvQyxlQUFXLEtBQUssS0FBSyxRQUFTLEdBQUUsY0FBYztBQUM5QyxTQUFLLE1BQU0sS0FBSyxVQUFVLElBQUk7QUFDOUIsU0FBSyxRQUFRO0FBQUEsRUFDZjtBQUFBLEVBRU8sc0JBQTRCO0FBQ2pDLFFBQUksS0FBSyxXQUFXLFVBQVc7QUFDL0IsUUFBSSxDQUFDLEtBQUssS0FBSyxrQkFBa0IsS0FBSyxNQUFNLFFBQVEsR0FBRztBQUNyRCxXQUFLLEtBQUssU0FBUyxtREFBbUQ7QUFDdEU7QUFBQSxJQUNGO0FBQ0EsUUFBSSxDQUFDLEtBQUssZ0JBQWdCO0FBQ3hCLFdBQUssb0JBQW9CO0FBQUEsSUFDM0I7QUFDQSxTQUFLLGlCQUFpQixDQUFDLEtBQUs7QUFDNUIsUUFBSSxLQUFLLGdCQUFnQjtBQUN2QixXQUFLLGNBQWM7QUFDbkIsV0FBSyxLQUFLLFNBQVMsZ0RBQWdEO0FBQUEsSUFDckUsT0FBTztBQUNMLFdBQUssS0FBSyxTQUFTLHlCQUF5QjtBQUFBLElBQzlDO0FBQ0EsU0FBSyxNQUFNLEtBQUssVUFBVSxJQUFJO0FBQzlCLFNBQUssUUFBUTtBQUFBLEVBQ2Y7QUFBQSxFQUVPLHNCQUE0QjtBQUNqQyxRQUFJLEtBQUssV0FBVyxhQUFhLEtBQUssaUJBQWlCLEVBQUc7QUFDMUQsU0FBSyxNQUFNLE9BQU87QUFDbEIsU0FBSyxpQkFBaUI7QUFDdEIsU0FBSyxZQUFZO0FBRWpCLFVBQU0sTUFBTSxLQUFLLGdCQUFnQixXQUFXLEtBQUssWUFBWSxLQUFLO0FBQ2xFLFVBQU0sTUFBTSxLQUFLLGdCQUFnQixXQUFXLEtBQUssWUFBWSxLQUFLO0FBQ2xFLFNBQUssUUFBUSxJQUFJLENBQUMsS0FBSyxJQUFJLEdBQUcsR0FBRyxHQUFHLENBQUMsS0FBSyxJQUFJLEdBQUcsQ0FBQyxFQUFFLFVBQVU7QUFFOUQsU0FBSyxNQUFNLEtBQUssUUFBUSxHQUFHO0FBQzNCLFFBQUksS0FBSyxlQUFlO0FBQ3RCLFdBQUssY0FBYyxTQUFTLElBQUksSUFBSSxJQUFJLEtBQUssUUFBUSxJQUFJLEtBQUssSUFBSSxJQUFJLEdBQUssSUFBSSxJQUFJLEtBQUssUUFBUSxJQUFJLEdBQUc7QUFDdkcsV0FBSyxjQUFjLFNBQVMsSUFBSTtBQUNoQyxXQUFLLGNBQWMsVUFBVTtBQUM3QixXQUFLLGlCQUFpQjtBQUFBLElBQ3hCO0FBQ0EsU0FBSyxlQUFlLElBQUksTUFBTSxFQUFFLElBQUksSUFBVSxlQUFRLEtBQUssUUFBUSxJQUFJLEtBQUssR0FBSyxLQUFLLFFBQVEsSUFBSSxHQUFHLENBQUMsR0FBRyxVQUFVLElBQUksR0FBRztBQUUxSCxVQUFNLGVBQWUsSUFBSSxNQUFNLEVBQUUsZ0JBQWdCLEtBQUssU0FBUyxHQUFHO0FBQ2xFLFVBQU0sTUFBTSxLQUFLLGdCQUFnQixXQUFXLEtBQUs7QUFHakQsZUFBVyxLQUFLLEtBQUssU0FBUztBQUM1QixVQUFJLENBQUMsRUFBRSxNQUFPO0FBQ2QsVUFBSSxFQUFFLElBQUksV0FBVyxZQUFZLElBQUksS0FBSztBQUN4QyxVQUFFLE1BQU07QUFDUixVQUFFLFdBQVc7QUFDYixhQUFLLE1BQU0sS0FBSyxPQUFPLElBQUk7QUFDM0IsYUFBSyxlQUFlLEVBQUUsSUFBSSxNQUFNLEVBQUUsSUFBSSxJQUFVLGVBQVEsR0FBRyxLQUFLLENBQUMsQ0FBQyxHQUFHLFVBQVUsSUFBSSxHQUFHO0FBQ3RGLFlBQUksRUFBRSxNQUFNLEdBQUc7QUFDYixZQUFFLFFBQVE7QUFDVixZQUFFLEtBQUssVUFBVTtBQUNqQixlQUFLLFNBQVMsRUFBRSxlQUFlLE1BQU07QUFDckMsY0FBSSxFQUFFLGNBQWM7QUFFbEIsaUJBQUssU0FBUyxLQUFLLElBQUksS0FBSyxXQUFXLEtBQUssU0FBUyxFQUFFO0FBQ3ZELGlCQUFLLGVBQWUsRUFBRSxJQUFJLE1BQU0sRUFBRSxJQUFJLElBQVUsZUFBUSxHQUFHLEtBQUssQ0FBQyxDQUFDLEdBQUcsU0FBVSxJQUFJLEdBQUc7QUFBQSxVQUN4RixPQUFPO0FBQ0wsaUJBQUssZUFBZSxFQUFFLElBQUksTUFBTSxFQUFFLElBQUksSUFBVSxlQUFRLEdBQUcsS0FBSyxDQUFDLENBQUMsR0FBRyxVQUFVLElBQUksQ0FBRztBQUFBLFVBQ3hGO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBR0EsUUFBSSxLQUFLLFFBQVEsS0FBSyxLQUFLLE9BQU87QUFDaEMsVUFBSSxLQUFLLEtBQUssSUFBSSxXQUFXLFlBQVksSUFBSSxLQUFLO0FBQ2hELFlBQUksS0FBSyxLQUFLLFVBQVU7QUFFdEIsZUFBSyxLQUFLLGNBQWM7QUFDeEIsZUFBSyxNQUFNLEtBQUssZ0JBQWdCLElBQUk7QUFDcEMsZUFBSyxXQUFXLEtBQUssSUFBSSxLQUFLLFVBQVUsSUFBSTtBQUM1QyxlQUFLLGVBQWUsS0FBSyxLQUFLLElBQUksTUFBTSxFQUFFLElBQUksSUFBVSxlQUFRLEdBQUcsS0FBSyxDQUFDLENBQUMsR0FBRyxVQUFVLElBQUksR0FBRztBQUM5RixjQUFJLEtBQUssS0FBSyxpQkFBaUIsR0FBRztBQUNoQyxpQkFBSyxLQUFLLGdCQUFnQjtBQUMxQixrQkFBTSxNQUFNLEtBQUssaUJBQWlCO0FBQ2xDLGlCQUFLO0FBQUEsY0FDSDtBQUFBLGNBQ0Esb0VBQW9FLEdBQUcsSUFBSSxLQUFLLEtBQUssY0FBYztBQUFBLFlBQ3JHO0FBQUEsVUFDRjtBQUFBLFFBQ0YsT0FBTztBQUVMLGdCQUFNLFVBQVUsS0FBSyxLQUFLLElBQUksb0JBQzFCLEtBQUssZ0JBQWdCLFdBQ25CLEtBQ0EsS0FDRixLQUFLLE1BQU0sT0FBTyxLQUFLLEtBQUssVUFBVSxZQUFZLE9BQU8sRUFBSTtBQUNqRSxlQUFLLEtBQUssS0FBSyxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssS0FBSyxPQUFPO0FBQ2pELGVBQUssS0FBSyxXQUFXO0FBQ3JCLGVBQUssTUFBTSxLQUFLLE9BQU8sQ0FBRztBQUMxQixlQUFLLFdBQVcsS0FBSyxJQUFJLEtBQUssVUFBVSxJQUFJO0FBQzVDLGVBQUs7QUFBQSxZQUNILEtBQUssS0FBSyxJQUFJLE1BQU0sRUFBRSxJQUFJLElBQVUsZUFBUSxHQUFHLEtBQUssQ0FBQyxDQUFDO0FBQUEsWUFDdEQsS0FBSyxLQUFLLElBQUksb0JBQW9CLFdBQVcsS0FBSyxLQUFLLElBQUk7QUFBQSxZQUMzRDtBQUFBLFlBQ0E7QUFBQSxVQUNGO0FBRUEsY0FBSSxLQUFLLEtBQUssTUFBTSxHQUFHO0FBQ3JCLGlCQUFLLEtBQUssUUFBUTtBQUNsQixpQkFBSyxLQUFLLEtBQUssVUFBVTtBQUN6QixpQkFBSyxLQUFLLFNBQVMsVUFBVTtBQUM3QixnQkFBSSxLQUFLLEtBQUssWUFBYSxNQUFLLEtBQUssWUFBWSxVQUFVO0FBQzNELGlCQUFLLGdCQUFnQjtBQUNyQixpQkFBSyxpQkFBaUI7QUFDdEIsaUJBQUssU0FBUyxLQUFLLElBQUksS0FBSyxXQUFXLEtBQUssU0FBUyxFQUFFO0FBQ3ZELGlCQUFLLFNBQVM7QUFDZCxpQkFBSyxNQUFNLEtBQUssV0FBVyxDQUFHO0FBQzlCLGlCQUFLLGVBQWUsS0FBSyxLQUFLLElBQUksTUFBTSxFQUFFLElBQUksSUFBVSxlQUFRLEdBQUcsR0FBSyxDQUFDLENBQUMsR0FBRyxVQUFVLElBQUksR0FBRztBQUM5RixpQkFBSyxLQUFLLFNBQVMsR0FBRyxLQUFLLEtBQUssSUFBSSxJQUFJLGdEQUFnRDtBQUFBLFVBQzFGLFdBQ0UsS0FBSyxLQUFLLElBQUkscUJBQ2QsS0FBSyxLQUFLLFVBQVUsS0FDcEIsS0FBSyxLQUFLLE1BQU0sS0FBSyxLQUFLLFFBQVEsTUFDbEM7QUFFQSxpQkFBSyxLQUFLLFFBQVE7QUFDbEIsaUJBQUssS0FBSyxpQkFBaUIsS0FBSyxLQUFLLElBQUksaUJBQWlCLENBQUMsS0FBSztBQUNoRSxpQkFBSyxpQkFBaUIsSUFBSTtBQUFBLFVBQzVCO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBR0EsZUFBVyxNQUFNLEtBQUssVUFBVTtBQUM5QixVQUFJLEdBQUcsT0FBUTtBQUNmLFVBQUksR0FBRyxJQUFJLFNBQVMsYUFBYSxHQUFHLElBQUksU0FBUyxhQUFhO0FBQzVELFlBQUksR0FBRyxJQUFJLFNBQVMsYUFBYTtBQUMvQixjQUFJLENBQUMsS0FBSyxRQUFRLENBQUMsS0FBSyxLQUFLLFNBQVMsQ0FBQyxLQUFLLEtBQUssU0FBVTtBQUMzRCxjQUFJLEdBQUcsSUFBSSxjQUFjLEtBQUssZ0JBQWdCLFNBQVU7QUFBQSxRQUMxRDtBQUNBLGNBQU0sUUFBUSxJQUFVLGVBQVEsR0FBRyxJQUFJLEdBQUcsR0FBRyxJQUFJLEdBQUcsR0FBRyxJQUFJLENBQUM7QUFDNUQsWUFBSSxNQUFNLFdBQVcsWUFBWSxJQUFJLEtBQUs7QUFDeEMsZUFBSyxlQUFlLEVBQUU7QUFBQSxRQUN4QjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQ0EsU0FBSyxRQUFRO0FBQUEsRUFDZjtBQUFBLEVBRVEsbUJBQTJCO0FBQ2pDLFFBQUksUUFBUTtBQUNaLGVBQVcsTUFBTSxLQUFLLFVBQVU7QUFDOUIsVUFBSSxHQUFHLElBQUksU0FBUyxlQUFlLEdBQUcsT0FBUTtBQUFBLElBQ2hEO0FBQ0EsV0FBTztBQUFBLEVBQ1Q7QUFBQSxFQUVRLGtCQUF3QjtBQUM5QixlQUFXLE1BQU0sS0FBSyxVQUFVO0FBQzlCLFVBQUksR0FBRyxJQUFJLFNBQVMsWUFBYTtBQUNqQyxTQUFHLFNBQVM7QUFDWixZQUFNLE1BQU0sR0FBRyxRQUFRO0FBQ3ZCLFVBQUksTUFBTSxPQUFPLFFBQVE7QUFDekIsVUFBSSxTQUFTLE9BQU8sUUFBUTtBQUM1QixVQUFJLG9CQUFvQjtBQUN4QixTQUFHLE1BQU0sTUFBTSxPQUFPLFFBQVE7QUFDOUIsU0FBRyxNQUFNLFlBQVk7QUFDckIsVUFBSSxHQUFHLFVBQVU7QUFDZixhQUFLLFVBQVUsT0FBTyxHQUFHLFFBQVE7QUFDakMsV0FBRyxTQUFTLFNBQVMsUUFBUTtBQUM3QixRQUFDLEdBQUcsU0FBUyxTQUE0QixRQUFRO0FBQ2pELFdBQUcsV0FBVztBQUFBLE1BQ2hCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFBQSxFQUVRLG9CQUEwQjtBQUNoQyxVQUFNLElBQUksS0FBSztBQUNmLFFBQUksQ0FBQyxLQUFLLENBQUMsRUFBRSxNQUFPO0FBQ3BCLE1BQUUsV0FBVztBQUNiLE1BQUUsUUFBUTtBQUNWLE1BQUUsa0JBQWtCLEVBQUUsVUFBVSxJQUFJLE1BQU07QUFDMUMsTUFBRSxhQUFhLEVBQUU7QUFDakIsUUFBSSxFQUFFLFlBQWEsR0FBRSxZQUFZLFVBQVU7QUFDM0MsU0FBSyxnQkFBZ0I7QUFDckIsU0FBSyxNQUFNLEtBQUssZ0JBQWdCLENBQUc7QUFDbkMsU0FBSyxXQUFXLEtBQUssSUFBSSxLQUFLLFVBQVUsSUFBSTtBQUM1QyxTQUFLLGVBQWUsRUFBRSxJQUFJLE1BQU0sRUFBRSxJQUFJLElBQVUsZUFBUSxHQUFHLEtBQUssQ0FBQyxDQUFDLEdBQUcsVUFBVSxJQUFJLEdBQUc7QUFDdEYsU0FBSyxlQUFlLEVBQUUsSUFBSSxNQUFNLEVBQUUsSUFBSSxJQUFVLGVBQVEsR0FBRyxLQUFLLENBQUMsQ0FBQyxHQUFHLFVBQVUsSUFBSSxHQUFHO0FBQ3RGLFNBQUssS0FBSyxTQUFTLEdBQUcsRUFBRSxJQUFJLElBQUksNERBQTREO0FBQzVGLFNBQUssUUFBUTtBQUFBLEVBQ2Y7QUFBQSxFQUVRLGlCQUFpQixnQkFBK0I7QUFDdEQsVUFBTSxJQUFJLEtBQUs7QUFDZixRQUFJLENBQUMsS0FBSyxDQUFDLEVBQUUsTUFBTztBQUNwQixNQUFFLFdBQVc7QUFDYixNQUFFLGtCQUFrQjtBQUNwQixNQUFFLFFBQVE7QUFDVixNQUFFLGFBQWEsaUJBQWlCLE1BQU07QUFDdEMsTUFBRSxpQkFBaUIsaUJBQWlCLEtBQU87QUFDM0MsUUFBSSxFQUFFLFlBQWEsR0FBRSxZQUFZLFVBQVU7QUFDM0MsU0FBSyxnQkFBZ0I7QUFDckIsU0FBSyxNQUFNLEtBQUssZ0JBQWdCLENBQUc7QUFDbkMsU0FBSyxXQUFXLEtBQUssSUFBSSxLQUFLLFVBQVUsSUFBSTtBQUM1QyxTQUFLLGVBQWUsRUFBRSxJQUFJLE1BQU0sRUFBRSxJQUFJLElBQVUsZUFBUSxHQUFHLEtBQUssQ0FBQyxDQUFDLEdBQUcsVUFBVSxJQUFJLENBQUc7QUFFdEYsUUFBSSxnQkFBZ0I7QUFDbEIsVUFBSSxFQUFFLElBQUksZ0JBQWdCO0FBQ3hCLGFBQUssa0JBQWtCLENBQUM7QUFBQSxNQUMxQjtBQUNBLFdBQUs7QUFBQSxRQUNIO0FBQUEsUUFDQSxhQUFhLEVBQUUsSUFBSSxJQUFJLDRCQUE0QixFQUFFLGNBQWM7QUFBQSxNQUNyRTtBQUFBLElBQ0YsT0FBTztBQUNMLFdBQUssS0FBSyxTQUFTLEdBQUcsRUFBRSxJQUFJLElBQUksK0RBQStEO0FBQUEsSUFDakc7QUFDQSxTQUFLLFFBQVE7QUFBQSxFQUNmO0FBQUEsRUFFUSxrQkFBa0IsT0FBcUI7QUFDN0MsVUFBTSxJQUFJLEtBQUs7QUFDZixRQUFJLENBQUMsS0FBSyxDQUFDLEVBQUUsTUFBTztBQUNwQixVQUFNLGFBQWEsRUFBRSxVQUFVLElBQUksSUFBSTtBQUN2QyxVQUFNLGVBQWUsS0FBSyxRQUFRLE9BQU8sQ0FBQyxNQUFNLEVBQUUsU0FBUyxFQUFFLFlBQVksRUFBRTtBQUMzRSxVQUFNLFVBQVUsS0FBSyxJQUFJLE9BQU8sS0FBSyxJQUFJLEdBQUcsYUFBYSxZQUFZLENBQUM7QUFDdEUsUUFBSSxXQUFXLEVBQUc7QUFFbEIsU0FBSyxNQUFNLEtBQUssaUJBQWlCLElBQUk7QUFDckMsYUFBUyxJQUFJLEdBQUcsSUFBSSxTQUFTLEtBQUs7QUFDaEMsWUFBTSxNQUFPLEtBQUssS0FBSyxPQUFPLElBQUksS0FBSyxLQUFLLE1BQU8sS0FBSyxPQUFPLElBQUk7QUFDbkUsWUFBTSxNQUFNLE1BQU0sS0FBSyxPQUFPLElBQUk7QUFDbEMsWUFBTSxLQUFXLGlCQUFVLE1BQU0sRUFBRSxRQUFRLElBQUksS0FBSyxJQUFJLEdBQUcsSUFBSSxLQUFLLEVBQUUsUUFBUSxJQUFJLElBQUksRUFBRSxRQUFRLElBQUksRUFBRTtBQUN0RyxZQUFNLEtBQVcsaUJBQVUsTUFBTSxFQUFFLFFBQVEsSUFBSSxLQUFLLElBQUksR0FBRyxJQUFJLEtBQUssRUFBRSxRQUFRLElBQUksR0FBRyxFQUFFLFFBQVEsSUFBSSxDQUFDO0FBQ3BHLFlBQU0sV0FBVyxJQUFVLGVBQVEsSUFBSSxHQUFHLEVBQUU7QUFFNUMsWUFBTSxPQUFPLEtBQUssT0FBTyxXQUFXLFdBQVcsSUFBSTtBQUNuRCxXQUFLLFNBQVMsS0FBSyxRQUFRO0FBQzNCLFlBQU0sT0FBTyxJQUFVLGtCQUFXLFVBQVUsS0FBSyxDQUFDO0FBQ2xELFdBQUssU0FBUyxJQUFJLEdBQUcsS0FBSyxDQUFDO0FBQzNCLFdBQUssSUFBSSxJQUFJO0FBQ2IsV0FBSyxVQUFVLElBQUksSUFBSTtBQUV2QixZQUFNLFVBQVUsSUFBVTtBQUFBLFFBQ2xCLGlCQUFVLE1BQU0sS0FBSyxLQUFLLEVBQUUsUUFBUSxJQUFJLElBQUksRUFBRSxRQUFRLElBQUksRUFBRTtBQUFBLFFBQ2xFO0FBQUEsUUFDTSxpQkFBVSxNQUFNLEtBQUssR0FBSyxFQUFFLFFBQVEsSUFBSSxHQUFHLEVBQUUsUUFBUSxJQUFJLENBQUM7QUFBQSxNQUNsRTtBQUNBLFlBQU0sVUFBVSxJQUFVO0FBQUEsUUFDbEIsaUJBQVUsTUFBTSxLQUFLLEtBQUssRUFBRSxRQUFRLElBQUksSUFBSSxFQUFFLFFBQVEsSUFBSSxFQUFFO0FBQUEsUUFDbEU7QUFBQSxRQUNNLGlCQUFVLE1BQU0sS0FBSyxHQUFLLEVBQUUsUUFBUSxJQUFJLEdBQUcsRUFBRSxRQUFRLElBQUksQ0FBQztBQUFBLE1BQ2xFO0FBRUEsV0FBSyxRQUFRLEtBQUs7QUFBQSxRQUNoQixJQUFJLFVBQVUsS0FBSyxJQUFJLENBQUMsSUFBSSxLQUFLLE9BQU8sRUFBRSxTQUFTLEVBQUUsRUFBRSxNQUFNLEdBQUcsQ0FBQyxDQUFDO0FBQUEsUUFDbEUsTUFBTTtBQUFBLFFBQ04sS0FBSztBQUFBLFFBQ0wsS0FBSyxJQUFVLGVBQVE7QUFBQSxRQUN2QixRQUFRLENBQUMsU0FBUyxPQUFPO0FBQUEsUUFDekIsV0FBVztBQUFBLFFBQ1gsT0FBTyxFQUFFLFVBQVUsSUFBSSxNQUFNO0FBQUEsUUFDN0IsSUFBSTtBQUFBLFFBQ0osT0FBTztBQUFBLFFBQ1A7QUFBQSxRQUNBLGFBQWE7QUFBQSxRQUNiLFVBQVU7QUFBQSxRQUNWLFVBQVU7QUFBQSxRQUNWLE9BQU87QUFBQSxRQUNQLGNBQWM7QUFBQSxNQUNoQixDQUFDO0FBQ0QsV0FBSyxlQUFlLFNBQVMsTUFBTSxFQUFFLElBQUksSUFBVSxlQUFRLEdBQUcsR0FBSyxDQUFDLENBQUMsR0FBRyxVQUFVLElBQUksR0FBRztBQUFBLElBQzNGO0FBQUEsRUFDRjtBQUFBLEVBRVEsbUJBQXlCO0FBQy9CLGVBQVcsS0FBSyxLQUFLLFNBQVM7QUFDNUIsVUFBSSxFQUFFLGdCQUFnQixFQUFFLE9BQU87QUFDN0IsVUFBRSxRQUFRO0FBQ1YsVUFBRSxLQUFLLFVBQVU7QUFDakIsYUFBSyxlQUFlLEVBQUUsSUFBSSxNQUFNLEVBQUUsSUFBSSxJQUFVLGVBQVEsR0FBRyxHQUFLLENBQUMsQ0FBQyxHQUFHLFVBQVUsSUFBSSxDQUFHO0FBQUEsTUFDeEY7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUFBLEVBRVEsZUFBZSxJQUF5QjtBQUM5QyxRQUFJLEdBQUcsT0FBUTtBQUNmLE9BQUcsU0FBUztBQUNaLE9BQUcsUUFBUSxHQUFHLElBQUksWUFBWTtBQUM5QixVQUFNLE1BQU0sR0FBRyxRQUFRO0FBQ3ZCLFFBQUksTUFBTSxPQUFPLE9BQVE7QUFDekIsUUFBSSxTQUFTLE9BQU8sT0FBUTtBQUM1QixRQUFJLG9CQUFvQjtBQUN4QixPQUFHLE1BQU0sTUFBTSxPQUFPLE9BQVE7QUFDOUIsT0FBRyxNQUFNLFlBQVk7QUFDckIsU0FBSyxNQUFNLEtBQUssVUFBVSxHQUFHO0FBQzdCLFNBQUssU0FBUztBQUNkLFNBQUssZUFBZSxJQUFVLGVBQVEsR0FBRyxJQUFJLEdBQUcsR0FBRyxJQUFJLElBQUksS0FBSyxHQUFHLElBQUksQ0FBQyxHQUFHLFNBQVUsSUFBSSxHQUFHO0FBRTVGLFFBQUksR0FBRyxJQUFJLFNBQVMsZUFBZSxLQUFLLFFBQVEsS0FBSyxLQUFLLFNBQVMsS0FBSyxLQUFLLFVBQVU7QUFDckYsVUFBSSxDQUFDLEtBQUssS0FBSyxRQUFRO0FBQ3JCLGFBQUssS0FBSyxTQUFTO0FBQUEsTUFDckI7QUFDQSxZQUFNLE1BQU0sS0FBSyxpQkFBaUI7QUFDbEMsVUFBSSxPQUFPLEtBQUssS0FBSyxnQkFBZ0I7QUFDbkMsYUFBSyxrQkFBa0I7QUFBQSxNQUN6QixPQUFPO0FBQ0wsYUFBSyxLQUFLLFNBQVMsR0FBRyxHQUFHLElBQUksU0FBUyxjQUFjLGNBQWMsR0FBRyxJQUFJLEtBQUssS0FBSyxjQUFjLEdBQUc7QUFBQSxNQUN0RztBQUNBO0FBQUEsSUFDRjtBQUVBLFNBQUssS0FBSyxTQUFTLEdBQUcsR0FBRyxJQUFJLFNBQVMsUUFBUSxhQUFhO0FBQUEsRUFDN0Q7QUFBQTtBQUFBO0FBQUE7QUFBQSxFQUtPLEtBQUssSUFBa0I7QUFDNUIsU0FBSyxXQUFXO0FBQ2hCLFNBQUsscUJBQXFCLEVBQUU7QUFFNUIsUUFBSSxLQUFLLFdBQVcsU0FBUztBQUUzQixXQUFLLFNBQVMsS0FBSyxJQUFJLEtBQUssVUFBVSxJQUFJLElBQUk7QUFDOUMsV0FBSyxXQUFXO0FBQ2hCLFdBQUssU0FBUyxLQUFLLEtBQUssU0FBUyxFQUFFLElBQUksSUFBVSxlQUFRLEdBQUcsS0FBSyxJQUFJLENBQUM7QUFDdEUsV0FBSyxhQUFhLEVBQUU7QUFDcEIsV0FBSyxrQkFBa0IsSUFBSSxPQUFPLEtBQUs7QUFDdkM7QUFBQSxJQUNGO0FBRUEsUUFBSSxLQUFLLFdBQVcsVUFBVztBQUUvQixTQUFLLGNBQWMsS0FBSyxJQUFJLEdBQUcsS0FBSyxjQUFjLEVBQUU7QUFDcEQsU0FBSyxpQkFBaUIsS0FBSyxJQUFJLEdBQUcsS0FBSyxpQkFBaUIsRUFBRTtBQUMxRCxTQUFLLFlBQVksS0FBSyxJQUFJLEdBQUcsS0FBSyxZQUFZLEVBQUU7QUFDaEQsU0FBSyxXQUFXLEtBQUssSUFBSSxHQUFHLEtBQUssV0FBVyxLQUFLLEdBQUc7QUFFcEQsUUFBSSxLQUFLLGlCQUFpQixHQUFHO0FBQzNCLFdBQUssa0JBQWtCO0FBQ3ZCLFVBQUksS0FBSyxlQUFlO0FBQ3RCLGNBQU0sSUFBSSxLQUFLLE9BQU8sS0FBSyxrQkFBa0I7QUFDN0MsYUFBSyxjQUFjLE1BQU0sSUFBSSxHQUFHLEdBQUcsQ0FBQztBQUNwQyxZQUFJLEtBQUssa0JBQWtCLEVBQUcsTUFBSyxjQUFjLFVBQVU7QUFBQSxNQUM3RDtBQUFBLElBQ0Y7QUFHQSxVQUFNLFdBQVcsTUFBTSxLQUFLLEtBQUssU0FBUztBQUMxQyxRQUFJLEtBQUssU0FBUyxJQUFJLE1BQU0sRUFBRyxNQUFLLFVBQVUsV0FBVztBQUN6RCxRQUFJLEtBQUssU0FBUyxJQUFJLE1BQU0sRUFBRyxNQUFLLFVBQVUsV0FBVztBQUd6RCxTQUFLLG9CQUFvQixFQUFFO0FBRzNCLFVBQU0sRUFBRSxhQUFhLFlBQVksSUFBSSxLQUFLLGVBQWUsRUFBRTtBQUczRCxTQUFLLGFBQWEsRUFBRTtBQUdwQixTQUFLLHVCQUF1QixFQUFFO0FBRzlCLFNBQUssaUNBQWlDLEVBQUU7QUFHeEMsU0FBSyxjQUFjLEVBQUU7QUFDckIsU0FBSyxXQUFXLEVBQUU7QUFHbEIsU0FBSyxhQUFhLEVBQUU7QUFHcEIsU0FBSyxnQkFBZ0IsRUFBRTtBQUd2QixTQUFLLGtCQUFrQixJQUFJLGFBQWEsV0FBVztBQUduRCxVQUFNLFlBQVksS0FBSyxnQkFBZ0IsWUFBWSxLQUFLLGlCQUFpQixLQUFLLFlBQVksS0FBSztBQUMvRixTQUFLLFNBQVMsS0FBSyxJQUFVLGVBQVEsVUFBVSxHQUFHLFVBQVUsSUFBSSxNQUFNLFVBQVUsQ0FBQyxHQUFHLEtBQUssSUFBSSxHQUFHLEtBQUssR0FBRyxDQUFDO0FBQ3pHLFNBQUssYUFBYSxFQUFFO0FBR3BCLFNBQUssU0FBUyxTQUFTLElBQUksVUFBVSxJQUFJLElBQUksVUFBVSxJQUFJLElBQUksVUFBVSxJQUFJLEVBQUU7QUFDL0UsU0FBSyxTQUFTLE9BQU8sU0FBUyxLQUFLLFNBQVM7QUFHNUMsUUFBSSxLQUFLLE1BQU0sVUFBVSxLQUFLLEtBQUssTUFBTSxlQUFlO0FBQ3RELFVBQUksQ0FBQyxLQUFLLGtCQUFrQixJQUFJLENBQUMsS0FBSyxLQUFLLFVBQVUsSUFBSSxJQUFJO0FBQzNELGFBQUssa0JBQWtCLElBQUksQ0FBQztBQUM1QixhQUFLLEtBQUssU0FBUyxLQUFLLE1BQU0sY0FBYyxDQUFDLENBQUM7QUFBQSxNQUNoRCxXQUFXLENBQUMsS0FBSyxrQkFBa0IsSUFBSSxDQUFDLEtBQUssS0FBSyxVQUFVLElBQUksSUFBSTtBQUNsRSxhQUFLLGtCQUFrQixJQUFJLENBQUM7QUFDNUIsYUFBSyxLQUFLLFNBQVMsS0FBSyxNQUFNLGNBQWMsQ0FBQyxDQUFDO0FBQUEsTUFDaEQ7QUFBQSxJQUNGO0FBR0EsU0FBSyxnQkFBZ0I7QUFDckIsUUFBSSxLQUFLLGdCQUFnQixNQUFNO0FBQzdCLFdBQUssZUFBZTtBQUNwQixXQUFLLFFBQVE7QUFBQSxJQUNmO0FBQ0EsU0FBSyxnQkFBZ0I7QUFBQSxFQUN2QjtBQUFBLEVBRVEsZUFBZSxJQUE0RDtBQUNqRixRQUFJLFFBQVE7QUFDWixRQUFJLFFBQVE7QUFDWixRQUFJLEtBQUssU0FBUyxJQUFJLE1BQU0sS0FBSyxLQUFLLFNBQVMsSUFBSSxTQUFTLEVBQUcsVUFBUztBQUN4RSxRQUFJLEtBQUssU0FBUyxJQUFJLE1BQU0sS0FBSyxLQUFLLFNBQVMsSUFBSSxXQUFXLEVBQUcsVUFBUztBQUMxRSxRQUFJLEtBQUssU0FBUyxJQUFJLE1BQU0sS0FBSyxLQUFLLFNBQVMsSUFBSSxXQUFXLEVBQUcsVUFBUztBQUMxRSxRQUFJLEtBQUssU0FBUyxJQUFJLE1BQU0sS0FBSyxLQUFLLFNBQVMsSUFBSSxZQUFZLEVBQUcsVUFBUztBQUUzRSxVQUFNLFlBQVksS0FBSyxTQUFTLElBQUksV0FBVyxLQUFLLEtBQUssU0FBUyxJQUFJLFlBQVk7QUFDbEYsVUFBTSxXQUFXLFVBQVUsS0FBSyxVQUFVO0FBRzFDLFVBQU0sT0FBTyxJQUFVLGVBQVE7QUFDL0IsUUFBSSxVQUFVO0FBQ1osWUFBTSxNQUFNLEtBQUssTUFBTSxPQUFPLEtBQUs7QUFDbkMsWUFBTSxLQUFLLFFBQVE7QUFDbkIsWUFBTSxLQUFLLFFBQVE7QUFDbkIsWUFBTSxNQUFNLEtBQUssSUFBSSxLQUFLLE1BQU07QUFDaEMsWUFBTSxNQUFNLEtBQUssSUFBSSxLQUFLLE1BQU07QUFDaEMsV0FBSyxJQUFJLEtBQUssTUFBTSxLQUFLLEtBQUssR0FBRyxDQUFDLEtBQUssTUFBTSxLQUFLLEdBQUc7QUFBQSxJQUN2RDtBQUVBLFFBQUksY0FBYztBQUNsQixRQUFJLGNBQWM7QUFFbEIsUUFBSSxLQUFLLGdCQUFnQixZQUFZLENBQUMsS0FBSyxnQkFBZ0I7QUFDekQsWUFBTSxRQUFRLFlBQVksTUFBTTtBQUNoQyxVQUFJLEtBQUssWUFBWSxHQUFHO0FBQ3RCLGFBQUssVUFBVSxJQUFJLEtBQUssUUFBUSxJQUFJO0FBQ3BDLGFBQUssVUFBVSxJQUFJLEtBQUssUUFBUSxJQUFJO0FBQUEsTUFDdEMsT0FBTztBQUNMLGFBQUssVUFBVSxJQUFVLGlCQUFVLEtBQUssS0FBSyxVQUFVLEdBQUcsS0FBSyxJQUFJLE9BQU8sS0FBSyxJQUFJLEdBQUcsS0FBSyxFQUFFLENBQUM7QUFDOUYsYUFBSyxVQUFVLElBQVUsaUJBQVUsS0FBSyxLQUFLLFVBQVUsR0FBRyxLQUFLLElBQUksT0FBTyxLQUFLLElBQUksR0FBRyxLQUFLLEVBQUUsQ0FBQztBQUFBLE1BQ2hHO0FBRUEsVUFBSSxVQUFVO0FBQ1osY0FBTSxZQUFZLEtBQUssTUFBTSxDQUFDLEtBQUssR0FBRyxDQUFDLEtBQUssQ0FBQztBQUM3QyxhQUFLLFlBQVksS0FBSyxVQUFVLEtBQUssV0FBVyxXQUFXLEtBQUssSUFBSSxHQUFHLEtBQUssRUFBRSxDQUFDO0FBQy9FLHNCQUFjO0FBQUEsTUFDaEI7QUFFQSxXQUFLLGNBQWMsS0FBSyxpQkFBaUIsT0FBTyxLQUFLLElBQUksR0FBRyxLQUFLLGNBQWMsRUFBRTtBQUNqRixXQUFLLGFBQWEsS0FBSyxJQUFJLEdBQUcsS0FBSyxhQUFhLEVBQUU7QUFFbEQsVUFBSSxLQUFLLGFBQWEsS0FBSyxLQUFLLGNBQWMsR0FBRztBQUMvQyxhQUFLLFVBQVUsSUFBSTtBQUNuQixhQUFLLGlCQUFpQjtBQUN0QixhQUFLLGNBQWM7QUFDbkIsYUFBSyxhQUFhO0FBQ2xCLGFBQUssTUFBTSxLQUFLLFFBQVEsSUFBSTtBQUFBLE1BQzlCO0FBRUEsV0FBSyxVQUFVLEtBQUssS0FBTztBQUMzQixXQUFLLGlCQUFpQixLQUFLLGVBQWUsS0FBSyxXQUFXLEtBQUssV0FBVyxJQUFJLEtBQUs7QUFFbkYsVUFBSSxlQUFlLEtBQUssZ0JBQWdCO0FBQ3RDLGFBQUssYUFBYSxNQUFNLFlBQVksT0FBTztBQUMzQyxZQUFJLEtBQUssYUFBYSxHQUFHO0FBQ3ZCLGVBQUssWUFBWTtBQUNqQixlQUFLLE1BQU0sS0FBSyxRQUFRLE1BQU0sSUFBSTtBQUFBLFFBQ3BDO0FBQUEsTUFDRjtBQUVBLFVBQUksS0FBSyxVQUFVLElBQUksS0FBSztBQUMxQixhQUFLLFdBQVcsSUFBSSxJQUFJO0FBQUEsTUFDMUI7QUFBQSxJQUNGLE9BQU87QUFFTCxXQUFLLFVBQVUsS0FBSyxLQUFLLElBQUksR0FBRyxJQUFJLEtBQUssRUFBRTtBQUMzQyxXQUFLLFVBQVUsS0FBSyxLQUFLLElBQUksR0FBRyxJQUFJLEtBQUssRUFBRTtBQUMzQyxXQUFLLFVBQVUsS0FBSyxLQUFPO0FBQzNCLFdBQUssaUJBQWlCLEtBQUssZUFBZSxLQUFLLFdBQVcsS0FBSyxXQUFXLElBQUksS0FBSztBQUduRixVQUFJLENBQUMsS0FBSyxnQkFBZ0I7QUFDeEIsY0FBTSxRQUFRLFlBQVksT0FBTztBQUNqQyxZQUFJLEtBQUssWUFBWSxHQUFHO0FBQ3RCLGVBQUssVUFBVSxJQUFJLEtBQUssUUFBUSxJQUFJO0FBQ3BDLGVBQUssVUFBVSxJQUFJLEtBQUssUUFBUSxJQUFJO0FBQUEsUUFDdEMsT0FBTztBQUNMLGVBQUssVUFBVSxJQUFVLGlCQUFVLEtBQUssS0FBSyxVQUFVLEdBQUcsS0FBSyxJQUFJLE9BQU8sS0FBSyxJQUFJLEdBQUcsS0FBSyxFQUFFLENBQUM7QUFDOUYsZUFBSyxVQUFVLElBQVUsaUJBQVUsS0FBSyxLQUFLLFVBQVUsR0FBRyxLQUFLLElBQUksT0FBTyxLQUFLLElBQUksR0FBRyxLQUFLLEVBQUUsQ0FBQztBQUFBLFFBQ2hHO0FBRUEsWUFBSSxVQUFVO0FBQ1osZ0JBQU0sWUFBWSxLQUFLLE1BQU0sQ0FBQyxLQUFLLEdBQUcsQ0FBQyxLQUFLLENBQUM7QUFDN0MsZUFBSyxZQUFZLEtBQUssVUFBVSxLQUFLLFdBQVcsV0FBVyxLQUFLLElBQUksR0FBRyxLQUFLLEVBQUUsQ0FBQztBQUMvRSx3QkFBYztBQUFBLFFBQ2hCO0FBR0EsY0FBTSxlQUFlLEtBQUssSUFBSSxNQUFNLEtBQUssVUFBVSxJQUFJLEdBQUc7QUFDMUQsYUFBSyxVQUFVLEtBQUssZUFBZSxLQUFLLFVBQVUsS0FBSztBQUN2RCxhQUFLLGVBQWUsS0FBSyxXQUFXLEtBQUssV0FBVyxJQUFJLElBQUk7QUFBQSxNQUM5RDtBQUFBLElBQ0Y7QUFFQSxXQUFPLEVBQUUsYUFBYSxZQUFZO0FBQUEsRUFDcEM7QUFBQSxFQUVRLGVBQWUsS0FBb0IsS0FBb0IsSUFBWSxVQUE0QjtBQUNyRyxVQUFNLFNBQVM7QUFDZixVQUFNLFNBQVM7QUFDZixRQUFJLFdBQVc7QUFHZixRQUFJLEtBQUssSUFBSSxJQUFJO0FBQ2pCLGVBQVcsS0FBSyxLQUFLLFdBQVc7QUFDOUIsVUFBSSxFQUFFLE9BQVE7QUFDZCxVQUFJLFlBQVksRUFBRSxJQUFJLFNBQVMsYUFBYztBQUM3QyxVQUFJLEtBQUssbUJBQW1CLEtBQUssUUFBUSxRQUFRLENBQUMsR0FBRztBQUNuRCxjQUFNLE1BQU0sRUFBRSxRQUFRLEVBQUUsSUFBSSxJQUFJO0FBQ2hDLFlBQUksTUFBTSxJQUFJLEtBQUssUUFBUSxJQUFJLEtBQUssTUFBTSxLQUFLO0FBQzdDLGNBQUksSUFBSTtBQUFBLFFBQ1YsT0FBTztBQUNMLGNBQUksS0FBSyxJQUFJLElBQUk7QUFDakIsY0FBSSxJQUFJO0FBQUEsUUFDVjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsUUFBSSxLQUFLLElBQUksSUFBSTtBQUNqQixlQUFXLEtBQUssS0FBSyxXQUFXO0FBQzlCLFVBQUksRUFBRSxPQUFRO0FBQ2QsVUFBSSxZQUFZLEVBQUUsSUFBSSxTQUFTLGFBQWM7QUFDN0MsVUFBSSxLQUFLLG1CQUFtQixLQUFLLFFBQVEsUUFBUSxDQUFDLEdBQUc7QUFDbkQsY0FBTSxNQUFNLEVBQUUsUUFBUSxFQUFFLElBQUksSUFBSTtBQUNoQyxZQUFJLE1BQU0sSUFBSSxLQUFLLFFBQVEsSUFBSSxLQUFLLE1BQU0sS0FBSztBQUM3QyxjQUFJLElBQUk7QUFBQSxRQUNWLE9BQU87QUFDTCxjQUFJLEtBQUssSUFBSSxJQUFJO0FBQ2pCLGNBQUksSUFBSTtBQUFBLFFBQ1Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUdBLFFBQUksS0FBSyxJQUFJLElBQUk7QUFDakIsZUFBVyxLQUFLLEtBQUssV0FBVztBQUM5QixVQUFJLEVBQUUsT0FBUTtBQUNkLFVBQUksWUFBWSxFQUFFLElBQUksU0FBUyxhQUFjO0FBQzdDLFVBQUksS0FBSyxtQkFBbUIsS0FBSyxRQUFRLFFBQVEsQ0FBQyxHQUFHO0FBQ25ELGNBQU0sTUFBTSxFQUFFLFFBQVEsRUFBRSxJQUFJLElBQUk7QUFDaEMsY0FBTSxNQUFNLEVBQUUsUUFBUSxFQUFFLElBQUksSUFBSTtBQUNoQyxZQUFJLElBQUksS0FBSyxLQUFLLElBQUksS0FBSyxNQUFNLEtBQUs7QUFDcEMsY0FBSSxJQUFJO0FBQ1IsY0FBSSxJQUFJO0FBQ1IscUJBQVc7QUFBQSxRQUNiLFdBQVcsSUFBSSxJQUFJLEtBQUssSUFBSSxJQUFJLFVBQVUsTUFBTSxLQUFLO0FBQ25ELGNBQUksSUFBSSxNQUFNO0FBQ2QsY0FBSSxJQUFJO0FBQUEsUUFDVjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsV0FBTztBQUFBLEVBQ1Q7QUFBQSxFQUVRLG1CQUFtQixLQUFvQixHQUFXLEdBQVcsR0FBNkI7QUFDaEcsVUFBTSxLQUFLLEVBQUUsSUFBSSxJQUFJO0FBQ3JCLFVBQU0sS0FBSyxFQUFFLElBQUksSUFBSTtBQUNyQixVQUFNLEtBQUssRUFBRSxJQUFJLElBQUk7QUFDckIsVUFBTSxLQUFLLEVBQUUsS0FBSyxTQUFTO0FBQzNCLFdBQ0UsSUFBSSxJQUFJLElBQUksRUFBRSxJQUFJLElBQUksTUFDdEIsSUFBSSxJQUFJLElBQUksRUFBRSxJQUFJLElBQUksTUFDdEIsSUFBSSxJQUFJLElBQUksRUFBRSxJQUFJLElBQUksTUFDdEIsSUFBSSxJQUFJLElBQUksRUFBRSxJQUFJLElBQUksTUFDdEIsSUFBSSxJQUFJLElBQUksS0FBSyxNQUNqQixJQUFJLElBQUksS0FBSztBQUFBLEVBRWpCO0FBQUEsRUFFUSxhQUFhLElBQWtCO0FBQ3JDLFVBQU0sV0FBVyxTQUFTLGVBQWUsa0JBQWtCO0FBQzNELFFBQUksQ0FBQyxLQUFLLGdCQUFnQjtBQUN4QixVQUFJLEtBQUssV0FBWSxNQUFLLFdBQVcsVUFBVTtBQUMvQyxVQUFJLFVBQVU7QUFDWixpQkFBUyxNQUFNLFVBQVU7QUFDekIsaUJBQVMsTUFBTSxpQkFBaUI7QUFBQSxNQUNsQztBQUNBO0FBQUEsSUFDRjtBQUVBLFVBQU0sWUFBWSxLQUFLLGFBQWE7QUFDcEMsVUFBTSxPQUFPLEtBQUssVUFBVSxNQUFNLEVBQUUsSUFBSSxLQUFLLFNBQVM7QUFDdEQsUUFBSSxPQUFPLEtBQUssT0FBTztBQUd2QixRQUFJLE9BQU8sV0FBVztBQUNwQixXQUFLLFVBQVU7QUFDZixXQUFLLFVBQVUsS0FBSyxLQUFLLFNBQVMsRUFBRSxnQkFBZ0IsTUFBTSxTQUFTO0FBQ25FLGFBQU87QUFFUCxXQUFLLFVBQVUsZ0JBQWdCLE1BQU0sT0FBTyxFQUFFO0FBQUEsSUFDaEQ7QUFFQSxVQUFNLFVBQVUsS0FBSyxJQUFJLEdBQUcsT0FBTyxTQUFTO0FBRzVDLFFBQUksVUFBVSxNQUFNO0FBQ2xCLFdBQUssa0JBQWtCO0FBQUEsSUFDekIsT0FBTztBQUNMLFdBQUssaUJBQWlCLEtBQUssSUFBSSxHQUFHLEtBQUssaUJBQWlCLEtBQUssR0FBRztBQUFBLElBQ2xFO0FBR0EsUUFBSSxVQUFVLE1BQU07QUFDbEIsWUFBTSxVQUFVLFVBQVUsUUFBUTtBQUNsQyxXQUFLLFdBQVcsS0FBSyxJQUFJLEtBQUssVUFBVSxTQUFTLElBQUk7QUFDckQsVUFBSSxVQUFVO0FBQ1osaUJBQVMsTUFBTSxXQUFXLFNBQVMsTUFBTSxRQUFRLENBQUM7QUFDbEQsaUJBQVMsTUFBTSxpQkFBaUIsU0FBUyxTQUFTLEtBQUssUUFBUSxDQUFDLENBQUM7QUFBQSxNQUNuRTtBQUFBLElBQ0YsV0FBVyxVQUFVO0FBQ25CLGVBQVMsTUFBTSxVQUFVO0FBQ3pCLGVBQVMsTUFBTSxpQkFBaUI7QUFBQSxJQUNsQztBQUdBLFVBQU0sS0FBSyxLQUFLLFVBQVUsTUFBTSxFQUFFLElBQUksSUFBVSxlQUFRLEdBQUcsTUFBTSxDQUFDLENBQUM7QUFDbkUsVUFBTSxLQUFLLEtBQUssVUFBVSxNQUFNLEVBQUUsSUFBSSxJQUFVLGVBQVEsR0FBRyxNQUFNLENBQUMsQ0FBQztBQUNuRSxVQUFNLE1BQU0sR0FBRyxNQUFNLEVBQUUsS0FBSyxJQUFJLEdBQUc7QUFDbkMsVUFBTSxPQUFPLElBQUksV0FBVyxPQUFPLEtBQUssSUFBSSxLQUFLLFVBQVUsQ0FBQyxJQUFJLFVBQVU7QUFDMUUsUUFBSSxLQUFLO0FBRVQsVUFBTSxRQUFRLElBQVUsNkJBQXNCLElBQUksS0FBSyxFQUFFO0FBQ3pELFVBQU0sVUFBVSxJQUFVLG9CQUFhLE9BQU8sSUFBSSxRQUFRLFVBQVUsT0FBTyxHQUFHLEtBQUs7QUFFbkYsUUFBSSxDQUFDLEtBQUssWUFBWTtBQUNwQixXQUFLLGFBQWEsSUFBVSxZQUFLLFNBQVMsS0FBSyxTQUFTO0FBQ3hELFdBQUssVUFBVSxJQUFJLEtBQUssVUFBVTtBQUFBLElBQ3BDLE9BQU87QUFDTCxXQUFLLFdBQVcsU0FBUyxRQUFRO0FBQ2pDLFdBQUssV0FBVyxXQUFXO0FBQzNCLFdBQUssV0FBVyxVQUFVO0FBQUEsSUFDNUI7QUFFQSxVQUFNLE1BQU0sSUFBVSxhQUFNO0FBQzVCLFFBQUksVUFBVSxNQUFNO0FBQ2xCLFVBQUksT0FBTyxPQUFRLEVBQUUsS0FBSyxJQUFVLGFBQU0sUUFBUSxHQUFHLFVBQVUsSUFBSTtBQUFBLElBQ3JFLE9BQU87QUFDTCxVQUFJLE9BQU8sUUFBUSxFQUFFLEtBQUssSUFBVSxhQUFNLFFBQVEsSUFBSSxVQUFVLFFBQVEsSUFBSTtBQUFBLElBQzlFO0FBQ0EsU0FBSyxVQUFVLE1BQU0sS0FBSyxHQUFHO0FBQzdCLFNBQUssVUFBVSxTQUFTLEtBQUssR0FBRztBQUNoQyxTQUFLLFVBQVUsb0JBQW9CLE1BQU0sVUFBVTtBQUFBLEVBQ3JEO0FBQUEsRUFFUSx1QkFBdUIsSUFBa0I7QUFDL0MsZUFBVyxNQUFNLEtBQUssVUFBVTtBQUM5QixZQUFNLFFBQVEsSUFBVSxlQUFRLEdBQUcsSUFBSSxHQUFHLEdBQUcsSUFBSSxHQUFHLEdBQUcsSUFBSSxDQUFDO0FBQzVELFlBQU0sUUFBUSxLQUFLLE1BQU0sS0FBSyxVQUFVLElBQUksTUFBTSxHQUFHLEtBQUssVUFBVSxJQUFJLE1BQU0sQ0FBQztBQUMvRSxZQUFNLFFBQVEsS0FBSyxpQkFDZixLQUFLLE1BQU0sS0FBSyxVQUFVLElBQUksTUFBTSxHQUFHLEtBQUssVUFBVSxJQUFJLE1BQU0sQ0FBQyxJQUNqRTtBQUVKLFVBQUksR0FBRyxJQUFJLFNBQVMsWUFBWSxRQUFRLFFBQVEsUUFBUSxPQUFPO0FBQzdELGFBQUssZUFBZSxFQUFFO0FBQUEsTUFDeEIsV0FBVyxHQUFHLElBQUksU0FBUyxjQUFjLFFBQVEsUUFBUSxRQUFRLE9BQU87QUFDdEUsYUFBSyxlQUFlLEVBQUU7QUFBQSxNQUN4QixXQUFXLEdBQUcsSUFBSSxTQUFTLGVBQWUsS0FBSyxRQUFRLEtBQUssS0FBSyxTQUFTLEtBQUssS0FBSyxVQUFVO0FBQzVGLGNBQU0sWUFBWSxRQUFRO0FBQzFCLGNBQU0sWUFBWSxDQUFDLEdBQUcsSUFBSSxjQUFjLFFBQVE7QUFDaEQsWUFBSSxhQUFhLFdBQVc7QUFDMUIsZUFBSyxlQUFlLEVBQUU7QUFBQSxRQUN4QjtBQUFBLE1BQ0Y7QUFHQSxVQUFJLEdBQUcsSUFBSSxTQUFTLGFBQWEsR0FBRyxJQUFJLFNBQVMsYUFBYTtBQUM1RCxXQUFHLFFBQVEsU0FBUyxLQUFLLE1BQU0sR0FBRyxTQUFTLE1BQU07QUFDakQsY0FBTSxRQUFRLEdBQUcsSUFBSSxTQUFTLGNBQWMsT0FBTztBQUNuRCxXQUFHLFFBQVEsU0FBUyxJQUFJLFFBQVEsS0FBSyxJQUFJLEtBQUssVUFBVSxJQUFNLEdBQUcsSUFBSSxDQUFDLElBQUk7QUFBQSxNQUM1RTtBQUdBLFVBQUksR0FBRyxJQUFJLFNBQVMsYUFBYTtBQUMvQixZQUFJLEdBQUcsVUFBVSxLQUFLLFFBQVEsS0FBSyxLQUFLLFNBQVMsS0FBSyxLQUFLLFVBQVU7QUFDbkUsZ0JBQU0sS0FBSyxJQUFVLGVBQVEsR0FBRyxJQUFJLEdBQUcsR0FBRyxJQUFJLElBQUksS0FBSyxHQUFHLElBQUksQ0FBQztBQUMvRCxnQkFBTSxLQUFLLEtBQUssS0FBSyxJQUFJLE1BQU0sRUFBRSxJQUFJLElBQVUsZUFBUSxHQUFHLEtBQUssQ0FBQyxDQUFDO0FBQ2pFLGdCQUFNLE1BQU0sR0FBRyxNQUFNLEVBQUUsS0FBSyxJQUFJLEdBQUc7QUFDbkMsY0FBSSxLQUFLLE1BQU0sS0FBSyxJQUFJLEtBQUssVUFBVSxJQUFJLEdBQUcsSUFBSSxDQUFDLElBQUk7QUFDdkQsZ0JBQU0sUUFBUSxJQUFVLDZCQUFzQixJQUFJLEtBQUssRUFBRTtBQUN6RCxnQkFBTSxNQUFNLElBQVUsb0JBQWEsT0FBTyxJQUFJLE9BQU8sR0FBRyxLQUFLO0FBQzdELGNBQUksQ0FBQyxHQUFHLFVBQVU7QUFDaEIsa0JBQU0sTUFBTSxJQUFVLHlCQUFrQjtBQUFBLGNBQ3RDLE9BQU87QUFBQSxjQUNQLGFBQWE7QUFBQSxjQUNiLFNBQVM7QUFBQSxZQUNYLENBQUM7QUFDRCxlQUFHLFdBQVcsSUFBVSxZQUFLLEtBQUssR0FBRztBQUNyQyxpQkFBSyxVQUFVLElBQUksR0FBRyxRQUFRO0FBQUEsVUFDaEMsT0FBTztBQUNMLGVBQUcsU0FBUyxTQUFTLFFBQVE7QUFDN0IsZUFBRyxTQUFTLFdBQVc7QUFDdkIsZUFBRyxTQUFTLFVBQVU7QUFBQSxVQUN4QjtBQUFBLFFBQ0YsV0FBVyxHQUFHLFVBQVU7QUFDdEIsYUFBRyxTQUFTLFVBQVU7QUFBQSxRQUN4QjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsZUFBVyxLQUFLLEtBQUssV0FBVztBQUM5QixVQUFJLEVBQUUsSUFBSSxTQUFTLGFBQWM7QUFDakMsVUFBSSxhQUFhO0FBQ2pCLFVBQUksRUFBRSxJQUFJLGFBQWEsRUFBRSxJQUFJLFVBQVUsU0FBUyxHQUFHO0FBQ2pELHFCQUFhLEVBQUUsSUFBSSxVQUFVLE1BQU0sQ0FBQyxPQUFPLEtBQUssU0FBUyxLQUFLLENBQUMsTUFBTSxFQUFFLElBQUksT0FBTyxFQUFFLEdBQUcsTUFBTTtBQUFBLE1BQy9GO0FBQ0EsVUFBSSxjQUFjLENBQUMsRUFBRSxRQUFRO0FBQzNCLFVBQUUsU0FBUztBQUNYLGFBQUssTUFBTSxLQUFLLFdBQVcsR0FBRztBQUM5QixhQUFLLEtBQUssU0FBUyw2QkFBNkI7QUFBQSxNQUNsRDtBQUNBLFVBQUksRUFBRSxVQUFVLEVBQUUsZUFBZSxHQUFHO0FBQ2xDLFVBQUUsZUFBZSxLQUFLLElBQUksR0FBRyxFQUFFLGVBQWUsS0FBSyxHQUFHO0FBQ3RELFVBQUUsS0FBSyxTQUFTLElBQUksRUFBRSxRQUFRLEVBQUUsZ0JBQWdCLEVBQUUsSUFBSSxJQUFJO0FBQUEsTUFDNUQ7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUFBLEVBRVEsaUNBQWlDLElBQWtCO0FBQ3pELGVBQVcsS0FBSyxLQUFLLGNBQWM7QUFDakMsVUFBSSxFQUFFLFVBQVc7QUFDakIsUUFBRSxLQUFLLFNBQVMsS0FBSyxNQUFNLEVBQUUsU0FBUyxjQUFjLE1BQU07QUFDMUQsVUFBSSxFQUFFLFNBQVMsYUFBYTtBQUMxQixVQUFFLEtBQUssU0FBUyxJQUFJLEVBQUUsSUFBSSxJQUFJLEtBQUssSUFBSSxLQUFLLFVBQVUsTUFBTSxFQUFFLElBQUksQ0FBQyxJQUFJO0FBQUEsTUFDekU7QUFFQSxZQUFNLFFBQVEsS0FBSyxVQUFVLFdBQVcsRUFBRSxHQUFHO0FBQzdDLFlBQU0sUUFBUSxLQUFLLGlCQUFpQixLQUFLLFVBQVUsV0FBVyxFQUFFLEdBQUcsSUFBSTtBQUN2RSxVQUFJLFFBQVEsUUFBUSxRQUFRLE1BQU07QUFDaEMsVUFBRSxZQUFZO0FBQ2QsVUFBRSxLQUFLLFVBQVU7QUFDakIsWUFBSSxFQUFFLFNBQVMsUUFBUTtBQUNyQixlQUFLLEtBQUssU0FBUztBQUNuQixlQUFLLFNBQVM7QUFDZCxlQUFLLE1BQU0sS0FBSyxRQUFRLEdBQUc7QUFDM0IsZUFBSyxlQUFlLEVBQUUsS0FBSyxVQUFVLElBQUksR0FBRztBQUFBLFFBQzlDLFdBQVcsRUFBRSxTQUFTLFlBQVk7QUFDaEMsZUFBSyxLQUFLLFNBQVM7QUFDbkIsZUFBSyxTQUFTO0FBQ2QsZUFBSyxNQUFNLEtBQUssYUFBYSxJQUFJO0FBQ2pDLGVBQUssZUFBZSxFQUFFLEtBQUssVUFBVSxJQUFJLENBQUc7QUFDNUMsZUFBSyxLQUFLLFNBQVMsdUNBQXVDO0FBQUEsUUFDNUQsV0FBVyxFQUFFLFNBQVMsT0FBTztBQUMzQixlQUFLLGVBQWU7QUFDcEIsZUFBSyxTQUFTO0FBQ2QsZUFBSyxNQUFNLEtBQUssYUFBYSxHQUFHO0FBQ2hDLGVBQUssZUFBZSxFQUFFLEtBQUssVUFBVSxJQUFJLEdBQUc7QUFDNUMsZUFBSyxLQUFLLFNBQVMsc0JBQXNCO0FBQUEsUUFDM0MsV0FBVyxFQUFFLFNBQVMsYUFBYTtBQUNqQyxlQUFLLEtBQUssY0FBYztBQUN4QixlQUFLLEtBQUssaUJBQWlCO0FBQzNCLGVBQUssU0FBUztBQUNkLGVBQUssTUFBTSxLQUFLLGFBQWEsQ0FBRztBQUNoQyxlQUFLLGVBQWUsRUFBRSxJQUFJLE1BQU0sRUFBRSxJQUFJLElBQVUsZUFBUSxHQUFHLEdBQUcsQ0FBQyxDQUFDLEdBQUcsU0FBVSxJQUFJLEdBQUc7QUFDcEYsZUFBSyxLQUFLLFNBQVMsbUNBQW1DLG9CQUFvQiw2QkFBNkI7QUFBQSxRQUN6RztBQUNBLG9CQUFZLEtBQUssSUFBSTtBQUNyQixhQUFLLFFBQVE7QUFBQSxNQUNmO0FBQUEsSUFDRjtBQUVBLGVBQVcsTUFBTSxLQUFLLGFBQWE7QUFDakMsU0FBRyxLQUFLLFNBQVMsS0FBSyxLQUFLO0FBQzNCLFVBQUksQ0FBQyxHQUFHLGFBQWEsS0FBSyxVQUFVLFdBQVcsR0FBRyxHQUFHLElBQUksS0FBSztBQUM1RCxXQUFHLFlBQVk7QUFDZixhQUFLLFdBQVcsS0FBSyxHQUFHLEdBQUcsRUFBRSxJQUFJLElBQVUsZUFBUSxHQUFHLEtBQUssR0FBRyxDQUFDO0FBQy9ELGFBQUssU0FBUyxLQUFLO0FBQ25CLFdBQUcsTUFBTSxZQUFZO0FBQ3JCLGFBQUssTUFBTSxLQUFLLGFBQWEsSUFBSTtBQUNqQyxhQUFLLGVBQWUsR0FBRyxJQUFJLE1BQU0sRUFBRSxJQUFJLElBQVUsZUFBUSxHQUFHLEtBQUssQ0FBQyxDQUFDLEdBQUcsU0FBVSxJQUFJLEdBQUc7QUFDdkYsYUFBSyxLQUFLLFNBQVMsa0NBQWtDO0FBQ3JELG9CQUFZLEtBQUssSUFBSTtBQUNyQixhQUFLLFFBQVE7QUFBQSxNQUNmO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFBQSxFQUVRLGNBQWMsSUFBa0I7QUFDdEMsZUFBVyxLQUFLLEtBQUssU0FBUztBQUM1QixVQUFJLENBQUMsRUFBRSxNQUFPO0FBQ2QsUUFBRSxXQUFXLEtBQUssSUFBSSxHQUFHLEVBQUUsV0FBVyxFQUFFO0FBQ3hDLFFBQUUsV0FBVyxLQUFLLElBQUksR0FBRyxFQUFFLFdBQVcsRUFBRTtBQUd4QyxZQUFNLFdBQVcsRUFBRSxTQUFTO0FBQzVCLFlBQU0sYUFBYSxLQUFLLGlCQUFpQixFQUFFLElBQUksV0FBVyxLQUFLLFNBQVMsSUFBSTtBQUM1RSxZQUFNLGNBQWMsY0FBYyxXQUFXLEtBQUs7QUFDbEQsUUFBRSxjQUFjLGdCQUFnQixXQUFXLEtBQUssaUJBQWlCLE9BQU8sYUFBYSxJQUFNLEtBQUssaUJBQWlCO0FBRWpILFlBQU0sY0FBYyxFQUFFLElBQUksV0FBVyxLQUFLLFNBQVMsS0FBSyxXQUFXLE9BQU87QUFDMUUsVUFBSTtBQUNKLFVBQUksVUFBVSxFQUFFO0FBRWhCLFVBQUksRUFBRSxhQUFhO0FBQ2pCLGlCQUFTLEtBQUs7QUFDZCxrQkFBVSxFQUFFLFNBQVMsV0FBVyxPQUFPO0FBQUEsTUFDekMsV0FBVyxhQUFhO0FBQ3RCLGlCQUFTLEtBQUs7QUFDZCxrQkFBVSxFQUFFLFFBQVE7QUFBQSxNQUN0QixPQUFPO0FBQ0wsaUJBQVMsRUFBRSxPQUFPLEVBQUUsU0FBUyxLQUFLLEVBQUU7QUFDcEMsWUFBSSxFQUFFLElBQUksV0FBVyxNQUFNLElBQUksT0FBTyxFQUFFLE9BQU8sU0FBUyxHQUFHO0FBQ3pELFlBQUUsYUFBYSxFQUFFLFlBQVksS0FBSyxFQUFFLE9BQU87QUFDM0MsbUJBQVMsRUFBRSxPQUFPLEVBQUUsU0FBUztBQUFBLFFBQy9CO0FBQUEsTUFDRjtBQUVBLFlBQU0sTUFBTSxPQUFPLE1BQU0sRUFBRSxJQUFJLEVBQUUsR0FBRztBQUNwQyxVQUFJLElBQUk7QUFDUixVQUFJLElBQUksU0FBUyxJQUFJLE1BQU07QUFDekIsWUFBSSxVQUFVO0FBQ2QsVUFBRSxJQUFJLGdCQUFnQixLQUFLLFVBQVUsRUFBRTtBQUV2QyxZQUFJLFlBQVksS0FBSyxNQUFNO0FBQ3pCLGdCQUFNLE9BQU8sS0FBSyxLQUFLLElBQUksY0FBYztBQUN6QyxZQUFFLElBQUksSUFBVSxpQkFBVSxNQUFNLEVBQUUsSUFBSSxHQUFHLEtBQUssS0FBSyxRQUFRLElBQUksTUFBTSxLQUFLLEtBQUssUUFBUSxJQUFJLElBQUk7QUFDL0YsWUFBRSxJQUFJLElBQVUsaUJBQVUsTUFBTSxFQUFFLElBQUksR0FBRyxLQUFLLEtBQUssUUFBUSxJQUFJLE1BQU0sS0FBSyxLQUFLLFFBQVEsSUFBSSxJQUFJO0FBQUEsUUFDakc7QUFDQSxVQUFFLEtBQUssU0FBUyxJQUFJLEtBQUssTUFBTSxDQUFDLElBQUksR0FBRyxDQUFDLElBQUksQ0FBQztBQUFBLE1BQy9DO0FBRUEsUUFBRSxLQUFLLFNBQVMsSUFBSSxFQUFFLElBQUksR0FBRyxFQUFFLElBQUksSUFBSSxLQUFLLElBQUksS0FBSyxVQUFVLE1BQU0sRUFBRSxJQUFJLENBQUMsSUFBSSxNQUFNLEVBQUUsSUFBSSxDQUFDO0FBQzdGLFlBQU0sWUFBWSxFQUFFLFNBQVMsWUFBWSxPQUFPLFdBQVcsT0FBTztBQUNsRSxRQUFFLEtBQUssTUFBTSxVQUFVLEVBQUUsV0FBVyxJQUFJLFlBQVksT0FBTyxTQUFTO0FBR3BFLFVBQUksRUFBRSxZQUFZLEdBQUc7QUFDbkIsWUFBSSxLQUFLLGtCQUFrQixFQUFFLElBQUksV0FBVyxLQUFLLFNBQVMsSUFBSSxNQUFNO0FBQ2xFLFlBQUUsV0FBVztBQUNiLGVBQUssV0FBVyxXQUFXLEtBQUssSUFBSSxLQUFLO0FBQ3pDLGVBQUssb0JBQW9CO0FBQ3pCLGVBQUssS0FBSyxTQUFTLFdBQVcscUVBQXFFLHlDQUF5QztBQUFBLFFBQzlJLFdBQVcsRUFBRSxJQUFJLFdBQVcsS0FBSyxTQUFTLElBQUksTUFBTTtBQUNsRCxZQUFFLFdBQVc7QUFDYixlQUFLLFdBQVcsV0FBVyxLQUFLLElBQUksS0FBSztBQUFBLFFBQzNDO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQUEsRUFFUSxXQUFXLElBQWtCO0FBQ25DLFVBQU0sSUFBSSxLQUFLO0FBQ2YsUUFBSSxDQUFDLEtBQUssQ0FBQyxFQUFFLE1BQU87QUFFcEIsVUFBTSxlQUFlLEVBQUUsSUFBSSxXQUFXLEtBQUssU0FBUztBQUNwRCxRQUFJLENBQUMsRUFBRSxVQUFVLGVBQWUsTUFBTTtBQUNwQyxRQUFFLFNBQVM7QUFDWCxVQUFJLEVBQUUsSUFBSSxtQkFBbUI7QUFDM0IsYUFBSztBQUFBLFVBQ0g7QUFBQSxVQUNBLEdBQUcsRUFBRSxJQUFJLElBQUksZ0RBQWdELEVBQUUsY0FBYztBQUFBLFFBQy9FO0FBQUEsTUFDRixPQUFPO0FBQ0wsYUFBSyxLQUFLLFNBQVMsR0FBRyxFQUFFLElBQUksSUFBSSwwQ0FBMEM7QUFBQSxNQUM1RTtBQUNBLFVBQUksRUFBRSxJQUFJLGdCQUFnQjtBQUN4QixhQUFLLGtCQUFrQixDQUFDO0FBQUEsTUFDMUI7QUFDQSxXQUFLLFFBQVE7QUFBQSxJQUNmO0FBQ0EsUUFBSSxDQUFDLEVBQUUsT0FBUTtBQUVmLE1BQUUsV0FBVyxLQUFLLElBQUksR0FBRyxFQUFFLFdBQVcsRUFBRTtBQUN4QyxNQUFFLGNBQWMsS0FBSyxJQUFJLEdBQUcsRUFBRSxjQUFjLEVBQUU7QUFDOUMsTUFBRSxnQkFBZ0IsS0FBSyxJQUFJLEdBQUcsRUFBRSxnQkFBZ0IsRUFBRTtBQUNsRCxNQUFFLGNBQWM7QUFDaEIsUUFBSSxFQUFFLElBQUksa0JBQWtCLEVBQUUsVUFBVTtBQUN0QyxRQUFFLGtCQUFrQjtBQUFBLElBQ3RCO0FBR0EsUUFBSSxFQUFFLGVBQWUsRUFBRSxrQkFBa0IsRUFBRSxlQUFlO0FBQ3hELFFBQUUsWUFBWSxVQUFVLEVBQUU7QUFDMUIsVUFBSSxFQUFFLFVBQVU7QUFDZCxVQUFFLFlBQVksU0FBUyxLQUFLLE1BQU0sRUFBRSxVQUFVLElBQUksT0FBTztBQUN6RCxVQUFFLFlBQVksU0FBUyxJQUFJLEtBQUssSUFBSSxLQUFLLFVBQVUsR0FBRyxJQUFJO0FBQzFELGNBQU0sTUFBTSxLQUFLLGlCQUFpQjtBQUNsQyxjQUFNLGFBQWEsRUFBRSxpQkFBaUIsSUFBSSxNQUFNLEVBQUUsaUJBQWlCO0FBQ25FLFVBQUUsZUFBZSxvQkFBb0IsRUFBRSxjQUFjLElBQUksTUFBTSxPQUFPLEtBQUssSUFBSSxLQUFLLFVBQVUsQ0FBQyxJQUFJLE1BQU0sYUFBYTtBQUN0SCxVQUFFLGVBQWUsVUFBVSxFQUFFLGNBQWMsSUFBSSxPQUFPLE9BQU8sYUFBYTtBQUMxRSxVQUFFLGNBQWMsTUFBTSxPQUFPLEVBQUUsY0FBYyxJQUFJLFdBQVcsYUFBYSxJQUFJLFVBQVcsUUFBUTtBQUFBLE1BQ2xHO0FBQUEsSUFDRjtBQUVBLFFBQUksRUFBRSxXQUFXO0FBQ2YsVUFBSSxDQUFDLEVBQUUsWUFBWSxFQUFFLElBQUksbUJBQW1CO0FBQzFDLGNBQU0sUUFBUSxPQUFPLEtBQUssSUFBSSxLQUFLLFVBQVUsRUFBRSxJQUFJO0FBQ25ELFVBQUUsVUFBVSxNQUFNLFVBQVUsS0FBSztBQUNqQyxVQUFFLFVBQVUsU0FBUyxLQUFLLEtBQUs7QUFDL0IsVUFBRSxVQUFVLFlBQVksTUFBTSxLQUFLLElBQUksS0FBSyxVQUFVLEVBQUUsSUFBSTtBQUM1RCxVQUFFLFVBQVUsTUFBTSxPQUFPLFFBQVE7QUFBQSxNQUNuQyxPQUFPO0FBQ0wsVUFBRSxVQUFVLE1BQU0sVUFBVSxJQUFJO0FBQ2hDLFVBQUUsVUFBVSxTQUFTLEtBQUssS0FBSztBQUMvQixVQUFFLFVBQVUsWUFBWSxFQUFFLElBQUksb0JBQW9CLE1BQU07QUFDeEQsVUFBRSxVQUFVLE1BQU0sT0FBTyxFQUFFLElBQUksb0JBQW9CLFdBQVcsUUFBUTtBQUFBLE1BQ3hFO0FBQUEsSUFDRjtBQUVBLFVBQU0sVUFBVSxFQUFFLFNBQVM7QUFHM0IsUUFBSSxFQUFFLFVBQVUsY0FBYztBQUM1QixRQUFFLGtCQUFrQixLQUFLLElBQUksR0FBRyxFQUFFLGtCQUFrQixFQUFFO0FBRXRELGNBQVEsTUFBTSxPQUFPLFFBQVE7QUFDN0IsY0FBUSxVQUFVLE9BQU8sS0FBSyxJQUFJLEtBQUssVUFBVSxDQUFDLElBQUk7QUFDdEQsWUFBTSxNQUFNLE1BQU0sS0FBSyxJQUFJLEtBQUssVUFBVSxDQUFDLElBQUk7QUFDL0MsUUFBRSxTQUFTLE1BQU0sSUFBSSxLQUFLLEtBQUssR0FBRztBQUNsQyxRQUFFLFNBQVMsU0FBUyxJQUFJLEVBQUUsSUFBSSxHQUFHLEVBQUUsSUFBSSxJQUFJLE1BQU0sRUFBRSxJQUFJLENBQUM7QUFFeEQsVUFBSSxFQUFFLGFBQWE7QUFDakIsVUFBRSxZQUFZLFNBQVMsSUFBVSxpQkFBVSxLQUFLLEVBQUUsWUFBWSxTQUFTLEdBQUcsTUFBTSxLQUFLLENBQUM7QUFBQSxNQUN4RjtBQUNBLFFBQUUsS0FBSyxTQUFTLElBQUksRUFBRSxJQUFJLEdBQUcsRUFBRSxJQUFJLElBQUksTUFBTSxFQUFFLElBQUksQ0FBQztBQUNwRCxZQUFNQyxPQUFNLEVBQUUsV0FBVyxJQUFJLE9BQU87QUFDcEMsUUFBRSxLQUFLLE1BQU0sVUFBVUEsSUFBRztBQUUxQixVQUFJLEVBQUUsbUJBQW1CLEdBQUc7QUFDMUIsYUFBSyxpQkFBaUIsS0FBSztBQUFBLE1BQzdCO0FBQ0E7QUFBQSxJQUNGO0FBR0EsVUFBTSxTQUFTLEtBQUssZ0JBQWdCLFlBQVksS0FBSyxrQkFBa0IsRUFBRSxJQUFJLFdBQVcsS0FBSyxTQUFTLElBQUksS0FDdEcsS0FBSyxZQUNMLEtBQUs7QUFDVCxVQUFNLFdBQVcsT0FBTyxNQUFNLEVBQUUsSUFBSSxFQUFFLEdBQUc7QUFDekMsYUFBUyxJQUFJO0FBQ2IsVUFBTSxPQUFPLFNBQVMsT0FBTztBQUM3QixRQUFJLE9BQU8sS0FBSztBQUNkLFlBQU0sYUFBYSxLQUFLLE1BQU0sQ0FBQyxTQUFTLEdBQUcsQ0FBQyxTQUFTLENBQUM7QUFDdEQsUUFBRSxLQUFLLFNBQVMsSUFBSSxLQUFLLFVBQVUsRUFBRSxLQUFLLFNBQVMsR0FBRyxZQUFZLEtBQUssSUFBSSxHQUFHLEtBQUssR0FBRyxDQUFDO0FBQUEsSUFDekY7QUFFQSxVQUFNLGFBQWEsRUFBRSxVQUFVLElBQUksTUFBTTtBQUV6QyxRQUFJLEVBQUUsVUFBVSxVQUFVLEVBQUUsVUFBVSxTQUFTO0FBQzdDLGNBQVEsVUFBVTtBQUNsQixVQUFJLE9BQU8sS0FBSztBQUNkLGlCQUFTLFVBQVU7QUFDbkIsVUFBRSxJQUFJLGdCQUFnQixVQUFVLGFBQWEsRUFBRTtBQUUvQyxjQUFNLFNBQVMsS0FBSyxJQUFJLEdBQUcsRUFBRSxJQUFJLGNBQWMsR0FBRztBQUNsRCxVQUFFLElBQUksSUFBVSxpQkFBVSxNQUFNLEVBQUUsSUFBSSxHQUFHLEVBQUUsUUFBUSxJQUFJLFFBQVEsRUFBRSxRQUFRLElBQUksTUFBTTtBQUNuRixVQUFFLElBQUksSUFBVSxpQkFBVSxNQUFNLEVBQUUsSUFBSSxHQUFHLEVBQUUsUUFBUSxJQUFJLFFBQVEsRUFBRSxRQUFRLElBQUksTUFBTTtBQUFBLE1BQ3JGO0FBQ0EsVUFBSSxFQUFFLElBQUksa0JBQWtCLEVBQUUsa0JBQWtCLEdBQUc7QUFDakQsY0FBTSxlQUFlLEtBQUssUUFBUSxPQUFPLENBQUMsTUFBTSxFQUFFLFNBQVMsRUFBRSxZQUFZLEVBQUU7QUFDM0UsY0FBTSxhQUFhLEVBQUUsVUFBVSxJQUFJLElBQUk7QUFDdkMsWUFBSSxlQUFlLFlBQVk7QUFDN0IsWUFBRSxRQUFRO0FBQ1YsWUFBRSxhQUFhO0FBQ2YsWUFBRSxpQkFBaUIsRUFBRSxVQUFVLElBQUksS0FBTztBQUFBLFFBQzVDLE9BQU87QUFDTCxZQUFFLGlCQUFpQjtBQUFBLFFBQ3JCO0FBQUEsTUFDRixXQUFXLEVBQUUsY0FBYyxHQUFHO0FBQzVCLFVBQUUsUUFBUTtBQUNWLFVBQUUsYUFBYSxFQUFFLFVBQVUsSUFBSSxPQUFPO0FBQUEsTUFDeEM7QUFBQSxJQUNGLFdBQVcsRUFBRSxVQUFVLFVBQVU7QUFDL0IsWUFBTSxPQUFPLElBQUksS0FBSyxJQUFJLEdBQUcsRUFBRSxVQUFVLElBQUk7QUFDN0MsY0FBUSxNQUFNLE9BQU8sUUFBUTtBQUM3QixjQUFRLFVBQVUsT0FBTyxPQUFPO0FBQ2hDLFlBQU0sTUFBTSxNQUFNLE9BQU87QUFDekIsUUFBRSxTQUFTLE1BQU0sSUFBSSxLQUFLLEtBQUssR0FBRztBQUNsQyxRQUFFLFNBQVMsU0FBUyxJQUFJLEVBQUUsSUFBSSxHQUFHLEVBQUUsSUFBSSxJQUFJLE1BQU0sRUFBRSxJQUFJLENBQUM7QUFDeEQsVUFBSSxFQUFFLGFBQWE7QUFDakIsVUFBRSxZQUFZLFNBQVMsSUFBSSxDQUFDLE9BQU87QUFBQSxNQUNyQztBQUNBLFVBQUksRUFBRSxjQUFjLEdBQUc7QUFDckIsYUFBSyxrQkFBa0IsRUFBRSxVQUFVLElBQUksSUFBSSxDQUFDO0FBQzVDLGFBQUssS0FBSyxTQUFTLEdBQUcsRUFBRSxJQUFJLElBQUksMEJBQTBCO0FBQzFELFVBQUUsUUFBUTtBQUNWLFVBQUUsYUFBYTtBQUFBLE1BQ2pCO0FBQUEsSUFDRixXQUFXLEVBQUUsVUFBVSxhQUFhO0FBRWxDLFlBQU0sTUFBTSxFQUFFLFVBQVUsSUFBSSxPQUFPO0FBQ25DLFlBQU0sT0FBTyxJQUFJLEtBQUssSUFBSSxHQUFHLEVBQUUsVUFBVSxJQUFJO0FBQzdDLGNBQVEsTUFBTSxPQUFPLFFBQVE7QUFDN0IsY0FBUSxVQUFVLE9BQU8sT0FBTztBQUNoQyxZQUFNLE1BQU0sSUFBTSxPQUFPO0FBQ3pCLFFBQUUsU0FBUyxNQUFNLElBQUksS0FBSyxLQUFLLEdBQUc7QUFDbEMsUUFBRSxTQUFTLFNBQVMsSUFBSSxFQUFFLElBQUksR0FBRyxFQUFFLElBQUksSUFBSSxNQUFNLEVBQUUsSUFBSSxDQUFDO0FBQ3hELFVBQUksRUFBRSxhQUFhO0FBQ2pCLFVBQUUsWUFBWSxTQUFTLElBQUksQ0FBQyxPQUFPO0FBQUEsTUFDckM7QUFDQSxVQUFJLEVBQUUsY0FBYyxHQUFHO0FBQ3JCLFVBQUUsUUFBUTtBQUNWLFVBQUUsYUFBYTtBQUNmLGFBQUssTUFBTSxLQUFLLE9BQU8sQ0FBRztBQUMxQixhQUFLLFdBQVcsS0FBSyxJQUFJLEtBQUssVUFBVSxJQUFJO0FBQzVDLGFBQUssZUFBZSxFQUFFLElBQUksTUFBTSxFQUFFLElBQUksSUFBVSxlQUFRLEdBQUcsS0FBSyxDQUFDLENBQUMsR0FBRyxFQUFFLElBQUksT0FBTyxJQUFJLEdBQUc7QUFDekYsWUFBSSxLQUFLLFVBQVUsV0FBVyxFQUFFLEdBQUcsSUFBSSxLQUFLO0FBQzFDLGVBQUssV0FBVyxFQUFFLFVBQVUsSUFBSSxLQUFLLElBQUksS0FBSztBQUFBLFFBQ2hEO0FBQ0EsWUFBSSxLQUFLLGtCQUFrQixLQUFLLFVBQVUsV0FBVyxFQUFFLEdBQUcsSUFBSSxLQUFLO0FBQ2pFLGVBQUssV0FBVyxJQUFJLEtBQUs7QUFBQSxRQUMzQjtBQUFBLE1BQ0Y7QUFBQSxJQUNGLFdBQVcsRUFBRSxVQUFVLFFBQVE7QUFDN0IsVUFBSSxFQUFFLFlBQWEsR0FBRSxZQUFZLFNBQVMsSUFBSTtBQUM5QyxjQUFRLFVBQVUsS0FBSyxJQUFJLEdBQUcsUUFBUSxVQUFVLEtBQUssR0FBRztBQUN4RCxVQUFJLEVBQUUsY0FBYyxHQUFHO0FBQ3JCLFVBQUUsUUFBUTtBQUNWLFVBQUUsYUFBYSxFQUFFLFVBQVUsSUFBSSxPQUFPO0FBQUEsTUFDeEM7QUFBQSxJQUNGLFdBQVcsRUFBRSxVQUFVLFdBQVc7QUFDaEMsY0FBUSxVQUFVO0FBQ2xCLFVBQUksRUFBRSxZQUFhLEdBQUUsWUFBWSxTQUFTLElBQVUsaUJBQVUsS0FBSyxFQUFFLFlBQVksU0FBUyxHQUFHLEdBQUcsS0FBSyxDQUFDO0FBQ3RHLFVBQUksRUFBRSxjQUFjLEdBQUc7QUFDckIsVUFBRSxRQUFRO0FBQ1YsVUFBRSxhQUFhLEVBQUUsVUFBVSxJQUFJLE1BQU07QUFBQSxNQUN2QztBQUFBLElBQ0Y7QUFFQSxNQUFFLEtBQUssU0FBUyxLQUFLLEVBQUUsR0FBRztBQUMxQixVQUFNLE1BQU0sRUFBRSxXQUFXLElBQUksT0FBTztBQUNwQyxNQUFFLEtBQUssTUFBTSxVQUFVLEdBQUc7QUFBQSxFQUM1QjtBQUFBLEVBRVEsYUFBYSxJQUFrQjtBQUNyQyxRQUFJLENBQUMsS0FBSyxZQUFhO0FBQ3ZCLFVBQU0sUUFBUSxDQUFDLEtBQUssTUFBTSxxQkFBcUIsS0FBSyxjQUFjO0FBQ2xFLFVBQU0sU0FBUyxDQUFDLEtBQUssTUFBTSxzQkFBc0IsQ0FBQyxLQUFLLFFBQVEsQ0FBQyxLQUFLLEtBQUs7QUFDMUUsU0FBSyxpQkFBaUIsU0FBUztBQUUvQixVQUFNLE9BQU8sS0FBSyxZQUFZLGdCQUFnQixZQUFZO0FBQzFELFFBQUksTUFBTTtBQUNSLFlBQU0sTUFBTSxLQUFLO0FBQ2pCLFVBQUksS0FBSyxnQkFBZ0I7QUFDdkIsWUFBSSxNQUFNLE9BQU8sT0FBUTtBQUN6QixZQUFJLFNBQVMsT0FBTyxPQUFRO0FBQzVCLFlBQUksb0JBQW9CLE1BQU0sS0FBSyxJQUFJLEtBQUssVUFBVSxDQUFDLElBQUk7QUFBQSxNQUM3RCxPQUFPO0FBQ0wsWUFBSSxNQUFNLE9BQU8sT0FBUTtBQUN6QixZQUFJLFNBQVMsT0FBTyxPQUFRO0FBQzVCLFlBQUksb0JBQW9CO0FBQUEsTUFDMUI7QUFDQSxXQUFLLFNBQVMsS0FBSyxLQUFLO0FBQUEsSUFDMUI7QUFFQSxVQUFNLFlBQVksSUFBVSxlQUFRLEtBQUssTUFBTSxPQUFPLEdBQUcsS0FBSyxNQUFNLE9BQU8sR0FBRyxLQUFLLE1BQU0sT0FBTyxDQUFDO0FBQ2pHLFFBQUksS0FBSyxVQUFVLFdBQVcsU0FBUyxJQUFJLEtBQUs7QUFDOUMsVUFBSSxLQUFLLGdCQUFnQjtBQUN2QixhQUFLLGNBQWM7QUFBQSxNQUNyQixPQUFPO0FBQ0wsY0FBTSxNQUFNLEtBQUssTUFBTSxxQkFDbkIsVUFBVSxLQUFLLE1BQU0sSUFBSSxRQUFRLFVBQVUsMkJBQzNDO0FBQ0osYUFBSyxLQUFLLFNBQVMsR0FBRztBQUFBLE1BQ3hCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFBQSxFQUVRLGdCQUFzQjtBQUM1QixTQUFLLE1BQU0sS0FBSyxXQUFXLENBQUc7QUFDOUIsU0FBSyxTQUFTO0FBQ2QsUUFBSSxDQUFDLEtBQUssS0FBSyxnQkFBZ0IsU0FBUyxLQUFLLE1BQU0sS0FBSyxHQUFHO0FBQ3pELFdBQUssS0FBSyxnQkFBZ0IsS0FBSyxLQUFLLE1BQU0sS0FBSztBQUFBLElBQ2pEO0FBQ0EsU0FBSyxLQUFLLGdCQUFnQixLQUFLLElBQUksS0FBSyxLQUFLLGVBQWUsS0FBSyxJQUFJLE9BQU8sU0FBUyxHQUFHLEtBQUssTUFBTSxRQUFRLENBQUMsQ0FBQztBQUM3RyxTQUFLLEtBQUssWUFBWSxLQUFLLElBQUksS0FBSyxLQUFLLFdBQVcsS0FBSyxLQUFLO0FBQzlELGdCQUFZLEtBQUssSUFBSTtBQUVyQixRQUFJLEtBQUssTUFBTSxRQUFRLE9BQU8sU0FBUyxHQUFHO0FBQ3hDLFlBQU0sVUFBVSxLQUFLLE1BQU0sUUFBUTtBQUNuQyxXQUFLLEtBQUssU0FBUyxHQUFHLEtBQUssTUFBTSxJQUFJLHNCQUFzQixPQUFPLE9BQU8sRUFBRSxJQUFJLEtBQUs7QUFDcEYsV0FBSyxXQUFXLE9BQU87QUFBQSxJQUN6QixPQUFPO0FBQ0wsV0FBSyxTQUFTO0FBQ2QsV0FBSyxrQkFBa0I7QUFDdkIsV0FBSyxRQUFRO0FBQ2IsV0FBSyxLQUFLLFlBQVksRUFBRSxTQUFTLE1BQU0sT0FBTyxLQUFLLE9BQU8sT0FBTyxLQUFLLEtBQUssT0FBTyxZQUFZLEtBQUssS0FBSyxXQUFXLENBQUM7QUFBQSxJQUN0SDtBQUFBLEVBQ0Y7QUFBQSxFQUVRLFdBQVcsUUFBZ0IsTUFBcUI7QUFDdEQsUUFBSSxLQUFLLGNBQWMsS0FBSyxDQUFDLEtBQU07QUFDbkMsU0FBSyxjQUFjO0FBQ25CLFNBQUssU0FBUyxLQUFLLElBQUksR0FBRyxLQUFLLFNBQVMsTUFBTTtBQUM5QyxTQUFLLFdBQVcsS0FBSyxJQUFJLEtBQUssVUFBVSxHQUFHO0FBQzNDLFNBQUssTUFBTSxLQUFLLE9BQU8sR0FBRztBQUUxQixRQUFJLE1BQU07QUFDUixXQUFLLFVBQVUsS0FBSyxLQUFLLFVBQVU7QUFDbkMsV0FBSyxVQUFVLElBQUksR0FBRyxHQUFHLENBQUM7QUFDMUIsV0FBSyxvQkFBb0I7QUFBQSxJQUMzQjtBQUVBLFFBQUksS0FBSyxVQUFVLEdBQUc7QUFDcEIsV0FBSyxTQUFTO0FBQ2QsVUFBSSxLQUFLLFFBQVEsR0FBRztBQUNsQixhQUFLLFNBQVMsS0FBSztBQUNuQixhQUFLLFVBQVUsS0FBSyxLQUFLLFVBQVU7QUFDbkMsYUFBSyxVQUFVLElBQUksR0FBRyxHQUFHLENBQUM7QUFDMUIsYUFBSyxvQkFBb0I7QUFDekIsYUFBSyxLQUFLLFNBQVMsOEJBQThCO0FBQUEsTUFDbkQsT0FBTztBQUNMLGFBQUssU0FBUztBQUNkLGFBQUssa0JBQWtCO0FBQ3ZCLGFBQUssS0FBSyxZQUFZLEVBQUUsU0FBUyxPQUFPLE9BQU8sS0FBSyxPQUFPLE9BQU8sS0FBSyxLQUFLLE9BQU8sWUFBWSxLQUFLLEtBQUssV0FBVyxDQUFDO0FBQUEsTUFDdkg7QUFBQSxJQUNGO0FBQ0EsU0FBSyxRQUFRO0FBQUEsRUFDZjtBQUFBLEVBRVEsZ0JBQWdCLElBQWtCO0FBQ3hDLGFBQVMsSUFBSSxLQUFLLFVBQVUsU0FBUyxHQUFHLEtBQUssR0FBRyxLQUFLO0FBQ25ELFlBQU0sS0FBSyxLQUFLLFVBQVUsQ0FBQztBQUMzQixTQUFHLFFBQVE7QUFDWCxVQUFJLEdBQUcsUUFBUSxHQUFHO0FBQ2hCLGFBQUssVUFBVSxPQUFPLEdBQUcsSUFBSTtBQUM3QixRQUFDLEdBQUcsS0FBSyxTQUE0QixRQUFRO0FBQzdDLGFBQUssVUFBVSxPQUFPLEdBQUcsQ0FBQztBQUMxQjtBQUFBLE1BQ0Y7QUFDQSxTQUFHLElBQUksS0FBSyxNQUFNO0FBQ2xCLFNBQUcsS0FBSyxTQUFTLGdCQUFnQixHQUFHLEtBQUssRUFBRTtBQUMzQyxTQUFHLEtBQUssU0FBUyxLQUFLLEtBQUs7QUFDM0IsU0FBRyxLQUFLLFNBQVMsS0FBSyxLQUFLO0FBQzNCLFlBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxHQUFHLE9BQU8sR0FBRyxPQUFPO0FBQzlDLE1BQUMsR0FBRyxLQUFLLFNBQXFDLFVBQVU7QUFDeEQsU0FBRyxLQUFLLE1BQU0sVUFBVSxLQUFLO0FBQUEsSUFDL0I7QUFBQSxFQUNGO0FBQUEsRUFFUSxxQkFBcUIsSUFBa0I7QUFDN0MsUUFBSSxLQUFLLGNBQWM7QUFDckIsV0FBSyxhQUFhLFNBQVMsS0FBSyxLQUFLO0FBQ3JDLFdBQUssYUFBYSxTQUFTLElBQUksS0FBSyxJQUFJLEtBQUssVUFBVSxHQUFHLElBQUk7QUFBQSxJQUNoRTtBQUFBLEVBQ0Y7QUFBQSxFQUVRLGtCQUFrQixLQUFhLGFBQXNCLGFBQTRCO0FBQ3ZGLFFBQUksS0FBSyxZQUFZO0FBQ25CLFdBQUssV0FBVyxTQUFTLEtBQUssS0FBSyxTQUFTO0FBQzVDLFdBQUssV0FBVyxTQUFTLElBQUksS0FBSztBQUNsQyxZQUFNLE1BQU0sY0FBYyxLQUFLLElBQUksS0FBSyxJQUFJLEtBQUssVUFBVSxFQUFFLENBQUMsSUFBSSxPQUFPLEtBQUssSUFBSSxLQUFLLFVBQVUsR0FBRyxJQUFJO0FBQ3hHLFdBQUssV0FBVyxTQUFTLEtBQUs7QUFDOUIsWUFBTSxPQUFPLEtBQUssV0FBVyxnQkFBZ0IsV0FBVztBQUN4RCxVQUFJLEtBQU0sTUFBSyxTQUFTLElBQUksY0FBYyxPQUFPLEtBQUssSUFBSSxLQUFLLFVBQVUsRUFBRSxJQUFJLE9BQU8sT0FBTyxLQUFLLElBQUksS0FBSyxVQUFVLEdBQUcsSUFBSTtBQUM1SCxZQUFNLE9BQU8sS0FBSyxXQUFXLGdCQUFnQixjQUFjO0FBQzNELFlBQU0sT0FBTyxLQUFLLFdBQVcsZ0JBQWdCLGVBQWU7QUFDNUQsVUFBSSxRQUFRLE1BQU07QUFDaEIsY0FBTSxRQUFRLGNBQWMsS0FBSyxJQUFJLEtBQUssVUFBVSxFQUFFLElBQUksT0FBTztBQUNqRSxhQUFLLFNBQVMsSUFBSTtBQUNsQixhQUFLLFNBQVMsSUFBSSxDQUFDO0FBQUEsTUFDckI7QUFBQSxJQUNGO0FBRUEsUUFBSSxLQUFLLGNBQWMsS0FBSyxnQkFBZ0I7QUFDMUMsV0FBSyxXQUFXLFNBQVMsS0FBSyxLQUFLLFNBQVM7QUFDNUMsV0FBSyxXQUFXLFNBQVMsS0FBSyxPQUFPLEtBQUssSUFBSSxLQUFLLFVBQVUsR0FBRyxJQUFJO0FBQ3BFLFdBQUssV0FBVyxTQUFTLElBQUksS0FBSztBQUNsQyxZQUFNLElBQUksY0FBYyxPQUFPO0FBQy9CLFdBQUssV0FBVyxNQUFNLElBQUksR0FBRyxJQUFNLEtBQUssSUFBSSxLQUFLLFVBQVUsQ0FBQyxJQUFJLE1BQU0sQ0FBQztBQUFBLElBQ3pFO0FBQUEsRUFDRjtBQUFBLEVBRVEsYUFBYSxLQUFtQjtBQUN0QyxVQUFNLFFBQVEsS0FBSyxJQUFJLEtBQUssUUFBUSxJQUFJLEtBQUs7QUFDN0MsVUFBTSxPQUFPLEtBQUssSUFBSSxLQUFLLFFBQVEsSUFBSSxLQUFLO0FBQzVDLFVBQU0sU0FBUyxLQUFLLFdBQVcsS0FBSyxLQUFLLE9BQU8sSUFBSSxPQUFPLEtBQUssV0FBVztBQUMzRSxVQUFNLFNBQVMsS0FBSyxXQUFXLEtBQUssS0FBSyxPQUFPLElBQUksT0FBTyxLQUFLLFdBQVc7QUFFM0UsU0FBSyxPQUFPLFNBQVM7QUFBQSxNQUNuQixLQUFLLFNBQVMsSUFBSSxLQUFLLElBQUksS0FBSyxNQUFNLElBQUksUUFBUTtBQUFBLE1BQ2xELEtBQUssU0FBUyxJQUFJLE9BQU87QUFBQSxNQUN6QixLQUFLLFNBQVMsSUFBSSxLQUFLLElBQUksS0FBSyxNQUFNLElBQUk7QUFBQSxJQUM1QztBQUNBLFNBQUssT0FBTyxPQUFPLEtBQUssUUFBUTtBQUFBLEVBQ2xDO0FBQUEsRUFFUSxvQkFBb0IsSUFBa0I7QUFDNUMsVUFBTSxPQUFPLFVBQVUsY0FBYztBQUNyQyxRQUFJLENBQUMsS0FBTTtBQUNYLFVBQU0sS0FBSyxLQUFLLENBQUM7QUFDakIsUUFBSSxDQUFDLEdBQUk7QUFDVCxVQUFNLEtBQUssS0FBSyxJQUFJLEdBQUcsS0FBSyxDQUFDLEtBQUssQ0FBQyxJQUFJLE9BQU8sR0FBRyxLQUFLLENBQUMsSUFBSTtBQUMzRCxVQUFNLEtBQUssS0FBSyxJQUFJLEdBQUcsS0FBSyxDQUFDLEtBQUssQ0FBQyxJQUFJLE9BQU8sR0FBRyxLQUFLLENBQUMsSUFBSTtBQUMzRCxTQUFLLFVBQVUsS0FBSyxNQUFNLEtBQUssS0FBSyxLQUFLLFNBQVM7QUFDbEQsU0FBSyxXQUFXLEtBQUssSUFBSSxNQUFNLEtBQUssSUFBSSxNQUFNLEtBQUssV0FBVyxLQUFLLE1BQU0sRUFBRSxDQUFDO0FBQUEsRUFDOUU7QUFBQSxFQUVRLFVBQVUsR0FBVyxHQUFXLEdBQW1CO0FBQ3pELFFBQUksUUFBUyxJQUFJLElBQUksS0FBSyxPQUFPLEtBQUssS0FBSyxLQUFNLEtBQUs7QUFDdEQsUUFBSSxPQUFPLENBQUMsS0FBSyxHQUFJLFNBQVEsS0FBSyxLQUFLO0FBQ3ZDLFdBQU8sSUFBSSxPQUFPO0FBQUEsRUFDcEI7QUFBQTtBQUFBO0FBQUE7QUFBQSxFQUtRLFlBQWtCO0FBQ3hCLFdBQU8saUJBQWlCLFdBQVcsQ0FBQyxNQUFNO0FBQ3hDLFVBQUksQ0FBQyxTQUFTLFdBQVcsYUFBYSxhQUFhLGNBQWMsS0FBSyxFQUFFLFNBQVMsRUFBRSxJQUFJLEdBQUc7QUFDeEYsWUFBSSxLQUFLLFdBQVcsVUFBVyxHQUFFLGVBQWU7QUFBQSxNQUNsRDtBQUNBLFdBQUssU0FBUyxJQUFJLEVBQUUsSUFBSTtBQUV4QixVQUFJLEVBQUUsU0FBUyxZQUFZLEVBQUUsU0FBUyxRQUFRO0FBQzVDLFlBQUksS0FBSyxXQUFXLFVBQVcsTUFBSyxNQUFNO0FBQUEsaUJBQ2pDLEtBQUssV0FBVyxTQUFVLE1BQUssT0FBTztBQUMvQztBQUFBLE1BQ0Y7QUFFQSxVQUFJLEtBQUssV0FBVyxVQUFXO0FBQy9CLFdBQUssTUFBTSxPQUFPO0FBRWxCLFVBQUksRUFBRSxTQUFTLFFBQVMsTUFBSyxhQUFhO0FBQzFDLFVBQUksRUFBRSxTQUFTLFVBQVUsRUFBRSxTQUFTLE1BQU8sTUFBSyxvQkFBb0I7QUFDcEUsVUFBSSxFQUFFLFNBQVMsVUFBVSxFQUFFLFNBQVMsU0FBVSxNQUFLLG9CQUFvQjtBQUN2RSxVQUFJLEVBQUUsU0FBUyxVQUFVLEVBQUUsU0FBUyxTQUFVLE1BQUssb0JBQW9CO0FBQ3ZFLFVBQUksRUFBRSxTQUFTLFVBQVUsRUFBRSxTQUFTLFNBQVUsTUFBSyxvQkFBb0I7QUFBQSxJQUN6RSxDQUFDO0FBRUQsV0FBTyxpQkFBaUIsU0FBUyxDQUFDLE1BQU07QUFDdEMsV0FBSyxTQUFTLE9BQU8sRUFBRSxJQUFJO0FBQUEsSUFDN0IsQ0FBQztBQUVELFNBQUssT0FBTyxpQkFBaUIsZUFBZSxDQUFDLE1BQU07QUFDakQsVUFBSSxLQUFLLFdBQVcsVUFBVztBQUMvQixXQUFLLE1BQU0sT0FBTztBQUNsQixXQUFLLGFBQWE7QUFDbEIsV0FBSyxZQUFZO0FBQ2pCLFdBQUssZUFBZSxFQUFFO0FBQ3RCLFdBQUssZUFBZSxFQUFFO0FBQUEsSUFDeEIsQ0FBQztBQUVELFdBQU8saUJBQWlCLGVBQWUsQ0FBQyxNQUFNO0FBQzVDLFVBQUksQ0FBQyxLQUFLLGNBQWMsS0FBSyxXQUFXLFVBQVc7QUFDbkQsWUFBTSxLQUFLLEVBQUUsVUFBVSxLQUFLO0FBQzVCLFlBQU0sS0FBSyxFQUFFLFVBQVUsS0FBSztBQUM1QixVQUFJLEtBQUssTUFBTSxJQUFJLEVBQUUsSUFBSSxFQUFHLE1BQUssWUFBWTtBQUM3QyxXQUFLLGVBQWUsRUFBRTtBQUN0QixXQUFLLGVBQWUsRUFBRTtBQUN0QixZQUFNLE9BQU8sUUFBUyxLQUFLLEtBQUssU0FBUztBQUN6QyxXQUFLLFVBQVUsS0FBSztBQUNwQixXQUFLLFdBQVcsS0FBSyxJQUFJLE1BQU0sS0FBSyxJQUFJLE1BQU0sS0FBSyxXQUFXLEtBQUssSUFBSSxDQUFDO0FBQUEsSUFDMUUsQ0FBQztBQUVELFdBQU8saUJBQWlCLGFBQWEsQ0FBQyxNQUFNO0FBQzFDLFVBQUksS0FBSyxjQUFjLENBQUMsS0FBSyxhQUFhLEVBQUUsV0FBVyxLQUFLLEtBQUssV0FBVyxXQUFXO0FBQ3JGLGFBQUssb0JBQW9CO0FBQUEsTUFDM0I7QUFDQSxXQUFLLGFBQWE7QUFBQSxJQUNwQixDQUFDO0FBRUQsU0FBSyxPQUFPO0FBQUEsTUFDVjtBQUFBLE1BQ0EsQ0FBQyxNQUFNO0FBQ0wsWUFBSSxLQUFLLFdBQVcsVUFBVztBQUMvQixhQUFLLFVBQVUsS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJLE1BQU0sS0FBSyxVQUFVLEVBQUUsU0FBUyxJQUFLLENBQUM7QUFBQSxNQUM5RTtBQUFBLE1BQ0EsRUFBRSxTQUFTLEtBQUs7QUFBQSxJQUNsQjtBQUFBLEVBQ0Y7QUFBQSxFQUVPLGlCQUE4QjtBQUNuQyxVQUFNLE9BQU8sS0FBSyxpQkFBaUIsS0FBSyxVQUFVLFdBQVcsS0FBSyxTQUFTLElBQUk7QUFDL0UsVUFBTSxPQUFPLEtBQUssYUFBYTtBQUMvQixVQUFNLFlBQVksS0FBSyxpQkFBaUI7QUFFeEMsUUFBSSxZQUFZLEtBQUssTUFBTTtBQUMzQixRQUFJLEtBQUssUUFBUSxLQUFLLEtBQUssSUFBSSxtQkFBbUI7QUFDaEQsVUFBSSxDQUFDLEtBQUssS0FBSyxPQUFPO0FBQ3BCLG9CQUFZLEdBQUcsS0FBSyxLQUFLLElBQUksSUFBSTtBQUFBLE1BQ25DLFdBQVcsS0FBSyxLQUFLLFFBQVE7QUFDM0IsWUFBSSxLQUFLLEtBQUssVUFBVTtBQUN0QixzQkFBWSxZQUFZLEtBQUssS0FBSyxjQUFjLG1CQUFtQixTQUFTLElBQUksS0FBSyxLQUFLLGNBQWM7QUFBQSxRQUMxRyxPQUFPO0FBQ0wsc0JBQVksdUNBQXVDLEtBQUssS0FBSyxJQUFJLElBQUk7QUFBQSxRQUN2RTtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsV0FBTztBQUFBLE1BQ0wsUUFBUSxLQUFLO0FBQUEsTUFDYixZQUFZLEtBQUssTUFBTTtBQUFBLE1BQ3ZCLFdBQVcsR0FBRyxLQUFLLE1BQU0sUUFBUSxXQUFNLEtBQUssTUFBTSxJQUFJO0FBQUEsTUFDdEQ7QUFBQSxNQUNBLFFBQVEsS0FBSyxNQUFNLEtBQUssTUFBTTtBQUFBLE1BQzlCLFdBQVcsS0FBSztBQUFBLE1BQ2hCLE9BQU8sS0FBSyxLQUFLO0FBQUEsTUFDakIsTUFBTSxLQUFLO0FBQUEsTUFDWCxZQUFZLEtBQUssS0FBSztBQUFBLE1BQ3RCLE9BQU8sS0FBSztBQUFBLE1BQ1osYUFBYSxLQUFLO0FBQUEsTUFDbEIsZ0JBQWdCLEtBQUs7QUFBQSxNQUNyQixnQkFBZ0IsS0FBSztBQUFBLE1BQ3JCLGdCQUFnQixLQUFLLEtBQUssa0JBQWtCLEtBQUssTUFBTSxTQUFTO0FBQUEsTUFDaEUsZ0JBQWdCO0FBQUEsTUFDaEIsV0FBVztBQUFBLE1BQ1gsZUFBZSxLQUFLLElBQUksR0FBRyxPQUFPLElBQUk7QUFBQSxNQUN0QyxnQkFBZ0IsS0FBSztBQUFBLE1BQ3JCLE1BQU0sS0FBSyxRQUFRLEtBQUssS0FBSyxRQUN6QjtBQUFBLFFBQ0UsTUFBTSxLQUFLLEtBQUssSUFBSTtBQUFBLFFBQ3BCLElBQUksS0FBSyxLQUFLO0FBQUEsUUFDZCxPQUFPLEtBQUssS0FBSztBQUFBLFFBQ2pCLFFBQVEsS0FBSyxLQUFLO0FBQUEsUUFDbEIsT0FBTyxLQUFLLEtBQUs7QUFBQSxRQUNqQixVQUFVLEtBQUssS0FBSztBQUFBLFFBQ3BCLFdBQVc7QUFBQSxRQUNYLGdCQUFnQixLQUFLLEtBQUs7QUFBQSxRQUMxQixpQkFBaUIsS0FBSyxLQUFLO0FBQUEsTUFDN0IsSUFDQTtBQUFBLElBQ047QUFBQSxFQUNGO0FBQUEsRUFFUSxVQUFnQjtBQUN0QixTQUFLLEtBQUssT0FBTyxLQUFLLGVBQWUsQ0FBQztBQUFBLEVBQ3hDO0FBQUEsRUFFUSxrQkFBd0I7QUFDOUIsUUFBSSxDQUFDLE9BQU8sS0FBTTtBQUNsQixVQUFNLE9BQU8sS0FBSyxpQkFBaUIsS0FBSyxVQUFVLFdBQVcsS0FBSyxTQUFTLElBQUk7QUFDL0UsVUFBTSxPQUFPLEtBQUssYUFBYTtBQUMvQixXQUFPLEtBQUssTUFBTSxTQUFTLEtBQUs7QUFDaEMsV0FBTyxLQUFLLE1BQU0sUUFBUSxLQUFLO0FBQy9CLFdBQU8sS0FBSyxNQUFNLFFBQVEsS0FBSztBQUMvQixXQUFPLEtBQUssTUFBTSxhQUFhLEtBQUssTUFBTTtBQUMxQyxXQUFPLEtBQUssTUFBTSxZQUFZLEtBQUssTUFBTTtBQUN6QyxXQUFPLEtBQUssTUFBTSxTQUFTLEtBQUssTUFBTSxLQUFLLE1BQU07QUFDakQsV0FBTyxLQUFLLE1BQU0sUUFBUSxLQUFLLEtBQUs7QUFDcEMsV0FBTyxLQUFLLE1BQU0sT0FBTyxLQUFLO0FBQzlCLFdBQU8sS0FBSyxNQUFNLGFBQWEsS0FBSyxLQUFLO0FBQ3pDLFdBQU8sS0FBSyxNQUFNLGNBQWMsS0FBSztBQUNyQyxXQUFPLEtBQUssTUFBTSxpQkFBaUIsS0FBSztBQUN4QyxXQUFPLEtBQUssTUFBTSxnQkFBZ0IsS0FBSyxJQUFJLEdBQUcsT0FBTyxJQUFJO0FBQ3pELFdBQU8sS0FBSyxNQUFNLFlBQVk7QUFDOUIsV0FBTyxLQUFLLE1BQU0sU0FBUztBQUFBLE1BQ3pCLEdBQUcsS0FBSyxNQUFNLEtBQUssVUFBVSxJQUFJLEdBQUcsSUFBSTtBQUFBLE1BQ3hDLEdBQUcsS0FBSyxNQUFNLEtBQUssVUFBVSxJQUFJLEdBQUcsSUFBSTtBQUFBLE1BQ3hDLEdBQUcsS0FBSyxNQUFNLEtBQUssVUFBVSxJQUFJLEdBQUcsSUFBSTtBQUFBLElBQzFDO0FBQ0EsV0FBTyxLQUFLLE1BQU0sU0FBUztBQUFBLE1BQ3pCLEdBQUcsS0FBSyxNQUFNLEtBQUssVUFBVSxJQUFJLEdBQUcsSUFBSTtBQUFBLE1BQ3hDLEdBQUcsS0FBSyxNQUFNLEtBQUssVUFBVSxJQUFJLEdBQUcsSUFBSTtBQUFBLE1BQ3hDLEdBQUcsS0FBSyxNQUFNLEtBQUssVUFBVSxJQUFJLEdBQUcsSUFBSTtBQUFBLElBQzFDO0FBQ0EsV0FBTyxLQUFLLE1BQU0sT0FBTyxLQUFLLE9BQzFCO0FBQUEsTUFDRSxNQUFNLEtBQUssS0FBSyxJQUFJO0FBQUEsTUFDcEIsSUFBSSxLQUFLLEtBQUs7QUFBQSxNQUNkLE9BQU8sS0FBSyxLQUFLO0FBQUEsTUFDakIsT0FBTyxLQUFLLEtBQUs7QUFBQSxNQUNqQixRQUFRLEtBQUssS0FBSztBQUFBLE1BQ2xCLE9BQU8sS0FBSyxLQUFLO0FBQUEsTUFDakIsVUFBVSxLQUFLLEtBQUs7QUFBQSxNQUNwQixXQUFXLEtBQUssaUJBQWlCO0FBQUEsTUFDakMsZ0JBQWdCLEtBQUssS0FBSztBQUFBLE1BQzFCLGlCQUFpQixLQUFLLE1BQU0sS0FBSyxLQUFLLGtCQUFrQixFQUFFLElBQUk7QUFBQSxNQUM5RCxjQUFjLEtBQUssUUFBUSxPQUFPLENBQUMsTUFBTSxFQUFFLFNBQVMsRUFBRSxZQUFZLEVBQUU7QUFBQSxJQUN0RSxJQUNBO0FBQUEsRUFDTjtBQUFBLEVBRVEsdUJBQTZCO0FBQ25DLFdBQU8sT0FBTztBQUFBLE1BQ1osT0FBTztBQUFBLFFBQ0wsUUFBUSxLQUFLO0FBQUEsUUFDYixPQUFPLEtBQUs7QUFBQSxRQUNaLE9BQU8sS0FBSztBQUFBLFFBQ1osWUFBWSxLQUFLLE1BQU07QUFBQSxRQUN2QixXQUFXLEtBQUssTUFBTTtBQUFBLFFBQ3RCLFFBQVEsS0FBSztBQUFBLFFBQ2IsT0FBTyxLQUFLLEtBQUs7QUFBQSxRQUNqQixNQUFNLEtBQUs7QUFBQSxRQUNYLFlBQVksS0FBSyxLQUFLO0FBQUEsUUFDdEIsYUFBYSxLQUFLO0FBQUEsUUFDbEIsZ0JBQWdCLEtBQUs7QUFBQSxRQUNyQixlQUFlO0FBQUEsUUFDZixXQUFXLEtBQUssYUFBYTtBQUFBLFFBQzdCLFFBQVEsRUFBRSxHQUFHLEtBQUssVUFBVSxHQUFHLEdBQUcsS0FBSyxVQUFVLEdBQUcsR0FBRyxLQUFLLFVBQVUsRUFBRTtBQUFBLFFBQ3hFLFFBQVEsRUFBRSxHQUFHLEtBQUssVUFBVSxHQUFHLEdBQUcsS0FBSyxVQUFVLEdBQUcsR0FBRyxLQUFLLFVBQVUsRUFBRTtBQUFBLFFBQ3hFLE1BQU07QUFBQSxNQUNSO0FBQUEsTUFDQSxLQUFLLENBQUMsWUFBb0I7QUFDeEIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxXQUFXLElBQUksR0FBRyxDQUFDO0FBQ3hELGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixlQUFLLEtBQUssSUFBSSxFQUFFO0FBQUEsUUFDbEI7QUFDQSxhQUFLLFNBQVMsT0FBTztBQUFBLE1BQ3ZCO0FBQUEsTUFDQSxPQUFPLE1BQU0sS0FBSyxNQUFNO0FBQUEsTUFDeEIsUUFBUSxNQUFNLEtBQUssT0FBTztBQUFBLE1BQzFCLFlBQVksQ0FBQyxVQUFrQixLQUFLLFdBQVcsS0FBSztBQUFBLE1BQ3BELGtCQUFrQixNQUFNO0FBQ3RCLGFBQUssVUFBVSxJQUFJLEtBQUssTUFBTSxPQUFPLEdBQUcsS0FBSyxNQUFNLE9BQU8sSUFBSSxLQUFLLEtBQUssTUFBTSxPQUFPLElBQUksR0FBRztBQUM1RixhQUFLLGdCQUFnQjtBQUFBLE1BQ3ZCO0FBQUEsTUFDQSxnQkFBZ0IsTUFBTTtBQUNwQixZQUFJLENBQUMsS0FBSyxLQUFNO0FBQ2hCLGFBQUssVUFBVSxJQUFJLEtBQUssS0FBSyxRQUFRLEdBQUcsS0FBSyxLQUFLLEtBQUssUUFBUSxJQUFJLElBQUk7QUFDdkUsYUFBSyxVQUFVLElBQUksR0FBRyxHQUFHLENBQUM7QUFDMUIsYUFBSyxTQUFTO0FBQ2QsYUFBSyxXQUFXO0FBQ2hCLGFBQUssU0FBUyxLQUFLLEtBQUssU0FBUyxFQUFFLElBQUksSUFBVSxlQUFRLEdBQUcsS0FBSyxFQUFFLENBQUM7QUFDcEUsYUFBSyxnQkFBZ0I7QUFBQSxNQUN2QjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQUEsRUFFTyxVQUFnQjtBQUNyQix5QkFBcUIsS0FBSyxLQUFLO0FBQy9CLFdBQU8sb0JBQW9CLFVBQVUsS0FBSyxhQUFhO0FBQUEsRUFDekQ7QUFDRjs7O0FJeDdFTyxJQUFNLGVBQU4sTUFBbUI7QUFBQSxFQUNoQjtBQUFBLEVBQ0E7QUFBQSxFQUNBLGFBQTRCO0FBQUEsRUFDNUIsbUJBQXNDO0FBQUEsRUFDdEMsaUJBQW9DO0FBQUE7QUFBQSxFQUdwQyxNQUFNLFNBQVMsZUFBZSxLQUFLO0FBQUEsRUFDbkMsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLEVBQ3RELGdCQUFnQixTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsRUFDeEQsa0JBQWtCLFNBQVMsZUFBZSxrQkFBa0I7QUFBQSxFQUM1RCxlQUFlLFNBQVMsZUFBZSxlQUFlO0FBQUEsRUFDdEQsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLEVBQ2xELGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxFQUVwRCxTQUFTLFNBQVMsZUFBZSxTQUFTO0FBQUEsRUFDMUMsU0FBUyxTQUFTLGVBQWUsU0FBUztBQUFBLEVBQzFDLGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxFQUNsRCxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsRUFDbEQsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLEVBQzlDLFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxFQUM1QyxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsRUFDOUMsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLEVBQ2xELGdCQUFnQixTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsRUFDeEQsY0FBYyxTQUFTLGVBQWUsZUFBZTtBQUFBLEVBQ3JELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxFQUM5QyxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsRUFDOUMsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLEVBRWhELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxFQUM5QyxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsRUFDOUMsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLEVBQzlDLFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxFQUM5QyxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsRUFDOUMsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLEVBRTVDLFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxFQUM5QyxTQUFTLFNBQVMsZUFBZSxTQUFTO0FBQUEsRUFDMUMsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLEVBRXBELFlBQVksTUFBd0IsT0FBb0I7QUFDdEQsU0FBSyxPQUFPO0FBQ1osU0FBSyxRQUFRO0FBRWIsU0FBSyxvQkFBb0I7QUFDekIsU0FBSyxZQUFZO0FBQ2pCLFNBQUssZUFBZTtBQUNwQixTQUFLLGdCQUFnQjtBQUNyQixTQUFLLFVBQVUsS0FBSyxLQUFLLGVBQWUsQ0FBQztBQUFBLEVBQzNDO0FBQUEsRUFFUSxzQkFBNEI7QUFDbEMsVUFBTSxJQUFJLEtBQUssS0FBSyxLQUFLO0FBQ3pCLFNBQUssU0FBUyxRQUFRLE9BQU8sS0FBSyxNQUFNLEVBQUUsY0FBYyxHQUFHLENBQUM7QUFDNUQsU0FBSyxPQUFPLFFBQVEsT0FBTyxLQUFLLE1BQU0sRUFBRSxZQUFZLEdBQUcsQ0FBQztBQUN4RCxTQUFLLFFBQVEsUUFBUSxPQUFPLEtBQUssTUFBTSxFQUFFLG9CQUFvQixHQUFHLENBQUM7QUFDakUsU0FBSyxRQUFRLGNBQWMsRUFBRSxRQUFRLFVBQVU7QUFBQSxFQUNqRDtBQUFBLEVBRVEsY0FBb0I7QUFFMUIsYUFBUyxlQUFlLFVBQVUsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ25FLFdBQUssTUFBTSxPQUFPO0FBQ2xCLFdBQUssY0FBYztBQUNuQixXQUFLLEtBQUssV0FBVyxDQUFDO0FBQUEsSUFDeEIsQ0FBQztBQUVELGFBQVMsZUFBZSxZQUFZLEVBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUNyRSxXQUFLLGlCQUFpQjtBQUN0QixXQUFLLGdCQUFnQjtBQUNyQixXQUFLLGFBQWEsVUFBVSxJQUFJLFFBQVE7QUFDeEMsV0FBSyxjQUFjLFVBQVUsT0FBTyxRQUFRO0FBQUEsSUFDOUMsQ0FBQztBQUVELGFBQVMsZUFBZSxjQUFjLEVBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUN2RSxXQUFLLG1CQUFtQjtBQUN4QixXQUFLLG9CQUFvQjtBQUN6QixXQUFLLGFBQWEsVUFBVSxJQUFJLFFBQVE7QUFDeEMsV0FBSyxnQkFBZ0IsVUFBVSxPQUFPLFFBQVE7QUFBQSxJQUNoRCxDQUFDO0FBR0QsYUFBUyxlQUFlLGlCQUFpQixFQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDMUUsV0FBSyxjQUFjLFVBQVUsSUFBSSxRQUFRO0FBQ3pDLFVBQUksS0FBSyxtQkFBbUIsU0FBUztBQUNuQyxhQUFLLGFBQWEsVUFBVSxPQUFPLFFBQVE7QUFBQSxNQUM3QyxPQUFPO0FBQ0wsYUFBSyxhQUFhLFVBQVUsT0FBTyxRQUFRO0FBQUEsTUFDN0M7QUFBQSxJQUNGLENBQUM7QUFHRCxVQUFNLGdCQUFnQixNQUFNO0FBQzFCLFlBQU0sSUFBSSxLQUFLLEtBQUssS0FBSztBQUN6QixRQUFFLGNBQWMsT0FBTyxLQUFLLFNBQVMsS0FBSyxJQUFJO0FBQzlDLFFBQUUsWUFBWSxPQUFPLEtBQUssT0FBTyxLQUFLLElBQUk7QUFDMUMsUUFBRSxvQkFBb0IsT0FBTyxLQUFLLFFBQVEsS0FBSyxJQUFJO0FBQ25ELFdBQUssTUFBTSxZQUFZLEVBQUUsYUFBYSxFQUFFLFdBQVcsRUFBRSxLQUFLO0FBQzFELGtCQUFZLEtBQUssS0FBSyxJQUFJO0FBQUEsSUFDNUI7QUFDQSxTQUFLLFNBQVMsaUJBQWlCLFNBQVMsYUFBYTtBQUNyRCxTQUFLLE9BQU8saUJBQWlCLFNBQVMsYUFBYTtBQUNuRCxTQUFLLFFBQVEsaUJBQWlCLFNBQVMsYUFBYTtBQUVwRCxhQUFTLGVBQWUsZ0JBQWdCLEVBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUN6RSxhQUFPLE9BQU8sS0FBSyxLQUFLLE1BQU0sZ0JBQWdCLFlBQVksQ0FBQztBQUMzRCxrQkFBWSxLQUFLLEtBQUssSUFBSTtBQUMxQixXQUFLLG9CQUFvQjtBQUN6QixXQUFLLGdCQUFnQjtBQUNyQixXQUFLLFVBQVUsb0NBQW9DO0FBQUEsSUFDckQsQ0FBQztBQUVELGFBQVMsZUFBZSxvQkFBb0IsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQzdFLFdBQUssZ0JBQWdCLFVBQVUsSUFBSSxRQUFRO0FBQzNDLFVBQUksS0FBSyxxQkFBcUIsU0FBUztBQUNyQyxhQUFLLGFBQWEsVUFBVSxPQUFPLFFBQVE7QUFBQSxNQUM3QyxPQUFPO0FBQ0wsYUFBSyxhQUFhLFVBQVUsT0FBTyxRQUFRO0FBQUEsTUFDN0M7QUFBQSxJQUNGLENBQUM7QUFHRCxhQUFTLGVBQWUsV0FBVyxFQUFHLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxLQUFLLE1BQU0sQ0FBQztBQUN2RixTQUFLLFFBQVEsaUJBQWlCLFNBQVMsTUFBTTtBQUMzQyxXQUFLLE1BQU0sT0FBTztBQUNsQixZQUFNLElBQUksS0FBSyxLQUFLLEtBQUs7QUFDekIsUUFBRSxRQUFRLENBQUMsRUFBRTtBQUNiLFdBQUssTUFBTSxZQUFZLEVBQUUsYUFBYSxFQUFFLFdBQVcsRUFBRSxLQUFLO0FBQzFELFdBQUssUUFBUSxjQUFjLEVBQUUsUUFBUSxVQUFVO0FBQy9DLGtCQUFZLEtBQUssS0FBSyxJQUFJO0FBQUEsSUFDNUIsQ0FBQztBQUVELFNBQUssU0FBUyxpQkFBaUIsU0FBUyxNQUFNLEtBQUssS0FBSyxvQkFBb0IsQ0FBQztBQUM3RSxTQUFLLFNBQVMsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLEtBQUssb0JBQW9CLENBQUM7QUFDN0UsU0FBSyxTQUFTLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxLQUFLLG9CQUFvQixDQUFDO0FBQzdFLFNBQUssU0FBUyxpQkFBaUIsU0FBUyxNQUFNLEtBQUssS0FBSyxvQkFBb0IsQ0FBQztBQUc3RSxVQUFNLGNBQWMsS0FBSyxTQUFTLGNBQWMsY0FBYztBQUM5RCxRQUFJLFlBQWEsYUFBWSxjQUFjO0FBRzNDLGFBQVMsZUFBZSxZQUFZLEVBQUcsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLEtBQUssT0FBTyxDQUFDO0FBQ3pGLGFBQVMsZUFBZSxtQkFBbUIsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQzVFLFdBQUssY0FBYztBQUNuQixXQUFLLEtBQUssb0JBQW9CO0FBQUEsSUFDaEMsQ0FBQztBQUNELGFBQVMsZUFBZSxrQkFBa0IsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQzNFLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssZ0JBQWdCO0FBQ3JCLFdBQUssYUFBYSxVQUFVLElBQUksUUFBUTtBQUN4QyxXQUFLLGNBQWMsVUFBVSxPQUFPLFFBQVE7QUFBQSxJQUM5QyxDQUFDO0FBQ0QsYUFBUyxlQUFlLG9CQUFvQixFQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDN0UsV0FBSyxtQkFBbUI7QUFDeEIsV0FBSyxvQkFBb0I7QUFDekIsV0FBSyxhQUFhLFVBQVUsSUFBSSxRQUFRO0FBQ3hDLFdBQUssZ0JBQWdCLFVBQVUsT0FBTyxRQUFRO0FBQUEsSUFDaEQsQ0FBQztBQUNELGFBQVMsZUFBZSxlQUFlLEVBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUN4RSxXQUFLLGNBQWM7QUFDbkIsV0FBSyxLQUFLLGNBQWM7QUFBQSxJQUMxQixDQUFDO0FBR0QsYUFBUyxlQUFlLGlCQUFpQixFQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDMUUsV0FBSyxjQUFjO0FBQ25CLFVBQUksS0FBSyxLQUFLLFdBQVcsV0FBVztBQUNsQyxhQUFLLEtBQUssV0FBVyxDQUFDO0FBQUEsTUFDeEIsT0FBTztBQUNMLGFBQUssS0FBSyxvQkFBb0I7QUFBQSxNQUNoQztBQUFBLElBQ0YsQ0FBQztBQUNELGFBQVMsZUFBZSxjQUFjLEVBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUN2RSxXQUFLLGNBQWM7QUFDbkIsV0FBSyxLQUFLLGNBQWM7QUFBQSxJQUMxQixDQUFDO0FBQUEsRUFDSDtBQUFBLEVBRVEsaUJBQXVCO0FBQzdCLFNBQUssS0FBSyxHQUFHLE9BQU8sQ0FBQyxTQUFzQixLQUFLLFVBQVUsSUFBSSxDQUFDO0FBQy9ELFNBQUssS0FBSyxHQUFHLFNBQVMsQ0FBQyxRQUFnQixLQUFLLFVBQVUsR0FBRyxDQUFDO0FBQzFELFNBQUssS0FBSyxHQUFHLFlBQVksQ0FBQyxTQUFpRjtBQUN6RyxZQUFNLFFBQVEsU0FBUyxlQUFlLFdBQVc7QUFDakQsWUFBTSxPQUFPLFNBQVMsZUFBZSxVQUFVO0FBQy9DLFlBQU0sUUFBUSxTQUFTLGVBQWUsV0FBVztBQUNqRCxZQUFNLFVBQVUsU0FBUyxlQUFlLGlCQUFpQjtBQUV6RCxVQUFJLEtBQUssU0FBUztBQUNoQixjQUFNLGNBQWM7QUFDcEIsYUFBSyxjQUFjO0FBQ25CLGdCQUFRLGNBQWM7QUFBQSxNQUN4QixPQUFPO0FBQ0wsY0FBTSxjQUFjO0FBQ3BCLGFBQUssY0FBYztBQUNuQixnQkFBUSxjQUFjO0FBQUEsTUFDeEI7QUFDQSxZQUFNLFlBQVksa0NBQWtDLEtBQUssS0FBSyx5Q0FBeUMsS0FBSyxLQUFLLHlDQUF5QyxLQUFLLFVBQVU7QUFDekssV0FBSyxXQUFXLFVBQVUsT0FBTyxRQUFRO0FBQUEsSUFDM0MsQ0FBQztBQUFBLEVBQ0g7QUFBQSxFQUVRLGtCQUF3QjtBQUM5QixVQUFNLE9BQU8sU0FBUyxlQUFlLFlBQVk7QUFDakQsU0FBSyxZQUFZO0FBQ2pCLGVBQVcsT0FBTyxRQUFRO0FBQ3hCLFlBQU0sTUFBTSxTQUFTLGNBQWMsUUFBUTtBQUMzQyxVQUFJLE9BQU87QUFDWCxVQUFJLFlBQVk7QUFFaEIsWUFBTSxXQUFXLElBQUksU0FBUyxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssS0FBSyxhQUFhO0FBQ3RFLFlBQU0sVUFBVSxLQUFLLEtBQUssS0FBSyxnQkFBZ0IsU0FBUyxJQUFJLEtBQUs7QUFDakUsVUFBSSxZQUFZO0FBQUEsdUNBQ2lCLElBQUksUUFBUSxHQUFHLFVBQVUsa0JBQWUsRUFBRTtBQUFBLHdDQUN6QyxJQUFJLElBQUk7QUFBQSx3Q0FDUixJQUFJLFdBQVc7QUFBQTtBQUVqRCxVQUFJLENBQUMsVUFBVTtBQUNiLFlBQUksYUFBYTtBQUFBLE1BQ25CO0FBQ0EsVUFBSSxpQkFBaUIsU0FBUyxNQUFNO0FBQ2xDLGFBQUssY0FBYztBQUNuQixhQUFLLEtBQUssV0FBVyxJQUFJLEtBQUs7QUFBQSxNQUNoQyxDQUFDO0FBQ0QsV0FBSyxZQUFZLEdBQUc7QUFBQSxJQUN0QjtBQUFBLEVBQ0Y7QUFBQSxFQUVRLGdCQUFzQjtBQUM1QixTQUFLLGFBQWEsVUFBVSxJQUFJLFFBQVE7QUFDeEMsU0FBSyxjQUFjLFVBQVUsSUFBSSxRQUFRO0FBQ3pDLFNBQUssZ0JBQWdCLFVBQVUsSUFBSSxRQUFRO0FBQzNDLFNBQUssYUFBYSxVQUFVLElBQUksUUFBUTtBQUN4QyxTQUFLLFdBQVcsVUFBVSxJQUFJLFFBQVE7QUFBQSxFQUN4QztBQUFBLEVBRVEsVUFBVSxNQUF5QjtBQUV6QyxRQUFJLEtBQUssV0FBVyxTQUFTO0FBQzNCLFdBQUssSUFBSSxVQUFVLElBQUksUUFBUTtBQUMvQixVQUFJLEtBQUssY0FBYyxVQUFVLFNBQVMsUUFBUSxLQUFLLEtBQUssZ0JBQWdCLFVBQVUsU0FBUyxRQUFRLEdBQUc7QUFDeEcsYUFBSyxhQUFhLFVBQVUsT0FBTyxRQUFRO0FBQUEsTUFDN0M7QUFDQSxXQUFLLGFBQWEsVUFBVSxJQUFJLFFBQVE7QUFDeEMsV0FBSyxXQUFXLFVBQVUsSUFBSSxRQUFRO0FBQ3RDO0FBQUEsSUFDRjtBQUVBLFNBQUssYUFBYSxVQUFVLElBQUksUUFBUTtBQUN4QyxTQUFLLElBQUksVUFBVSxPQUFPLFFBQVE7QUFFbEMsUUFBSSxLQUFLLFdBQVcsVUFBVTtBQUM1QixVQUFJLEtBQUssY0FBYyxVQUFVLFNBQVMsUUFBUSxLQUFLLEtBQUssZ0JBQWdCLFVBQVUsU0FBUyxRQUFRLEdBQUc7QUFDeEcsYUFBSyxhQUFhLFVBQVUsT0FBTyxRQUFRO0FBQUEsTUFDN0M7QUFBQSxJQUNGLE9BQU87QUFDTCxXQUFLLGFBQWEsVUFBVSxJQUFJLFFBQVE7QUFBQSxJQUMxQztBQUdBLFNBQUssT0FBTyxjQUFjLEdBQUcsS0FBSyxNQUFNLE1BQU0sS0FBSyxTQUFTO0FBQzVELFNBQUssT0FBTyxNQUFNLFFBQVEsR0FBRyxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksS0FBTSxLQUFLLFNBQVMsS0FBSyxZQUFhLEdBQUcsQ0FBQyxDQUFDO0FBRTdGLFNBQUssV0FBVyxjQUFjLEdBQUcsS0FBSyxlQUFlLFFBQVEsQ0FBQyxDQUFDLE1BQU0sS0FBSyxVQUFVLFFBQVEsQ0FBQyxDQUFDO0FBQzlGLFNBQUssV0FBVyxNQUFNLFFBQVEsR0FBRyxLQUFLLE1BQU0sS0FBSyxnQkFBZ0IsR0FBRyxDQUFDO0FBQ3JFLFNBQUssV0FBVyxNQUFNLGFBQ3BCLEtBQUssZ0JBQWdCLE9BQ2pCLDZDQUNBO0FBRU4sU0FBSyxTQUFTLGNBQWMsT0FBTyxLQUFLLEtBQUs7QUFDN0MsU0FBSyxRQUFRLGNBQWMsT0FBTyxLQUFLLElBQUk7QUFDM0MsU0FBSyxTQUFTLGNBQWMsT0FBTyxLQUFLLFVBQVU7QUFDbEQsU0FBSyxXQUFXLGNBQWMsS0FBSztBQUNuQyxTQUFLLGNBQWMsY0FBYyxLQUFLO0FBR3RDLFFBQUksS0FBSyxRQUFRLEtBQUssS0FBSyxRQUFRO0FBQ2pDLFdBQUssWUFBWSxVQUFVLE9BQU8sUUFBUTtBQUMxQyxZQUFNLFdBQVcsS0FBSyxLQUFLLFVBQVUsSUFBSSxPQUFPO0FBQ2hELFdBQUssU0FBUyxjQUFjLEdBQUcsS0FBSyxLQUFLLElBQUksZUFBWSxRQUFRO0FBQ2pFLFdBQUssU0FBUyxNQUFNLFFBQVEsR0FBRyxLQUFLLElBQUksR0FBSSxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssUUFBUyxHQUFHLENBQUM7QUFFbEYsWUFBTSxXQUFXLFNBQVMsZUFBZSxhQUFhO0FBQ3RELFVBQUksS0FBSyxLQUFLLGlCQUFpQixHQUFHO0FBQ2hDLFlBQUksS0FBSyxLQUFLLFVBQVU7QUFDdEIsZUFBSyxTQUFTLFVBQVUsT0FBTyxZQUFZO0FBQzNDLGNBQUksVUFBVTtBQUNaLHFCQUFTLFVBQVUsT0FBTyxVQUFVLFlBQVk7QUFDaEQscUJBQVMsY0FBYyx3QkFBcUIsS0FBSyxLQUFLLFNBQVMsSUFBSSxLQUFLLEtBQUssY0FBYztBQUFBLFVBQzdGO0FBQUEsUUFDRixPQUFPO0FBQ0wsZUFBSyxTQUFTLFVBQVUsSUFBSSxZQUFZO0FBQ3hDLGNBQUksVUFBVTtBQUNaLHFCQUFTLFVBQVUsT0FBTyxRQUFRO0FBQ2xDLHFCQUFTLFVBQVUsSUFBSSxZQUFZO0FBQ25DLHFCQUFTLGNBQWMscUJBQWtCLEtBQUssS0FBSyxnQkFBZ0IsUUFBUSxDQUFDLENBQUM7QUFBQSxVQUMvRTtBQUFBLFFBQ0Y7QUFBQSxNQUNGLE9BQU87QUFDTCxhQUFLLFNBQVMsVUFBVSxJQUFJLFlBQVk7QUFDeEMsWUFBSSxTQUFVLFVBQVMsVUFBVSxJQUFJLFFBQVE7QUFBQSxNQUMvQztBQUFBLElBQ0YsT0FBTztBQUNMLFdBQUssWUFBWSxVQUFVLElBQUksUUFBUTtBQUFBLElBQ3pDO0FBR0EsUUFBSSxLQUFLLGdCQUFnQixZQUFZLEtBQUssZ0JBQWdCO0FBQ3hELFdBQUssVUFBVSxjQUFjO0FBQzdCLFdBQUssVUFBVSxVQUFVLElBQUksYUFBYTtBQUMxQyxXQUFLLFNBQVMsVUFBVSxJQUFJLFFBQVE7QUFBQSxJQUN0QyxPQUFPO0FBQ0wsV0FBSyxVQUFVLGNBQWMsS0FBSyxpQkFBaUIsd0JBQXdCO0FBQzNFLFdBQUssVUFBVSxVQUFVLE9BQU8sYUFBYTtBQUM3QyxXQUFLLFNBQVMsVUFBVSxPQUFPLFFBQVE7QUFBQSxJQUN6QztBQUVBLFFBQUksS0FBSyxpQkFBaUIsTUFBTTtBQUM5QixXQUFLLFNBQVMsY0FBYyxLQUFLLGVBQWUsUUFBUSxDQUFDO0FBQ3pELFdBQUssU0FBUyxVQUFVLE9BQU8sUUFBUTtBQUFBLElBQ3pDLE9BQU87QUFDTCxXQUFLLFNBQVMsVUFBVSxJQUFJLFFBQVE7QUFBQSxJQUN0QztBQUVBLFFBQUksS0FBSyxnQkFBZ0I7QUFDdkIsV0FBSyxTQUFTLFVBQVUsT0FBTyxRQUFRO0FBQ3ZDLFdBQUssU0FBUyxVQUFVLE9BQU8sVUFBVSxLQUFLLGNBQWM7QUFBQSxJQUM5RCxPQUFPO0FBQ0wsV0FBSyxTQUFTLFVBQVUsSUFBSSxRQUFRO0FBQUEsSUFDdEM7QUFBQSxFQUNGO0FBQUEsRUFFUSxVQUFVLEtBQW1CO0FBQ25DLFNBQUssWUFBWSxjQUFjO0FBQy9CLFNBQUssWUFBWSxVQUFVLElBQUksU0FBUztBQUN4QyxRQUFJLEtBQUssZUFBZSxLQUFNLFFBQU8sYUFBYSxLQUFLLFVBQVU7QUFDakUsU0FBSyxhQUFhLE9BQU8sV0FBVyxNQUFNO0FBQ3hDLFdBQUssWUFBWSxVQUFVLE9BQU8sU0FBUztBQUFBLElBQzdDLEdBQUcsSUFBSTtBQUFBLEVBQ1Q7QUFDRjs7O0FDdFZBLGVBQWUsWUFBMkI7QUFDeEMsUUFBTSxTQUFTLFNBQVMsZUFBZSxhQUFhO0FBQ3BELE1BQUksQ0FBQyxPQUFRLE9BQU0sSUFBSSxNQUFNLHNCQUFzQjtBQUVuRCxRQUFNLENBQUMsTUFBTSxNQUFNLElBQUksTUFBTSxRQUFRLElBQUk7QUFBQSxJQUN2QyxTQUFTO0FBQUEsS0FDUixZQUFZO0FBQ1gsWUFBTSxPQUFPLElBQUksVUFBVTtBQUMzQixZQUFNLEtBQUssUUFBUSxDQUFDO0FBQ3BCLGFBQU87QUFBQSxJQUNULEdBQUc7QUFBQSxFQUNMLENBQUM7QUFFRCxRQUFNLFFBQVEsSUFBSSxZQUFZO0FBQzlCLFFBQU0sWUFBWSxLQUFLLFNBQVMsYUFBYSxLQUFLLFNBQVMsV0FBVyxLQUFLLFNBQVMsS0FBSztBQUV6RixRQUFNLE9BQU8sSUFBSSxpQkFBaUIsUUFBUSxRQUFRLE9BQU8sSUFBSTtBQUM3RCxNQUFJLGFBQWEsTUFBTSxLQUFLO0FBRTVCLG1CQUFpQixNQUFNLEtBQUssSUFBSTtBQUNoQyxPQUFLLFVBQVU7QUFDakI7QUFFQSxVQUFVLEVBQUUsTUFBTSxDQUFDLFFBQVE7QUFDekIsVUFBUSxNQUFNLG1DQUFtQyxHQUFHO0FBQ3RELENBQUM7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJUSFJFRSIsICJFdmVudEVtaXR0ZXIiLCAidGV4IiwgIm1hdCIsICJiYXNlIiwgIm9yYiIsICJwbCIsICJzY2wiXQp9Cg==
