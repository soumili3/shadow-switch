import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import EventEmitter from 'eventemitter3';
import { AssetBank } from './assets';
import { AudioEngine } from './audio';
import { LEVELS } from './levels';
import {
  BossDef,
  ControlTarget,
  HudSnapshot,
  LevelDef,
  PlatformDef,
  SaveData,
  ScreenState,
  SwitchDef,
  Vec3,
} from './types';
import { persistSave, setTouchGamepad } from './platform';

interface RuntimePlatform {
  def: PlatformDef;
  mesh: THREE.Object3D;
  openProgress: number;
  baseY: number;
  isOpen: boolean;
}

interface RuntimeSwitch {
  def: SwitchDef;
  mesh: THREE.Group;
  orbMesh: THREE.Mesh;
  light: THREE.PointLight;
  beamMesh: THREE.Mesh | null;
  active: boolean;
  timer: number;
}

interface RuntimeCollectible {
  id: string;
  kind: 'coin' | 'key' | 'treasure' | 'runestone';
  pos: THREE.Vector3;
  mesh: THREE.Object3D;
  collected: boolean;
}

interface RuntimeCheckpoint {
  id: string;
  pos: THREE.Vector3;
  mesh: THREE.Group;
  light: THREE.PointLight;
  activated: boolean;
}

interface RuntimeEnemy {
  id: string;
  kind: 'specter' | 'stalker' | 'minion';
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  patrol: THREE.Vector3[];
  patrolIdx: number;
  speed: number;
  hp: number;
  maxHp: number;
  mesh: THREE.Group;
  aggroShadow: boolean;
  hitFlash: number;
  attackCd: number;
  alive: boolean;
  isBossMinion?: boolean;
}

interface RuntimeBoss {
  def: BossDef;
  homePos: THREE.Vector3;
  pos: THREE.Vector3;
  hp: number;
  maxHp: number;
  mesh: THREE.Group;
  weaponPivot: THREE.Object3D | null;
  corePivot: THREE.Object3D | null;
  coreLight: THREE.PointLight;
  shieldGroup: THREE.Group | null;
  shieldShellMat: THREE.MeshStandardMaterial | null;
  shieldWireMat: THREE.MeshBasicMaterial | null;
  ringMesh: THREE.Mesh;
  state: 'idle' | 'chase' | 'telegraph' | 'slam' | 'recover' | 'vulnerable' | 'summon';
  stateTimer: number;
  phase: 1 | 2;
  shieldUp: boolean;
  sigilsRequired: number;
  vulnerableTimer: number;
  summonCooldown: number;
  shieldFlash: number;
  shieldToastCd: number;
  hitFlash: number;
  alive: boolean;
  active: boolean;
}

interface BurstParticle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
}

const BASE_TETHER = 12.0;
const TETHER_PER_RUNESTONE = 3.5;

export class ShadowSwitchGame extends EventEmitter {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private timer = new THREE.Timer();

  private assets: AssetBank;
  private audio: AudioEngine;
  public save: SaveData;

  private worldRoot = new THREE.Group();
  private skyMesh: THREE.Mesh | null = null;
  private dirLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private ambientMotes: THREE.Points | null = null;

  // Player & Shadow
  private playerMesh: THREE.Group | null = null;
  private shadowMesh: THREE.Group | null = null;
  private playerPos = new THREE.Vector3(0, 0, 10);
  private playerVel = new THREE.Vector3();
  private playerYaw = 0;
  private playerOnGround = true;
  private coyoteTimer = 0;
  private jumpBuffer = 0;

  private shadowPos = new THREE.Vector3(0, 0, 10);
  private shadowVel = new THREE.Vector3();
  private shadowYaw = 0;
  private shadowDetached = false;
  private shadowAnchored = false;
  private controlling: ControlTarget = 'player';
  private stretchedTimer = 0;
  private tetherLine: THREE.Mesh | null = null;
  private tetherMat: THREE.MeshStandardMaterial;

  // Strike VFX
  private strikeArcMesh: THREE.Mesh | null = null;
  private strikeArcTimer = 0;
  private strikeCooldown = 0;
  private dashTimer = 0;
  private dashDir = new THREE.Vector3();

  // Level state
  private level: LevelDef = LEVELS[0];
  private platforms: RuntimePlatform[] = [];
  private switches: RuntimeSwitch[] = [];
  private collectibles: RuntimeCollectible[] = [];
  private checkpoints: RuntimeCheckpoint[] = [];
  private enemies: RuntimeEnemy[] = [];
  private boss: RuntimeBoss | null = null;
  private portalGroup: THREE.Group | null = null;
  private portalLight: THREE.PointLight | null = null;
  private portalUnlocked = false;
  private particles: BurstParticle[] = [];

  // Gameplay stats
  public screen: ScreenState = 'title';
  private health = 100;
  private maxHealth = 100;
  private lives = 3;
  private keysInLevel = 0;
  private score = 0;
  private respawnPos = new THREE.Vector3();
  private invulnTimer = 0;
  private stepTimer = 0;
  private elapsed = 0;
  private tutorialHintShown = new Set<number>();

  // Camera orbit
  private camYaw = 0;
  private camPitch = 0.42;
  private camDist = 11.5;
  private camFocus = new THREE.Vector3();
  private camShake = 0;
  private isDragging = false;
  private dragMoved = false;
  private lastPointerX = 0;
  private lastPointerY = 0;

  // Input state
  private keysDown = new Set<string>();
  private rafId = 0;
  private hudEmitAccum = 0;
  private resizeHandler: () => void;

  // Shared geometries for particles
  private partGeo = new THREE.OctahedronGeometry(0.14, 0);

  constructor(canvas: HTMLCanvasElement, assets: AssetBank, audio: AudioEngine, save: SaveData) {
    super();
    this.canvas = canvas;
    this.assets = assets;
    this.audio = audio;
    this.save = save;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    this.scene = new THREE.Scene();
    this.scene.add(this.worldRoot);

    this.camera = new THREE.PerspectiveCamera(56, 16 / 9, 0.2, 260);

    this.hemiLight = new THREE.HemisphereLight(0x9de6df, 0x243b2c, 1.5);
    this.scene.add(this.hemiLight);

    this.dirLight = new THREE.DirectionalLight(0xffe9ba, 2.5);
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
    this.dirLight.shadow.bias = -0.0008;
    this.scene.add(this.dirLight);
    this.scene.add(this.dirLight.target);

    this.tetherMat = new THREE.MeshStandardMaterial({
      color: 0x5ce8ff,
      emissive: 0x5ce8ff,
      emissiveIntensity: 2.2,
      roughness: 0.2,
      transparent: true,
      opacity: 0.9,
    });

    // Post-processing composer (single consistent pipeline)
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.36, 0.45, 0.8);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    this.resizeHandler = () => this.handleResize();
    window.addEventListener('resize', this.resizeHandler);
    this.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
    });

    this.bindInput();
    this.handleResize();
    this.loadLevel(0, false);
    this.registerWindowHandle();
  }

  private handleResize(): void {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.bloomPass.resolution.set(w, h);
  }

  public startLoop(): void {
    const tick = (time: number) => {
      this.rafId = requestAnimationFrame(tick);
      this.timer.update(time);
      const dt = Math.min(0.05, Math.max(0.001, this.timer.getDelta()));
      this.step(dt);
      this.composer.render();
    };
    this.rafId = requestAnimationFrame(tick);
  }

  public getMaxTether(): number {
    return BASE_TETHER + this.save.runestones * TETHER_PER_RUNESTONE;
  }

  public startWorld(index: number): void {
    const clamped = Math.max(0, Math.min(LEVELS.length - 1, index));
    this.audio.unlock();
    this.loadLevel(clamped, true);
    this.screen = 'playing';
    this.syncTouchControls();
    this.emitHud();
    if (this.level.tutorialHints && this.level.tutorialHints.length > 0) {
      this.emit('toast', this.level.tutorialHints[0]);
    } else {
      this.emit('toast', `${this.level.subtitle}: ${this.level.name}`);
    }
  }

  public pause(): void {
    if (this.screen !== 'playing') return;
    this.screen = 'paused';
    this.keysDown.clear();
    this.syncTouchControls();
    this.emitHud();
  }

  public resume(): void {
    if (this.screen !== 'paused') return;
    this.screen = 'playing';
    this.syncTouchControls();
    this.emitHud();
  }

  public returnToTitle(): void {
    this.screen = 'title';
    this.keysDown.clear();
    this.syncTouchControls();
    this.emitHud();
  }

  public restartCurrentWorld(): void {
    this.startWorld(this.level.index);
  }

  private syncTouchControls(): void {
    const active = this.screen === 'playing';
    setTouchGamepad(active, (dx, dy) => {
      const sens = 0.0045 * this.save.settings.cameraSensitivity;
      this.camYaw -= dx * sens;
      this.camPitch = Math.max(0.18, Math.min(1.18, this.camPitch + dy * sens));
    });
  }

  private clearWorld(): void {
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

  private buildSkyDome(topHex: number, bottomHex: number): THREE.Mesh {
    const geo = new THREE.SphereGeometry(180, 24, 16);
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(topHex) },
        bottomColor: { value: new THREE.Color(bottomHex) },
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
      `,
    });
    return new THREE.Mesh(geo, mat);
  }

  private buildAmbientMotes(colorHex: number): THREE.Points {
    const count = 140;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 58;
      pos[i * 3 + 1] = 0.6 + Math.random() * 14;
      pos[i * 3 + 2] = -50 + Math.random() * 78;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(16, 16, 1, 16, 16, 15);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.45, 'rgba(255,255,255,0.65)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);
    }
    const spriteTex = new THREE.CanvasTexture(c);

    const mat = new THREE.PointsMaterial({
      color: colorHex,
      map: spriteTex,
      size: 0.42,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return new THREE.Points(geo, mat);
  }

  private loadLevel(index: number, resetHealth: boolean): void {
    this.clearWorld();
    this.level = LEVELS[index];
    this.tutorialHintShown.clear();
    this.keysInLevel = 0;
    this.portalUnlocked = false;
    this.shadowDetached = false;
    this.shadowAnchored = false;
    this.controlling = 'player';
    this.stretchedTimer = 0;
    this.strikeCooldown = 0;
    this.dashTimer = 0;
    if (resetHealth) {
      this.health = this.maxHealth;
      this.lives = 3;
    }

    // Lighting & Atmosphere
    this.scene.fog = new THREE.Fog(this.level.fogColor, this.level.fogNear, this.level.fogFar);
    this.hemiLight.color.setHex(this.level.hemiSky);
    this.hemiLight.groundColor.setHex(this.level.hemiGround);
    this.hemiLight.intensity = this.level.hemiIntensity;
    this.dirLight.color.setHex(this.level.dirColor);
    this.dirLight.intensity = this.level.dirIntensity;

    this.skyMesh = this.buildSkyDome(this.level.skyTop, this.level.skyBottom);
    this.worldRoot.add(this.skyMesh);

    const moteColor =
      this.level.theme === 'forest' || this.level.theme === 'tutorial'
        ? 0x7effc6
        : this.level.theme === 'castle'
        ? 0xffa65c
        : this.level.theme === 'underground'
        ? 0x5ce8ff
        : this.level.theme === 'shadow'
        ? 0xb57aff
        : 0xffe699;
    this.ambientMotes = this.buildAmbientMotes(moteColor);
    this.worldRoot.add(this.ambientMotes);

    // Platforms, Walls, Shadow Gates, Locked Doors
    for (const p of this.level.platforms) {
      const obj = this.createPlatformMesh(p);
      this.worldRoot.add(obj);
      this.platforms.push({
        def: p,
        mesh: obj,
        openProgress: 0,
        baseY: p.y,
        isOpen: false,
      });
    }

    // Switches
    for (const s of this.level.switches) {
      const { group, orb, light } = this.createSwitchMesh(s);
      this.worldRoot.add(group);
      this.switches.push({ def: s, mesh: group, orbMesh: orb, light, beamMesh: null, active: false, timer: 0 });
    }

    // Collectibles
    for (const c of this.level.collectibles) {
      const mesh = this.createCollectibleMesh(c.kind);
      mesh.position.set(c.x, c.y, c.z);
      this.worldRoot.add(mesh);
      this.collectibles.push({
        id: c.id,
        kind: c.kind,
        pos: new THREE.Vector3(c.x, c.y, c.z),
        mesh,
        collected: false,
      });
    }

    // Checkpoints
    for (const cp of this.level.checkpoints) {
      const mesh = this.assets.cloneModel('checkpoint', 1.0);
      mesh.position.set(cp.x, cp.y, cp.z);
      const light = new THREE.PointLight(0x4ef2a1, 1.5, 9);
      light.position.set(0, 2.0, 0);
      mesh.add(light);
      this.worldRoot.add(mesh);
      this.checkpoints.push({
        id: cp.id,
        pos: new THREE.Vector3(cp.x, cp.y, cp.z),
        mesh,
        light,
        activated: false,
      });
    }

    // Enemies
    for (const e of this.level.enemies) {
      const mesh = this.assets.cloneModel('specter', e.kind === 'stalker' ? 1.12 : 1.0);
      mesh.position.set(e.x, e.y, e.z);
      const glow = new THREE.PointLight(e.kind === 'stalker' ? 0xb55cff : 0xff5238, 2.2, 8);
      glow.position.set(0, 1.3, 0);
      mesh.add(glow);
      this.worldRoot.add(mesh);
      this.enemies.push({
        id: e.id,
        kind: e.kind,
        pos: new THREE.Vector3(e.x, e.y, e.z),
        vel: new THREE.Vector3(),
        patrol: e.patrol.map((pt) => new THREE.Vector3(pt.x, pt.y, pt.z)),
        patrolIdx: 0,
        speed: e.speed,
        hp: e.hp,
        maxHp: e.hp,
        mesh,
        aggroShadow: false,
        hitFlash: 0,
        attackCd: 0,
        alive: true,
      });
    }

    // Boss
    if (this.level.boss) {
      const b = this.level.boss;
      const modelKey = b.modelKey ?? 'boss_sovereign';
      const mesh = this.assets.cloneModel(modelKey, 1.25);
      mesh.position.set(b.x, b.y, b.z);
      const weaponPivot = mesh.getObjectByName('WeaponPivot') || null;
      const corePivot = mesh.getObjectByName('BossCorePivot') || mesh.getObjectByName('BossCore') || null;

      const bossLight = new THREE.PointLight(b.color, 4.2, 16);
      bossLight.position.set(0, 2.6, 0);
      mesh.add(bossLight);

      const coreLight = new THREE.PointLight(0xffbe42, b.hasShieldMechanic ? 1.2 : 3.2, 14);
      coreLight.position.set(0, 1.75, 0.55);
      mesh.add(coreLight);

      // Optional Dark Barrier Shield Dome for shield-puzzle bosses
      let shieldGroup: THREE.Group | null = null;
      let shieldShellMat: THREE.MeshStandardMaterial | null = null;
      let shieldWireMat: THREE.MeshBasicMaterial | null = null;
      if (b.hasShieldMechanic) {
        shieldGroup = new THREE.Group();
        shieldGroup.position.set(0, 1.75, 0);

        shieldShellMat = new THREE.MeshStandardMaterial({
          color: 0x2b125c,
          emissive: 0x6d28d9,
          emissiveIntensity: 0.9,
          roughness: 0.22,
          metalness: 0.2,
          transparent: true,
          opacity: 0.18,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.95, 1), shieldShellMat);
        shieldGroup.add(shell);

        shieldWireMat = new THREE.MeshBasicMaterial({
          color: 0xb784ff,
          wireframe: true,
          transparent: true,
          opacity: 0.55,
        });
        const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(2.02, 1), shieldWireMat);
        shieldGroup.add(wire);

        mesh.add(shieldGroup);
      }

      this.worldRoot.add(mesh);

      // Telegraphed shockwave / vulnerable target ring
      const ringGeo = new THREE.RingGeometry(0.4, 0.75, 32);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: b.color,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.set(b.x, b.y + 0.08, b.z);
      this.worldRoot.add(ringMesh);

      this.boss = {
        def: b,
        homePos: new THREE.Vector3(b.x, b.y, b.z),
        pos: new THREE.Vector3(b.x, b.y, b.z),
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
        state: 'idle',
        stateTimer: 1.5,
        phase: 1,
        shieldUp: Boolean(b.hasShieldMechanic),
        sigilsRequired: b.hasShieldMechanic ? (b.sigilsPerPhase?.[0] ?? 2) : 0,
        vulnerableTimer: 0,
        summonCooldown: 7.5,
        shieldFlash: 0,
        shieldToastCd: 0,
        hitFlash: 0,
        alive: true,
        active: false,
      };
    }

    // Props
    for (const pr of this.level.props) {
      const obj = this.createPropMesh(pr.kind, pr.scale ?? 1.0);
      obj.position.set(pr.x, pr.y, pr.z);
      if (pr.rotY) obj.rotation.y = pr.rotY;
      this.worldRoot.add(obj);
    }

    // Exit Portal
    this.createPortalMesh(this.level.portal);

    // Player & Shadow Models
    this.playerMesh = this.assets.cloneModel('wanderer', 1.0);
    this.playerPos.set(this.level.spawn.x, this.level.spawn.y, this.level.spawn.z);
    this.respawnPos.copy(this.playerPos);
    this.playerVel.set(0, 0, 0);
    this.playerYaw = 0;
    this.playerMesh.position.copy(this.playerPos);
    const pLight = new THREE.PointLight(0x6de6ff, 1.8, 7.5);
    pLight.position.set(0, 1.5, 0);
    this.playerMesh.add(pLight);
    this.worldRoot.add(this.playerMesh);

    this.shadowMesh = this.assets.cloneModel('shadow_form', 1.0);
    this.shadowPos.copy(this.playerPos);
    this.shadowVel.set(0, 0, 0);
    this.shadowYaw = 0;
    this.shadowMesh.visible = false;
    const sLight = new THREE.PointLight(0xa86bff, 2.8, 9.5);
    sLight.position.set(0, 1.4, 0);
    this.shadowMesh.add(sLight);
    this.worldRoot.add(this.shadowMesh);

    // Strike Crescent VFX
    const arcGeo = new THREE.RingGeometry(0.9, 2.2, 18, 1, -Math.PI * 0.4, Math.PI * 0.8);
    arcGeo.rotateX(-Math.PI / 2);
    const arcMat = new THREE.MeshBasicMaterial({
      color: 0xc285ff,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    });
    this.strikeArcMesh = new THREE.Mesh(arcGeo, arcMat);
    this.strikeArcMesh.visible = false;
    this.worldRoot.add(this.strikeArcMesh);

    // Camera reset facing -Z (clear sightline down the level)
    this.camYaw = 0;
    this.camPitch = 0.38;
    this.camFocus.copy(this.playerPos).add(new THREE.Vector3(0, 1.4, 0));
    this.updateCamera(1.0);
    this.emitHud();
  }

  private createPlatformMesh(p: PlatformDef): THREE.Object3D {
    if (p.kind === 'shadowGate') {
      // Ornate iron bar portcullis — Wanderer is blocked, Shadow slips right through!
      const group = new THREE.Group();
      group.position.set(p.x, p.y, p.z);
      const frameMat = new THREE.MeshStandardMaterial({
        color: 0x3b3554,
        roughness: 0.35,
        metalness: 0.8,
        emissive: 0x2a1850,
        emissiveIntensity: 0.45,
      });
      const glowMat = new THREE.MeshStandardMaterial({
        color: 0x9b66ff,
        emissive: 0x9b66ff,
        emissiveIntensity: 1.8,
        transparent: true,
        opacity: 0.22,
      });
      // Top & bottom rails
      const railGeo = new THREE.BoxGeometry(p.w, 0.24, p.d);
      const topRail = new THREE.Mesh(railGeo, frameMat);
      topRail.position.y = p.h * 0.5 - 0.12;
      const botRail = new THREE.Mesh(railGeo, frameMat);
      botRail.position.y = -p.h * 0.5 + 0.12;
      group.add(topRail, botRail);

      // Vertical bars
      const bars = Math.max(4, Math.floor(Math.max(p.w, p.d) / 0.85));
      const barGeo = new THREE.CylinderGeometry(0.06, 0.06, p.h, 8);
      for (let i = 0; i < bars; i++) {
        const t = bars === 1 ? 0 : i / (bars - 1) - 0.5;
        const bar = new THREE.Mesh(barGeo, frameMat);
        if (p.d >= p.w) bar.position.z = t * (p.d - 0.3);
        else bar.position.x = t * (p.w - 0.3);
        bar.castShadow = true;
        group.add(bar);
      }
      // Subtle translucent violet shimmer veil signaling "Shadow Passable"
      const veil = new THREE.Mesh(new THREE.BoxGeometry(p.w * 0.4, p.h - 0.3, p.d - 0.2), glowMat);
      group.add(veil);
      return group;
    }

    if (p.kind === 'lockedDoor') {
      const group = new THREE.Group();
      group.position.set(p.x, p.y, p.z);
      const tex = this.assets.getTexture('castle', Math.max(1, p.w / 3), Math.max(1, p.h / 3));
      const mat = new THREE.MeshStandardMaterial({
        map: tex || undefined,
        color: 0x564c6b,
        roughness: 0.5,
        metalness: 0.4,
      });
      const slab = new THREE.Mesh(new THREE.BoxGeometry(p.w, p.h, p.d), mat);
      slab.castShadow = true;
      slab.receiveShadow = true;
      group.add(slab);

      // Glowing seal emblem
      const seal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.55, 0),
        new THREE.MeshStandardMaterial({
          color: 0xffc864,
          emissive: 0xff9b38,
          emissiveIntensity: 2.2,
          roughness: 0.2,
        })
      );
      seal.position.z = p.d * 0.5 + 0.12;
      group.add(seal);
      return group;
    }

    const repX = Math.max(1, Math.round(p.w / 4));
    const repZ = Math.max(1, Math.round(p.d / 4));
    const texKey = p.kind === 'wall' ? 'castle' : this.level.groundTexture;
    const tex = this.assets.getTexture(texKey, repX, repZ);
    const mat = new THREE.MeshStandardMaterial({
      map: tex || undefined,
      color: p.color ?? (p.kind === 'bridge' ? 0xcfd6e8 : 0xffffff),
      roughness: p.kind === 'bridge' ? 0.45 : 0.78,
      metalness: p.kind === 'bridge' ? 0.25 : 0.08,
    });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(p.w, p.h, p.d), mat);
    mesh.position.set(p.x, p.y, p.z);
    mesh.receiveShadow = true;
    mesh.castShadow = p.kind === 'wall' || p.kind === 'pillar';
    return mesh;
  }

  private createSwitchMesh(s: SwitchDef): { group: THREE.Group; orb: THREE.Mesh; light: THREE.PointLight } {
    const group = new THREE.Group();
    group.position.set(s.x, s.y, s.z);

    if (s.kind === 'bossSigil') {
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(1.0, 1.24, 0.34, 8),
        new THREE.MeshStandardMaterial({ color: 0x262138, roughness: 0.45, metalness: 0.55 })
      );
      base.position.y = 0.17;
      base.receiveShadow = true;
      group.add(base);

      const runeRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.18, 0.055, 8, 24),
        new THREE.MeshStandardMaterial({
          color: 0xa86bff,
          emissive: 0x8b45ff,
          emissiveIntensity: 2.0,
          roughness: 0.25,
        })
      );
      runeRing.rotation.x = Math.PI / 2;
      runeRing.position.y = 0.10;
      group.add(runeRing);

      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.46, 0),
        new THREE.MeshStandardMaterial({
          color: 0xc28aff,
          emissive: 0x9b52ff,
          emissiveIntensity: 2.4,
          roughness: 0.18,
          metalness: 0.2,
        })
      );
      orb.position.y = 1.35;
      group.add(orb);

      const pl = new THREE.PointLight(0xa86bff, 2.8, 10);
      pl.position.y = 1.5;
      group.add(pl);

      return { group, orb, light: pl };
    }

    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.1, 0.22, 12),
      new THREE.MeshStandardMaterial({ color: 0x3b3f52, roughness: 0.5, metalness: 0.4 })
    );
    base.position.y = 0.11;
    base.receiveShadow = true;
    group.add(base);

    const isCrystal = s.kind === 'crystal';
    const orbGeo = isCrystal ? new THREE.OctahedronGeometry(0.45, 0) : new THREE.CylinderGeometry(0.68, 0.72, 0.14, 12);
    const orbMat = new THREE.MeshStandardMaterial({
      color: isCrystal ? 0x5ce8ff : 0xffb347,
      emissive: isCrystal ? 0x2fb8ff : 0xff8c2b,
      emissiveIntensity: 1.8,
      roughness: 0.2,
    });
    const orb = new THREE.Mesh(orbGeo, orbMat);
    orb.position.y = isCrystal ? 1.15 : 0.26;
    group.add(orb);

    const pl = new THREE.PointLight(isCrystal ? 0x5ce8ff : 0xffa64d, 1.8, 7);
    pl.position.y = 1.2;
    group.add(pl);

    return { group, orb, light: pl };
  }

  private createCollectibleMesh(kind: 'coin' | 'key' | 'treasure' | 'runestone'): THREE.Object3D {
    if (kind === 'runestone') {
      const m = this.assets.cloneModel('runestone', 1.0);
      const l = new THREE.PointLight(0x5ce8ff, 3.0, 9);
      l.position.y = 1.2;
      m.add(l);
      return m;
    }
    const g = new THREE.Group();
    if (kind === 'coin') {
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 0.09, 14),
        new THREE.MeshStandardMaterial({
          color: 0xffd54f,
          emissive: 0xffa000,
          emissiveIntensity: 0.75,
          roughness: 0.22,
          metalness: 0.85,
        })
      );
      disc.rotation.x = Math.PI / 2;
      g.add(disc);
    } else if (kind === 'key') {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xffe066,
        emissive: 0xffb700,
        emissiveIntensity: 1.4,
        roughness: 0.2,
        metalness: 0.9,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.06, 8, 16), mat);
      ring.position.y = 0.28;
      const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.56, 0.09), mat);
      shaft.position.y = -0.1;
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.09), mat);
      tooth.position.set(0.12, -0.28, 0);
      g.add(ring, shaft, tooth);
      const l = new THREE.PointLight(0xffd24d, 2.2, 7);
      g.add(l);
    } else {
      // Treasure chest
      const chest = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 0.58, 0.58),
        new THREE.MeshStandardMaterial({ color: 0x6e4222, roughness: 0.55, metalness: 0.25 })
      );
      const band = new THREE.Mesh(
        new THREE.BoxGeometry(0.90, 0.14, 0.62),
        new THREE.MeshStandardMaterial({
          color: 0xf0c24f,
          emissive: 0xb8821c,
          emissiveIntensity: 0.5,
          metalness: 0.85,
          roughness: 0.25,
        })
      );
      band.position.y = 0.06;
      g.add(chest, band);
    }
    return g;
  }

  private createPropMesh(kind: string, scale: number): THREE.Object3D {
    if (kind === 'tree') {
      return this.assets.cloneModel('tree_ancient', scale);
    }
    const g = new THREE.Group();
    if (kind === 'torch') {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.2, 2.2, 8),
        new THREE.MeshStandardMaterial({ color: 0x3b3844, roughness: 0.7, metalness: 0.3 })
      );
      post.position.y = 1.1;
      const flame = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.26, 0),
        new THREE.MeshStandardMaterial({
          color: 0xffa63b,
          emissive: 0xff6a1a,
          emissiveIntensity: 3.5,
        })
      );
      flame.position.y = 2.45;
      const l = new THREE.PointLight(0xff8e3c, 3.2, 13);
      l.position.y = 2.6;
      g.add(post, flame, l);
    } else if (kind === 'crystal') {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x61e8ff,
        emissive: 0x2bb8ff,
        emissiveIntensity: 2.2,
        roughness: 0.18,
      });
      const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.4, 6), mat);
      c1.position.y = 1.2;
      const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.5, 6), mat);
      c2.position.set(0.35, 0.7, 0.2);
      c2.rotation.z = -0.35;
      const l = new THREE.PointLight(0x5ce8ff, 2.4, 11);
      l.position.y = 1.6;
      g.add(c1, c2, l);
    } else {
      // Pillar
      const col = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.65, 5.2, 10),
        new THREE.MeshStandardMaterial({
          map: this.assets.getTexture('castle', 1, 2) || undefined,
          color: 0xbcb8cc,
          roughness: 0.65,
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

  private createPortalMesh(pos: Vec3): void {
    const g = new THREE.Group();
    g.position.set(pos.x, pos.y, pos.z);
    const archMat = new THREE.MeshStandardMaterial({ color: 0x45405c, roughness: 0.45, metalness: 0.5 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.26, 10, 28, Math.PI), archMat);
    ring.position.y = 2.0;
    const pL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 2.2, 0.55), archMat);
    pL.position.set(-2.1, 1.1, 0);
    const pR = new THREE.Mesh(new THREE.BoxGeometry(0.55, 2.2, 0.55), archMat);
    pR.position.set(2.1, 1.1, 0);

    const core = new THREE.Mesh(
      new THREE.CircleGeometry(1.85, 24),
      new THREE.MeshStandardMaterial({
        color: 0x4ef2a1,
        emissive: 0x2ad685,
        emissiveIntensity: 2.2,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
      })
    );
    core.name = 'PortalCore';
    core.position.y = 2.0;

    const light = new THREE.PointLight(0x4ef2a1, 3.8, 15);
    light.position.y = 2.2;
    g.add(ring, pL, pR, core, light);
    this.worldRoot.add(g);
    this.portalGroup = g;
    this.portalLight = light;
  }

  private spawnParticles(pos: THREE.Vector3, colorHex: number, count = 12, speed = 4.2): void {
    const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 1 });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(this.partGeo, mat.clone());
      m.position.copy(pos);
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.85) * speed;
      const vel = new THREE.Vector3(Math.cos(ang) * spd, 1.5 + Math.random() * speed * 0.7, Math.sin(ang) * spd);
      this.worldRoot.add(m);
      this.particles.push({ mesh: m, vel, life: 0.55 + Math.random() * 0.35, maxLife: 0.9 });
    }
  }

  // =========================================================================
  // ABILITIES
  // =========================================================================
  public triggerShadowSwitch(): void {
    if (this.screen !== 'playing') return;
    this.audio.unlock();
    if (!this.shadowDetached) {
      this.shadowDetached = true;
      this.shadowAnchored = false;
      this.controlling = 'shadow';
      // Spawn shadow slightly forward from wanderer
      const fwdX = -Math.sin(this.playerYaw);
      const fwdZ = -Math.cos(this.playerYaw);
      this.shadowPos.set(
        this.playerPos.x + fwdX * 1.4,
        this.playerPos.y,
        this.playerPos.z + fwdZ * 1.4
      );
      this.shadowYaw = this.playerYaw;
      if (this.shadowMesh) this.shadowMesh.visible = true;
      this.audio.play('shadow_switch', 0.9);
      this.spawnParticles(this.shadowPos.clone().add(new THREE.Vector3(0, 1, 0)), 0xa86bff, 16, 4.5);
    } else {
      this.controlling = this.controlling === 'player' ? 'shadow' : 'player';
      this.audio.play('shadow_switch', 0.7);
    }
    this.emitHud();
  }

  public triggerShadowRecall(): void {
    if (this.screen !== 'playing' || !this.shadowDetached) return;
    this.audio.unlock();
    this.spawnParticles(this.shadowPos.clone().add(new THREE.Vector3(0, 1, 0)), 0x5ce8ff, 14, 4.0);
    this.shadowDetached = false;
    this.shadowAnchored = false;
    this.controlling = 'player';
    this.stretchedTimer = 0;
    this.shadowPos.copy(this.playerPos);
    if (this.shadowMesh) this.shadowMesh.visible = false;
    if (this.tetherLine) this.tetherLine.visible = false;
    for (const e of this.enemies) e.aggroShadow = false;
    this.audio.play('recall', 0.85);
    this.emitHud();
  }

  public triggerShadowAnchor(): void {
    if (this.screen !== 'playing') return;
    if (!this.save.anchorUnlocked && this.level.index < 2) {
      this.emit('toast', 'Find a glowing Runestone to unlock Shadow Anchor!');
      return;
    }
    if (!this.shadowDetached) {
      this.triggerShadowSwitch();
    }
    this.shadowAnchored = !this.shadowAnchored;
    if (this.shadowAnchored) {
      this.controlling = 'player';
      this.emit('toast', 'Shadow Anchored! Control returned to Wanderer.');
    } else {
      this.emit('toast', 'Shadow Anchor released.');
    }
    this.audio.play('switch', 0.75);
    this.emitHud();
  }

  public triggerShadowStrike(): void {
    if (this.screen !== 'playing' || this.strikeCooldown > 0) return;
    this.audio.unlock();
    this.strikeCooldown = 0.62;
    this.dashTimer = 0.18;

    const pos = this.controlling === 'shadow' ? this.shadowPos : this.playerPos;
    const yaw = this.controlling === 'shadow' ? this.shadowYaw : this.playerYaw;
    this.dashDir.set(-Math.sin(yaw), 0, -Math.cos(yaw)).normalize();

    this.audio.play('dash', 0.9);
    if (this.strikeArcMesh) {
      this.strikeArcMesh.position.set(pos.x + this.dashDir.x * 1.1, pos.y + 1.0, pos.z + this.dashDir.z * 1.1);
      this.strikeArcMesh.rotation.y = yaw;
      this.strikeArcMesh.visible = true;
      this.strikeArcTimer = 0.22;
    }
    this.spawnParticles(pos.clone().add(new THREE.Vector3(this.dashDir.x * 1.3, 1.0, this.dashDir.z * 1.3)), 0xb77cff, 12, 5.2);

    const strikeCenter = pos.clone().addScaledVector(this.dashDir, 1.6);
    const dmg = this.controlling === 'shadow' ? 35 : 24;

    // Hit enemies & summoned shadow minions
    for (const e of this.enemies) {
      if (!e.alive) continue;
      if (e.pos.distanceTo(strikeCenter) < 3.4) {
        e.hp -= dmg;
        e.hitFlash = 0.22;
        this.audio.play('hit', 0.85);
        this.spawnParticles(e.pos.clone().add(new THREE.Vector3(0, 1.1, 0)), 0xff6b52, 12, 4.5);
        if (e.hp <= 0) {
          e.alive = false;
          e.mesh.visible = false;
          this.score += e.isBossMinion ? 100 : 150;
          if (e.isBossMinion) {
            // Reward defeating summoned shadow minions with a small vitality siphon
            this.health = Math.min(this.maxHealth, this.health + 10);
            this.spawnParticles(e.pos.clone().add(new THREE.Vector3(0, 1.1, 0)), 0x4ef2a1, 18, 5.5);
          } else {
            this.spawnParticles(e.pos.clone().add(new THREE.Vector3(0, 1.1, 0)), 0xffaa66, 22, 6.0);
          }
        }
      }
    }

    // Hit Boss
    if (this.boss && this.boss.alive) {
      if (this.boss.pos.distanceTo(strikeCenter) < 4.4) {
        if (this.boss.shieldUp) {
          // Deflected by Dark Barrier
          this.boss.shieldFlash = 0.30;
          this.audio.play('shield_block', 0.95);
          this.camShake = Math.max(this.camShake, 0.14);
          this.spawnParticles(this.boss.pos.clone().add(new THREE.Vector3(0, 1.8, 0)), 0xb47aff, 16, 5.8);
          if (this.boss.shieldToastCd <= 0) {
            this.boss.shieldToastCd = 2.8;
            const lit = this.getLitBossSigils();
            this.emit(
              'toast',
              `Dark barrier deflects your strike! Activate arena Shadow Sigils (${lit}/${this.boss.sigilsRequired}) with your Shadow (F)!`
            );
          }
        } else {
          // Vulnerable core exposed (or non-shield boss)
          const coreDmg = this.boss.def.hasShieldMechanic
            ? this.controlling === 'shadow'
              ? 42
              : 30
            : Math.round(dmg * (this.boss.state === 'recover' ? 1.45 : 1.0));
          this.boss.hp = Math.max(0, this.boss.hp - coreDmg);
          this.boss.hitFlash = 0.25;
          this.audio.play('hit', 1.0);
          this.camShake = Math.max(this.camShake, 0.28);
          this.spawnParticles(
            this.boss.pos.clone().add(new THREE.Vector3(0, 1.8, 0)),
            this.boss.def.hasShieldMechanic ? 0xffd24d : this.boss.def.color,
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
            this.score += 1000;
            this.audio.play('victory', 1.0);
            this.spawnParticles(this.boss.pos.clone().add(new THREE.Vector3(0, 2.0, 0)), 0xffe27a, 46, 8.5);
            this.emit('toast', `${this.boss.def.name} vanquished! The Realm Portal is now unlocked!`);
          } else if (
            this.boss.def.hasShieldMechanic &&
            this.boss.phase === 1 &&
            this.boss.hp <= this.boss.maxHp * 0.55
          ) {
            // Phase II transition!
            this.boss.phase = 2;
            this.boss.sigilsRequired = this.boss.def.sigilsPerPhase?.[1] ?? 3;
            this.reformBossShield(true);
          }
        }
      }
    }

    // Activate nearby crystal or bossSigil switches
    for (const sw of this.switches) {
      if (sw.active) continue;
      if (sw.def.kind === 'crystal' || sw.def.kind === 'bossSigil') {
        if (sw.def.kind === 'bossSigil') {
          if (!this.boss || !this.boss.alive || !this.boss.shieldUp) continue;
          if (sw.def.shadowOnly && this.controlling !== 'shadow') continue;
        }
        const swPos = new THREE.Vector3(sw.def.x, sw.def.y, sw.def.z);
        if (swPos.distanceTo(strikeCenter) < 3.6) {
          this.activateSwitch(sw);
        }
      }
    }
    this.emitHud();
  }

  private getLitBossSigils(): number {
    let count = 0;
    for (const sw of this.switches) {
      if (sw.def.kind === 'bossSigil' && sw.active) count++;
    }
    return count;
  }

  private resetBossSigils(): void {
    for (const sw of this.switches) {
      if (sw.def.kind !== 'bossSigil') continue;
      sw.active = false;
      const mat = sw.orbMesh.material as THREE.MeshStandardMaterial;
      mat.color.setHex(0xc28aff);
      mat.emissive.setHex(0x9b52ff);
      mat.emissiveIntensity = 2.4;
      sw.light.color.setHex(0xa86bff);
      sw.light.intensity = 2.8;
      if (sw.beamMesh) {
        this.worldRoot.remove(sw.beamMesh);
        sw.beamMesh.geometry.dispose();
        (sw.beamMesh.material as THREE.Material).dispose();
        sw.beamMesh = null;
      }
    }
  }

  private shatterBossShield(): void {
    const b = this.boss;
    if (!b || !b.alive) return;
    b.shieldUp = false;
    b.state = 'vulnerable';
    b.vulnerableTimer = b.phase === 2 ? 7.5 : 8.5;
    b.stateTimer = b.vulnerableTimer;
    if (b.shieldGroup) b.shieldGroup.visible = false;
    this.resetBossSigils();
    this.audio.play('shield_break', 1.0);
    this.camShake = Math.max(this.camShake, 0.42);
    this.spawnParticles(b.pos.clone().add(new THREE.Vector3(0, 1.9, 0)), 0xb47aff, 28, 7.8);
    this.spawnParticles(b.pos.clone().add(new THREE.Vector3(0, 1.9, 0)), 0xffd24d, 22, 6.2);
    this.emit('toast', `${b.def.name}'s barrier shattered! Strike its glowing core (J / Click)!`);
    this.emitHud();
  }

  private reformBossShield(enteringPhase2: boolean): void {
    const b = this.boss;
    if (!b || !b.alive) return;
    b.shieldUp = true;
    b.vulnerableTimer = 0;
    b.state = 'chase';
    b.stateTimer = enteringPhase2 ? 1.8 : 2.2;
    b.summonCooldown = enteringPhase2 ? 11.0 : 9.0;
    if (b.shieldGroup) b.shieldGroup.visible = true;
    this.resetBossSigils();
    this.audio.play('shield_block', 1.0);
    this.camShake = Math.max(this.camShake, 0.32);
    this.spawnParticles(b.pos.clone().add(new THREE.Vector3(0, 1.8, 0)), 0x9b52ff, 26, 7.0);

    if (enteringPhase2) {
      if (b.def.summonsMinions) {
        this.summonBossMinions(2);
      }
      this.emit(
        'toast',
        `Phase II! ${b.def.name} reinforces its barrier (${b.sigilsRequired} sigils) and summons Shadow Minions!`
      );
    } else {
      this.emit('toast', `${b.def.name} reforms its dark barrier! Re-attune the arena Shadow Sigils!`);
    }
    this.emitHud();
  }

  private summonBossMinions(count: number): void {
    const b = this.boss;
    if (!b || !b.alive) return;
    const maxMinions = b.phase === 2 ? 3 : 2;
    const currentAlive = this.enemies.filter((e) => e.alive && e.isBossMinion).length;
    const toSpawn = Math.min(count, Math.max(0, maxMinions - currentAlive));
    if (toSpawn <= 0) return;

    this.audio.play('minion_summon', 0.92);
    for (let i = 0; i < toSpawn; i++) {
      const ang = (Math.PI * 0.35 + i * Math.PI * 0.9) + Math.random() * 0.5;
      const rad = 5.2 + Math.random() * 2.2;
      const sx = THREE.MathUtils.clamp(b.homePos.x + Math.cos(ang) * rad, b.homePos.x - 10, b.homePos.x + 10);
      const sz = THREE.MathUtils.clamp(b.homePos.z + Math.sin(ang) * rad, b.homePos.z - 9, b.homePos.z + 9);
      const spawnPos = new THREE.Vector3(sx, 0, sz);

      const mesh = this.assets.cloneModel('specter', 0.86);
      mesh.position.copy(spawnPos);
      const glow = new THREE.PointLight(0xb84dff, 2.4, 8);
      glow.position.set(0, 1.2, 0);
      mesh.add(glow);
      this.worldRoot.add(mesh);

      const patrolA = new THREE.Vector3(
        THREE.MathUtils.clamp(sx - 3.5, b.homePos.x - 10, b.homePos.x + 10),
        0,
        THREE.MathUtils.clamp(sz + 3.0, b.homePos.z - 9, b.homePos.z + 9)
      );
      const patrolB = new THREE.Vector3(
        THREE.MathUtils.clamp(sx + 3.5, b.homePos.x - 10, b.homePos.x + 10),
        0,
        THREE.MathUtils.clamp(sz - 3.0, b.homePos.z - 9, b.homePos.z + 9)
      );

      this.enemies.push({
        id: `minion_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        kind: 'minion',
        pos: spawnPos,
        vel: new THREE.Vector3(),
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
        isBossMinion: true,
      });
      this.spawnParticles(spawnPos.clone().add(new THREE.Vector3(0, 1.0, 0)), 0xb47aff, 16, 4.8);
    }
  }

  private clearBossMinions(): void {
    for (const e of this.enemies) {
      if (e.isBossMinion && e.alive) {
        e.alive = false;
        e.mesh.visible = false;
        this.spawnParticles(e.pos.clone().add(new THREE.Vector3(0, 1.0, 0)), 0xffe27a, 16, 5.0);
      }
    }
  }

  private activateSwitch(sw: RuntimeSwitch): void {
    if (sw.active) return;
    sw.active = true;
    sw.timer = sw.def.duration ?? 0;
    const mat = sw.orbMesh.material as THREE.MeshStandardMaterial;
    mat.color.setHex(0x4ef2a1);
    mat.emissive.setHex(0x4ef2a1);
    mat.emissiveIntensity = 3.2;
    sw.light.color.setHex(0x4ef2a1);
    sw.light.intensity = 3.8;
    this.audio.play('switch', 0.9);
    this.score += 100;
    this.spawnParticles(new THREE.Vector3(sw.def.x, sw.def.y + 0.9, sw.def.z), 0x4ef2a1, 16, 4.5);

    if (sw.def.kind === 'bossSigil' && this.boss && this.boss.alive && this.boss.shieldUp) {
      if (!this.boss.active) {
        this.boss.active = true;
      }
      const lit = this.getLitBossSigils();
      if (lit >= this.boss.sigilsRequired) {
        this.shatterBossShield();
      } else {
        this.emit('toast', `${sw.def.label ?? 'Shadow Sigil'} attuned! (${lit}/${this.boss.sigilsRequired})`);
      }
      return;
    }

    this.emit('toast', `${sw.def.label ?? 'Switch'} activated!`);
  }

  // =========================================================================
  // SIMULATION STEP
  // =========================================================================
  public step(dt: number): void {
    this.elapsed += dt;
    this.updateAmbientVisuals(dt);

    if (this.screen === 'title') {
      // Gentle cinematic orbit around the Wanderer on the title screen
      this.camYaw = Math.sin(this.elapsed * 0.22) * 0.55;
      this.camPitch = 0.32;
      this.camFocus.copy(this.playerPos).add(new THREE.Vector3(0, 1.5, -2.5));
      this.updateCamera(dt);
      this.animateCharacters(dt, false, false);
      return;
    }

    if (this.screen !== 'playing') return;

    this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    this.strikeCooldown = Math.max(0, this.strikeCooldown - dt);
    this.dashTimer = Math.max(0, this.dashTimer - dt);
    this.camShake = Math.max(0, this.camShake - dt * 1.4);

    if (this.strikeArcTimer > 0) {
      this.strikeArcTimer -= dt;
      if (this.strikeArcMesh) {
        const s = 1 + (0.22 - this.strikeArcTimer) * 3.0;
        this.strikeArcMesh.scale.set(s, 1, s);
        if (this.strikeArcTimer <= 0) this.strikeArcMesh.visible = false;
      }
    }

    // Keyboard camera yaw Q / E
    const camSpeed = 1.9 * this.save.settings.cameraSensitivity;
    if (this.keysDown.has('KeyQ')) this.camYaw += camSpeed * dt;
    if (this.keysDown.has('KeyE')) this.camYaw -= camSpeed * dt;

    // Hardware gamepad polling
    this.pollHardwareGamepad(dt);

    // Move active character
    const { movedPlayer, movedShadow } = this.updateMovement(dt);

    // Tether physics & tension
    this.updateTether(dt);

    // Switches & Gates
    this.updateSwitchesAndGates(dt);

    // Collectibles & Checkpoints
    this.updateCollectiblesAndCheckpoints(dt);

    // Enemies & Boss
    this.updateEnemies(dt);
    this.updateBoss(dt);

    // Portal check
    this.updatePortal(dt);

    // Particles
    this.updateParticles(dt);

    // Animate models
    this.animateCharacters(dt, movedPlayer, movedShadow);

    // Camera follow
    const targetPos = this.controlling === 'shadow' && this.shadowDetached ? this.shadowPos : this.playerPos;
    this.camFocus.lerp(new THREE.Vector3(targetPos.x, targetPos.y + 1.45, targetPos.z), Math.min(1, dt * 8.5));
    this.updateCamera(dt);

    // Shadow-casting light follows player
    this.dirLight.position.set(targetPos.x + 16, targetPos.y + 28, targetPos.z + 14);
    this.dirLight.target.position.copy(targetPos);

    // Tutorial progressive hints
    if (this.level.index === 0 && this.level.tutorialHints) {
      if (!this.tutorialHintShown.has(1) && this.playerPos.z < -4) {
        this.tutorialHintShown.add(1);
        this.emit('toast', this.level.tutorialHints[1]);
      } else if (!this.tutorialHintShown.has(2) && this.playerPos.z < -8) {
        this.tutorialHintShown.add(2);
        this.emit('toast', this.level.tutorialHints[2]);
      }
    }

    // Periodic HUD refresh
    this.hudEmitAccum += dt;
    if (this.hudEmitAccum >= 0.06) {
      this.hudEmitAccum = 0;
      this.emitHud();
    }
    this.syncWindowState();
  }

  private updateMovement(dt: number): { movedPlayer: boolean; movedShadow: boolean } {
    let moveX = 0;
    let moveZ = 0;
    if (this.keysDown.has('KeyW') || this.keysDown.has('ArrowUp')) moveZ -= 1;
    if (this.keysDown.has('KeyS') || this.keysDown.has('ArrowDown')) moveZ += 1;
    if (this.keysDown.has('KeyA') || this.keysDown.has('ArrowLeft')) moveX -= 1;
    if (this.keysDown.has('KeyD') || this.keysDown.has('ArrowRight')) moveX += 1;

    const isRunning = this.keysDown.has('ShiftLeft') || this.keysDown.has('ShiftRight');
    const hasInput = moveX !== 0 || moveZ !== 0;

    // Transform input into camera-relative world XZ
    const wish = new THREE.Vector3();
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

    if (this.controlling === 'player' || !this.shadowDetached) {
      const speed = isRunning ? 9.8 : 6.8;
      if (this.dashTimer > 0) {
        this.playerVel.x = this.dashDir.x * 16.5;
        this.playerVel.z = this.dashDir.z * 16.5;
      } else {
        this.playerVel.x = THREE.MathUtils.lerp(this.playerVel.x, wish.x * speed, Math.min(1, dt * 13));
        this.playerVel.z = THREE.MathUtils.lerp(this.playerVel.z, wish.z * speed, Math.min(1, dt * 13));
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
        this.audio.play('jump', 0.78);
      }

      this.playerVel.y -= 26.0 * dt;
      this.playerOnGround = this.moveAndCollide(this.playerPos, this.playerVel, dt, false);

      if (movedPlayer && this.playerOnGround) {
        this.stepTimer -= dt * (isRunning ? 1.45 : 1.0);
        if (this.stepTimer <= 0) {
          this.stepTimer = 0.34;
          this.audio.play('step', 0.35, 0.14);
        }
      }

      if (this.playerPos.y < -12) {
        this.takeDamage(25, true);
      }
    } else {
      // Player gently settles when controlling shadow
      this.playerVel.x *= Math.max(0, 1 - dt * 10);
      this.playerVel.z *= Math.max(0, 1 - dt * 10);
      this.playerVel.y -= 26.0 * dt;
      this.playerOnGround = this.moveAndCollide(this.playerPos, this.playerVel, dt, false);

      // Shadow movement (can hover smoothly over gaps & pass through shadowGates!)
      if (!this.shadowAnchored) {
        const speed = isRunning ? 11.2 : 8.4;
        if (this.dashTimer > 0) {
          this.shadowVel.x = this.dashDir.x * 18.0;
          this.shadowVel.z = this.dashDir.z * 18.0;
        } else {
          this.shadowVel.x = THREE.MathUtils.lerp(this.shadowVel.x, wish.x * speed, Math.min(1, dt * 14));
          this.shadowVel.z = THREE.MathUtils.lerp(this.shadowVel.z, wish.z * speed, Math.min(1, dt * 14));
        }

        if (hasInput) {
          const targetYaw = Math.atan2(-wish.x, -wish.z);
          this.shadowYaw = this.lerpAngle(this.shadowYaw, targetYaw, Math.min(1, dt * 14));
          movedShadow = true;
        }

        // Shadow hovers at player's elevation or glides onto higher platforms smoothly
        const targetHoverY = Math.max(0.05, this.playerPos.y + 0.1);
        this.shadowVel.y = (targetHoverY - this.shadowPos.y) * 5.0;
        this.moveAndCollide(this.shadowPos, this.shadowVel, dt, true);
      }
    }

    return { movedPlayer, movedShadow };
  }

  private moveAndCollide(pos: THREE.Vector3, vel: THREE.Vector3, dt: number, isShadow: boolean): boolean {
    const radius = 0.42;
    const height = 1.7;
    let onGround = false;

    // Horizontal step X then Z
    pos.x += vel.x * dt;
    for (const p of this.platforms) {
      if (p.isOpen) continue;
      if (isShadow && p.def.kind === 'shadowGate') continue;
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
      if (isShadow && p.def.kind === 'shadowGate') continue;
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

    // Vertical step
    pos.y += vel.y * dt;
    for (const p of this.platforms) {
      if (p.isOpen) continue;
      if (isShadow && p.def.kind === 'shadowGate') continue;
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

  private intersectsPlatform(pos: THREE.Vector3, r: number, h: number, p: RuntimePlatform): boolean {
    const hw = p.def.w * 0.5;
    const hh = p.def.h * 0.5;
    const hd = p.def.d * 0.5;
    const py = p.mesh.position.y;
    return (
      pos.x + r > p.def.x - hw &&
      pos.x - r < p.def.x + hw &&
      pos.z + r > p.def.z - hd &&
      pos.z - r < p.def.z + hd &&
      pos.y + h > py - hh &&
      pos.y < py + hh
    );
  }

  private updateTether(dt: number): void {
    const vignette = document.getElementById('tension-vignette');
    if (!this.shadowDetached) {
      if (this.tetherLine) this.tetherLine.visible = false;
      if (vignette) {
        vignette.style.opacity = '0';
        vignette.style.backdropFilter = 'blur(0px)';
      }
      return;
    }

    const maxTether = this.getMaxTether();
    const diff = this.shadowPos.clone().sub(this.playerPos);
    let dist = diff.length();

    // Rubber-band elastic pull near max tether
    if (dist > maxTether) {
      diff.normalize();
      this.shadowPos.copy(this.playerPos).addScaledVector(diff, maxTether);
      dist = maxTether;
      // Gentle elastic pullback velocity
      this.shadowVel.addScaledVector(diff, -8.5 * dt);
    }

    const tension = Math.min(1, dist / maxTether);

    // Track stretched duration for Specter aggro
    if (tension > 0.55) {
      this.stretchedTimer += dt;
    } else {
      this.stretchedTimer = Math.max(0, this.stretchedTimer - dt * 1.5);
    }

    // Screen rumble & vignette blur when approaching breaking point
    if (tension > 0.72) {
      const stress = (tension - 0.72) / 0.28;
      this.camShake = Math.max(this.camShake, stress * 0.12);
      if (vignette) {
        vignette.style.opacity = (stress * 0.92).toFixed(2);
        vignette.style.backdropFilter = `blur(${(stress * 2.5).toFixed(1)}px)`;
      }
    } else if (vignette) {
      vignette.style.opacity = '0';
      vignette.style.backdropFilter = 'blur(0px)';
    }

    // Dynamic glowing tether beam
    const p0 = this.playerPos.clone().add(new THREE.Vector3(0, 1.15, 0));
    const p2 = this.shadowPos.clone().add(new THREE.Vector3(0, 1.05, 0));
    const mid = p0.clone().lerp(p2, 0.5);
    const sag = (1 - tension) * 0.75 + Math.sin(this.elapsed * 9) * tension * 0.14;
    mid.y += sag;

    const curve = new THREE.QuadraticBezierCurve3(p0, mid, p2);
    const tubeGeo = new THREE.TubeGeometry(curve, 16, 0.055 + tension * 0.035, 6, false);

    if (!this.tetherLine) {
      this.tetherLine = new THREE.Mesh(tubeGeo, this.tetherMat);
      this.worldRoot.add(this.tetherLine);
    } else {
      this.tetherLine.geometry.dispose();
      this.tetherLine.geometry = tubeGeo;
      this.tetherLine.visible = true;
    }

    const col = new THREE.Color();
    if (tension < 0.55) {
      col.setHex(0x5ce8ff).lerp(new THREE.Color(0xa86bff), tension / 0.55);
    } else {
      col.setHex(0xa86bff).lerp(new THREE.Color(0xff425c), (tension - 0.55) / 0.45);
    }
    this.tetherMat.color.copy(col);
    this.tetherMat.emissive.copy(col);
    this.tetherMat.emissiveIntensity = 1.8 + tension * 2.2;
  }

  private updateSwitchesAndGates(dt: number): void {
    for (const sw of this.switches) {
      const swPos = new THREE.Vector3(sw.def.x, sw.def.y, sw.def.z);
      const pDist = Math.hypot(this.playerPos.x - swPos.x, this.playerPos.z - swPos.z);
      const sDist = this.shadowDetached
        ? Math.hypot(this.shadowPos.x - swPos.x, this.shadowPos.z - swPos.z)
        : 999;

      if (sw.def.kind === 'plate' && (pDist < 1.35 || sDist < 1.35)) {
        this.activateSwitch(sw);
      } else if (sw.def.kind === 'crystal' && (pDist < 1.55 || sDist < 1.55)) {
        this.activateSwitch(sw);
      } else if (sw.def.kind === 'bossSigil' && this.boss && this.boss.alive && this.boss.shieldUp) {
        const shadowHit = sDist < 1.7;
        const playerHit = !sw.def.shadowOnly && pDist < 1.65;
        if (shadowHit || playerHit) {
          this.activateSwitch(sw);
        }
      }

      // Spin crystal & bossSigil orbs gently
      if (sw.def.kind === 'crystal' || sw.def.kind === 'bossSigil') {
        sw.orbMesh.rotation.y += dt * (sw.active ? 3.8 : 2.0);
        const baseH = sw.def.kind === 'bossSigil' ? 1.35 : 1.15;
        sw.orbMesh.position.y = baseH + Math.sin(this.elapsed * 3.0 + sw.def.x) * 0.14;
      }

      // Energy conduit beam connecting activated bossSigil to Boss shield
      if (sw.def.kind === 'bossSigil') {
        if (sw.active && this.boss && this.boss.alive && this.boss.shieldUp) {
          const p0 = new THREE.Vector3(sw.def.x, sw.def.y + 1.4, sw.def.z);
          const p2 = this.boss.pos.clone().add(new THREE.Vector3(0, 1.9, 0));
          const mid = p0.clone().lerp(p2, 0.5);
          mid.y += 1.4 + Math.sin(this.elapsed * 6 + sw.def.x) * 0.22;
          const curve = new THREE.QuadraticBezierCurve3(p0, mid, p2);
          const geo = new THREE.TubeGeometry(curve, 12, 0.065, 5, false);
          if (!sw.beamMesh) {
            const mat = new THREE.MeshBasicMaterial({
              color: 0x4ef2a1,
              transparent: true,
              opacity: 0.78,
            });
            sw.beamMesh = new THREE.Mesh(geo, mat);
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
      if (p.def.kind !== 'lockedDoor') continue;
      let shouldOpen = true;
      if (p.def.switchIds && p.def.switchIds.length > 0) {
        shouldOpen = p.def.switchIds.every((id) => this.switches.find((s) => s.def.id === id)?.active);
      }
      if (shouldOpen && !p.isOpen) {
        p.isOpen = true;
        this.audio.play('victory', 0.6);
        this.emit('toast', 'The sealed gate rises open!');
      }
      if (p.isOpen && p.openProgress < 1) {
        p.openProgress = Math.min(1, p.openProgress + dt * 1.4);
        p.mesh.position.y = p.baseY + p.openProgress * (p.def.h + 1.2);
      }
    }
  }

  private updateCollectiblesAndCheckpoints(dt: number): void {
    for (const c of this.collectibles) {
      if (c.collected) continue;
      c.mesh.rotation.y += dt * (c.kind === 'runestone' ? 1.2 : 2.3);
      if (c.kind !== 'runestone') {
        c.mesh.position.y = c.pos.y + Math.sin(this.elapsed * 3.2 + c.pos.x) * 0.16;
      }

      const pDist = this.playerPos.distanceTo(c.pos);
      const sDist = this.shadowDetached ? this.shadowPos.distanceTo(c.pos) : 999;
      if (pDist < 1.65 || sDist < 1.65) {
        c.collected = true;
        c.mesh.visible = false;
        if (c.kind === 'coin') {
          this.save.coins += 1;
          this.score += 50;
          this.audio.play('coin', 0.8);
          this.spawnParticles(c.pos, 0xffd54f, 10, 3.8);
        } else if (c.kind === 'treasure') {
          this.save.coins += 10;
          this.score += 250;
          this.audio.play('runestone', 0.85);
          this.spawnParticles(c.pos, 0xffc857, 18, 5.0);
          this.emit('toast', 'Hidden Treasure discovered! +10 Coins');
        } else if (c.kind === 'key') {
          this.keysInLevel += 1;
          this.score += 200;
          this.audio.play('runestone', 0.9);
          this.spawnParticles(c.pos, 0xffe066, 18, 4.8);
          this.emit('toast', 'Golden Key acquired!');
        } else if (c.kind === 'runestone') {
          this.save.runestones += 1;
          this.save.anchorUnlocked = true;
          this.score += 300;
          this.audio.play('runestone', 1.0);
          this.spawnParticles(c.pos.clone().add(new THREE.Vector3(0, 1, 0)), 0x5ce8ff, 26, 5.5);
          this.emit('toast', `Runestone absorbed! Max Tether +${TETHER_PER_RUNESTONE}m & Shadow Anchor unlocked!`);
        }
        persistSave(this.save);
        this.emitHud();
      }
    }

    for (const cp of this.checkpoints) {
      cp.mesh.rotation.y += dt * 0.4;
      if (!cp.activated && this.playerPos.distanceTo(cp.pos) < 2.2) {
        cp.activated = true;
        this.respawnPos.copy(cp.pos).add(new THREE.Vector3(0, 0.2, 1.2));
        this.health = this.maxHealth;
        cp.light.intensity = 4.2;
        this.audio.play('runestone', 0.85);
        this.spawnParticles(cp.pos.clone().add(new THREE.Vector3(0, 1.5, 0)), 0x4ef2a1, 20, 4.5);
        this.emit('toast', 'Checkpoint lit! Health restored.');
        persistSave(this.save);
        this.emitHud();
      }
    }
  }

  private updateEnemies(dt: number): void {
    for (const e of this.enemies) {
      if (!e.alive) continue;
      e.attackCd = Math.max(0, e.attackCd - dt);
      e.hitFlash = Math.max(0, e.hitFlash - dt);

      // Specters chase Shadow if tether stays stretched too long; Boss Minions hunt detached Shadows even faster!
      const isMinion = e.kind === 'minion';
      const shadowDist = this.shadowDetached ? e.pos.distanceTo(this.shadowPos) : 999;
      const shadowClose = shadowDist < (isMinion ? 15 : 16);
      e.aggroShadow = shadowClose && (isMinion ? this.stretchedTimer > 0.7 || shadowDist < 9.0 : this.stretchedTimer > 2.2);

      const playerClose = e.pos.distanceTo(this.playerPos) < (isMinion ? 11.5 : 8.5);
      let target: THREE.Vector3;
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
        // Keep boss minions inside the boss arena courtyard
        if (isMinion && this.boss) {
          const maxR = this.boss.def.arenaRadius - 0.8;
          e.pos.x = THREE.MathUtils.clamp(e.pos.x, this.boss.homePos.x - maxR, this.boss.homePos.x + maxR);
          e.pos.z = THREE.MathUtils.clamp(e.pos.z, this.boss.homePos.z - maxR, this.boss.homePos.z + maxR);
        }
        e.mesh.rotation.y = Math.atan2(-dir.x, -dir.z);
      }

      e.mesh.position.set(e.pos.x, e.pos.y + Math.sin(this.elapsed * 3.5 + e.pos.x) * 0.18, e.pos.z);
      const baseScale = e.kind === 'stalker' ? 1.12 : isMinion ? 0.86 : 1.0;
      e.mesh.scale.setScalar(e.hitFlash > 0 ? baseScale * 1.18 : baseScale);

      // Contact damage
      if (e.attackCd <= 0) {
        if (this.shadowDetached && e.pos.distanceTo(this.shadowPos) < 1.35) {
          e.attackCd = 1.25;
          this.takeDamage(isMinion ? 10 : 12, false);
          this.triggerShadowRecall();
          this.emit('toast', isMinion ? 'A Shadow Minion disrupted your Shadow! Recall (R) or Strike (J)!' : 'A Specter struck your stretched Shadow!');
        } else if (e.pos.distanceTo(this.playerPos) < 1.35) {
          e.attackCd = 1.15;
          this.takeDamage(isMinion ? 12 : 16, false);
        }
      }
    }
  }

  private updateBoss(dt: number): void {
    const b = this.boss;
    if (!b || !b.alive) return;

    const distToPlayer = b.pos.distanceTo(this.playerPos);
    if (!b.active && distToPlayer < 17.5) {
      b.active = true;
      if (b.def.hasShieldMechanic) {
        this.emit(
          'toast',
          `${b.def.name} awakens! Detach your Shadow (F) to activate ${b.sigilsRequired} arena Shadow Sigils!`
        );
      } else {
        this.emit('toast', `${b.def.name} awakens! Use Shadow Strike (J / Click)!`);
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

    // Visual updates for Shield Dome & Vulnerable Core
    if (b.shieldGroup && b.shieldShellMat && b.shieldWireMat) {
      b.shieldGroup.visible = b.shieldUp;
      if (b.shieldUp) {
        b.shieldGroup.rotation.y += dt * (b.phase === 2 ? 0.95 : 0.55);
        b.shieldGroup.rotation.x = Math.sin(this.elapsed * 1.4) * 0.14;
        const lit = this.getLitBossSigils();
        const crackRatio = b.sigilsRequired > 0 ? lit / b.sigilsRequired : 0;
        b.shieldShellMat.emissiveIntensity = b.shieldFlash > 0 ? 3.5 : 0.85 + Math.sin(this.elapsed * 4) * 0.2 + crackRatio * 0.45;
        b.shieldShellMat.opacity = b.shieldFlash > 0 ? 0.45 : 0.19 - crackRatio * 0.04;
        b.shieldWireMat.color.setHex(b.shieldFlash > 0 ? 0xffe27a : crackRatio > 0 ? 0x5ce8ff : 0xb784ff);
      }
    }

    if (b.corePivot) {
      if (!b.shieldUp && b.def.hasShieldMechanic) {
        const pulse = 1.28 + Math.sin(this.elapsed * 12) * 0.18;
        b.corePivot.scale.setScalar(pulse);
        b.corePivot.rotation.y += dt * 4.5;
        b.coreLight.intensity = 6.2 + Math.sin(this.elapsed * 12) * 1.8;
        b.coreLight.color.setHex(0xffd24d);
      } else {
        b.corePivot.scale.setScalar(0.85);
        b.corePivot.rotation.y += dt * 0.8;
        b.coreLight.intensity = b.def.hasShieldMechanic ? 1.1 : 3.2;
        b.coreLight.color.setHex(b.def.hasShieldMechanic ? 0x9b52ff : 0xffbe42);
      }
    }

    const ringMat = b.ringMesh.material as THREE.MeshBasicMaterial;

    // VULNERABLE STATE (Core Exposed!)
    if (b.state === 'vulnerable') {
      b.vulnerableTimer = Math.max(0, b.vulnerableTimer - dt);
      // Inviting golden ring pulsing around the staggered boss
      ringMat.color.setHex(0xffd24d);
      ringMat.opacity = 0.38 + Math.sin(this.elapsed * 9) * 0.2;
      const rad = 3.2 + Math.sin(this.elapsed * 7) * 0.25;
      b.ringMesh.scale.set(rad, rad, rad);
      b.ringMesh.position.set(b.pos.x, b.pos.y + 0.08, b.pos.z);

      if (b.weaponPivot) {
        b.weaponPivot.rotation.x = THREE.MathUtils.lerp(b.weaponPivot.rotation.x, 0.85, dt * 5);
      }
      b.mesh.position.set(b.pos.x, b.pos.y - 0.14, b.pos.z);
      const scl = b.hitFlash > 0 ? 1.36 : 1.25;
      b.mesh.scale.setScalar(scl);

      if (b.vulnerableTimer <= 0) {
        this.reformBossShield(false);
      }
      return;
    }

    // Track target (prefer player, or shadow if close)
    const target = this.controlling === 'shadow' && this.shadowDetached && b.pos.distanceTo(this.shadowPos) < 11
      ? this.shadowPos
      : this.playerPos;
    const toTarget = target.clone().sub(b.pos);
    toTarget.y = 0;
    const dist = toTarget.length();
    if (dist > 0.1) {
      const desiredYaw = Math.atan2(-toTarget.x, -toTarget.z);
      b.mesh.rotation.y = this.lerpAngle(b.mesh.rotation.y, desiredYaw, Math.min(1, dt * 4.5));
    }

    const chaseSpeed = b.phase === 2 ? 4.3 : 3.4;

    if (b.state === 'idle' || b.state === 'chase') {
      ringMat.opacity = 0;
      if (dist > 3.4) {
        toTarget.normalize();
        b.pos.addScaledVector(toTarget, chaseSpeed * dt);
        // Keep boss inside the central courtyard
        const clampR = Math.max(4, b.def.arenaRadius - 2.6);
        b.pos.x = THREE.MathUtils.clamp(b.pos.x, b.homePos.x - clampR, b.homePos.x + clampR);
        b.pos.z = THREE.MathUtils.clamp(b.pos.z, b.homePos.z - clampR, b.homePos.z + clampR);
      }
      if (b.def.summonsMinions && b.summonCooldown <= 0) {
        const aliveMinions = this.enemies.filter((e) => e.alive && e.isBossMinion).length;
        const maxMinions = b.phase === 2 ? 3 : 2;
        if (aliveMinions < maxMinions) {
          b.state = 'summon';
          b.stateTimer = 1.05;
          b.summonCooldown = b.phase === 2 ? 12.0 : 14.5;
        } else {
          b.summonCooldown = 6.0;
        }
      } else if (b.stateTimer <= 0) {
        b.state = 'telegraph';
        b.stateTimer = b.phase === 2 ? 0.98 : 1.15;
      }
    } else if (b.state === 'summon') {
      const prog = 1 - Math.max(0, b.stateTimer) / 1.05;
      ringMat.color.setHex(0xb47aff);
      ringMat.opacity = 0.25 + prog * 0.55;
      const rad = 1.5 + prog * 4.2;
      b.ringMesh.scale.set(rad, rad, rad);
      b.ringMesh.position.set(b.pos.x, b.pos.y + 0.08, b.pos.z);
      if (b.weaponPivot) {
        b.weaponPivot.rotation.x = -prog * 1.1;
      }
      if (b.stateTimer <= 0) {
        this.summonBossMinions(b.phase === 2 ? 2 : 1);
        this.emit('toast', `${b.def.name} summons Shadow Minions!`);
        b.state = 'chase';
        b.stateTimer = 2.0;
      }
    } else if (b.state === 'telegraph') {
      // Clear telegraphed ground ring warning
      const dur = b.phase === 2 ? 0.98 : 1.15;
      const prog = 1 - Math.max(0, b.stateTimer) / dur;
      ringMat.color.setHex(0xff5b3d);
      ringMat.opacity = 0.25 + prog * 0.55;
      const rad = 1.0 + prog * 6.5;
      b.ringMesh.scale.set(rad, rad, rad);
      b.ringMesh.position.set(b.pos.x, b.pos.y + 0.08, b.pos.z);
      if (b.weaponPivot) {
        b.weaponPivot.rotation.x = -prog * 1.4;
      }
      if (b.stateTimer <= 0) {
        b.state = 'slam';
        b.stateTimer = 0.28;
        this.audio.play('hit', 1.0);
        this.camShake = Math.max(this.camShake, 0.32);
        this.spawnParticles(b.pos.clone().add(new THREE.Vector3(0, 0.5, 0)), b.def.color, 26, 7.2);
        if (this.playerPos.distanceTo(b.pos) < 5.4) {
          this.takeDamage(b.phase === 2 ? 24 : 20, false);
        }
        if (this.shadowDetached && this.shadowPos.distanceTo(b.pos) < 5.4) {
          this.takeDamage(12, false);
        }
      }
    } else if (b.state === 'slam') {
      if (b.weaponPivot) b.weaponPivot.rotation.x = 1.1;
      ringMat.opacity = Math.max(0, ringMat.opacity - dt * 3.5);
      if (b.stateTimer <= 0) {
        b.state = 'recover';
        b.stateTimer = b.phase === 2 ? 1.25 : 1.5;
      }
    } else if (b.state === 'recover') {
      ringMat.opacity = 0;
      if (b.weaponPivot) b.weaponPivot.rotation.x = THREE.MathUtils.lerp(b.weaponPivot.rotation.x, 0, dt * 4);
      if (b.stateTimer <= 0) {
        b.state = 'chase';
        b.stateTimer = b.phase === 2 ? 1.6 : 2.1;
      }
    }

    b.mesh.position.copy(b.pos);
    const scl = b.hitFlash > 0 ? 1.34 : 1.25;
    b.mesh.scale.setScalar(scl);
  }

  private updatePortal(dt: number): void {
    if (!this.portalGroup) return;
    const keyOk = !this.level.portalRequiresKey || this.keysInLevel > 0;
    const bossOk = !this.level.portalRequiresBoss || !this.boss || !this.boss.alive;
    this.portalUnlocked = keyOk && bossOk;

    const core = this.portalGroup.getObjectByName('PortalCore') as THREE.Mesh | undefined;
    if (core) {
      const mat = core.material as THREE.MeshStandardMaterial;
      if (this.portalUnlocked) {
        mat.color.setHex(0x4ef2a1);
        mat.emissive.setHex(0x38e89a);
        mat.emissiveIntensity = 2.4 + Math.sin(this.elapsed * 4) * 0.5;
      } else {
        mat.color.setHex(0x564d75);
        mat.emissive.setHex(0x3b2c63);
        mat.emissiveIntensity = 0.6;
      }
      core.rotation.z += dt * 1.2;
    }

    const portalPos = new THREE.Vector3(this.level.portal.x, this.level.portal.y, this.level.portal.z);
    if (this.playerPos.distanceTo(portalPos) < 2.4) {
      if (this.portalUnlocked) {
        this.completeWorld();
      } else {
        const msg = this.level.portalRequiresBoss
          ? `Defeat ${this.boss?.def.name ?? 'the boss'} to unlock the portal!`
          : 'Find the Golden Key to unlock this portal!';
        this.emit('toast', msg);
      }
    }
  }

  private completeWorld(): void {
    this.audio.play('victory', 1.0);
    this.score += 500;
    if (!this.save.completedWorlds.includes(this.level.index)) {
      this.save.completedWorlds.push(this.level.index);
    }
    this.save.unlockedWorld = Math.max(this.save.unlockedWorld, Math.min(LEVELS.length - 1, this.level.index + 1));
    this.save.highScore = Math.max(this.save.highScore, this.score);
    persistSave(this.save);

    if (this.level.index < LEVELS.length - 1) {
      const nextIdx = this.level.index + 1;
      this.emit('toast', `${this.level.name} Cleared! Entering ${LEVELS[nextIdx].name}...`);
      this.startWorld(nextIdx);
    } else {
      this.screen = 'victory';
      this.syncTouchControls();
      this.emitHud();
      this.emit('gameover', { victory: true, score: this.score, coins: this.save.coins, runestones: this.save.runestones });
    }
  }

  private takeDamage(amount: number, fell: boolean): void {
    if (this.invulnTimer > 0 && !fell) return;
    this.invulnTimer = 0.85;
    this.health = Math.max(0, this.health - amount);
    this.camShake = Math.max(this.camShake, 0.3);
    this.audio.play('hit', 0.9);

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
        this.emit('toast', 'Returned to last Checkpoint!');
      } else {
        this.screen = 'gameover';
        this.syncTouchControls();
        this.emit('gameover', { victory: false, score: this.score, coins: this.save.coins, runestones: this.save.runestones });
      }
    }
    this.emitHud();
  }

  private updateParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        this.worldRoot.remove(pt.mesh);
        (pt.mesh.material as THREE.Material).dispose();
        this.particles.splice(i, 1);
        continue;
      }
      pt.vel.y -= 9.8 * dt;
      pt.mesh.position.addScaledVector(pt.vel, dt);
      pt.mesh.rotation.x += dt * 5;
      pt.mesh.rotation.y += dt * 4;
      const alpha = Math.max(0, pt.life / pt.maxLife);
      (pt.mesh.material as THREE.MeshBasicMaterial).opacity = alpha;
      pt.mesh.scale.setScalar(alpha);
    }
  }

  private updateAmbientVisuals(dt: number): void {
    if (this.ambientMotes) {
      this.ambientMotes.rotation.y += dt * 0.03;
      this.ambientMotes.position.y = Math.sin(this.elapsed * 0.7) * 0.4;
    }
  }

  private animateCharacters(_dt: number, movedPlayer: boolean, movedShadow: boolean): void {
    if (this.playerMesh) {
      this.playerMesh.position.copy(this.playerPos);
      this.playerMesh.rotation.y = this.playerYaw;
      const bob = movedPlayer ? Math.abs(Math.sin(this.elapsed * 11)) * 0.08 : Math.sin(this.elapsed * 2.2) * 0.025;
      this.playerMesh.position.y += bob;
      const cape = this.playerMesh.getObjectByName('CapePivot');
      if (cape) cape.rotation.x = movedPlayer ? 0.35 + Math.sin(this.elapsed * 12) * 0.12 : 0.08 + Math.sin(this.elapsed * 2.5) * 0.04;
      const armL = this.playerMesh.getObjectByName('LeftArmPivot');
      const armR = this.playerMesh.getObjectByName('RightArmPivot');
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
      const s = movedShadow ? 1.04 : 1.0;
      this.shadowMesh.scale.set(s, 1.0 + Math.sin(this.elapsed * 5) * 0.03, s);
    }
  }

  private updateCamera(_dt: number): void {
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

  private pollHardwareGamepad(dt: number): void {
    const pads = navigator.getGamepads?.();
    if (!pads) return;
    const gp = pads[0];
    if (!gp) return;
    const rx = Math.abs(gp.axes[2] ?? 0) > 0.18 ? gp.axes[2] : 0;
    const ry = Math.abs(gp.axes[3] ?? 0) > 0.18 ? gp.axes[3] : 0;
    this.camYaw -= rx * 2.2 * dt * this.save.settings.cameraSensitivity;
    this.camPitch = Math.max(0.18, Math.min(1.18, this.camPitch + ry * 1.4 * dt));
  }

  private lerpAngle(a: number, b: number, t: number): number {
    let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return a + diff * t;
  }

  // =========================================================================
  // INPUT BINDINGS
  // =========================================================================
  private bindInput(): void {
    window.addEventListener('keydown', (e) => {
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) {
        if (this.screen === 'playing') e.preventDefault();
      }
      this.keysDown.add(e.code);

      if (e.code === 'Escape' || e.code === 'KeyP') {
        if (this.screen === 'playing') this.pause();
        else if (this.screen === 'paused') this.resume();
        return;
      }

      if (this.screen !== 'playing') return;
      this.audio.unlock();

      if (e.code === 'Space') this.jumpBuffer = 0.14;
      if (e.code === 'KeyF' || e.code === 'Tab') this.triggerShadowSwitch();
      if (e.code === 'KeyR' || e.code === 'Digit2') this.triggerShadowRecall();
      if (e.code === 'KeyJ' || e.code === 'Digit1') this.triggerShadowStrike();
      if (e.code === 'KeyC' || e.code === 'Digit3') this.triggerShadowAnchor();
    });

    window.addEventListener('keyup', (e) => {
      this.keysDown.delete(e.code);
    });

    this.canvas.addEventListener('pointerdown', (e) => {
      if (this.screen !== 'playing') return;
      this.audio.unlock();
      this.isDragging = true;
      this.dragMoved = false;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.isDragging || this.screen !== 'playing') return;
      const dx = e.clientX - this.lastPointerX;
      const dy = e.clientY - this.lastPointerY;
      if (Math.hypot(dx, dy) > 4) this.dragMoved = true;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
      const sens = 0.0055 * this.save.settings.cameraSensitivity;
      this.camYaw -= dx * sens;
      this.camPitch = Math.max(0.16, Math.min(1.22, this.camPitch + dy * sens));
    });

    window.addEventListener('pointerup', (e) => {
      if (this.isDragging && !this.dragMoved && e.button === 0 && this.screen === 'playing') {
        this.triggerShadowStrike();
      }
      this.isDragging = false;
    });

    this.canvas.addEventListener(
      'wheel',
      (e) => {
        if (this.screen !== 'playing') return;
        this.camDist = Math.max(6.5, Math.min(18.5, this.camDist + e.deltaY * 0.008));
      },
      { passive: true }
    );
  }

  public getHudSnapshot(): HudSnapshot {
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
      worldName: `${this.level.subtitle} — ${this.level.name}`,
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
      boss: this.boss && this.boss.alive
        ? {
            name: this.boss.def.name,
            hp: this.boss.hp,
            maxHp: this.boss.maxHp,
            active: this.boss.active,
            phase: this.boss.phase,
            shieldUp: this.boss.shieldUp,
            sigilsLit: litSigils,
            sigilsRequired: this.boss.sigilsRequired,
            vulnerableTimer: this.boss.vulnerableTimer,
          }
        : null,
    };
  }

  private emitHud(): void {
    this.emit('hud', this.getHudSnapshot());
  }

  private syncWindowState(): void {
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
      z: Math.round(this.playerPos.z * 100) / 100,
    };
    window.game.state.shadow = {
      x: Math.round(this.shadowPos.x * 100) / 100,
      y: Math.round(this.shadowPos.y * 100) / 100,
      z: Math.round(this.shadowPos.z * 100) / 100,
    };
    window.game.state.boss = this.boss
      ? {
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
          minionsAlive: this.enemies.filter((e) => e.alive && e.isBossMinion).length,
        }
      : null;
  }

  private registerWindowHandle(): void {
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
        boss: null,
      },
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.round(seconds / (1 / 60)));
        for (let i = 0; i < steps; i++) {
          this.step(1 / 60);
        }
        this.composer.render();
      },
      pause: () => this.pause(),
      resume: () => this.resume(),
      startWorld: (index: number) => this.startWorld(index),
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
        this.camFocus.copy(this.playerPos).add(new THREE.Vector3(0, 1.4, -3));
        this.syncWindowState();
      },
    };
  }

  public dispose(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.resizeHandler);
  }
}
