import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Ship } from '../objects/ship.js';
import { Dock } from '../objects/dock.js';
import { GantryCrane } from '../objects/gantryCrane.js';
import { Container } from '../objects/container.js';
import { Water } from '../objects/water.js';
import { Vehicle } from '../objects/vehicle.js';
import { IndustrialLighting } from '../systems/lighting.js';
import { SimulationSystem } from '../systems/simulation.js';

export class SceneBuilder {
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private controls: OrbitControls;
  private ship: Ship | null = null;
  private dock: Dock | null = null;
  private crane: GantryCrane | null = null;
  private water: Water | null = null;
  private vehicles: Vehicle[] = [];
  private containers: Container[] = [];
  private lastTime: number = 0;
  private simulation: SimulationSystem;
  private lighting: IndustrialLighting;

  constructor() {
    const rng: any = { next: () => Math.random() };
    
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x87CEEB);
    this.scene.fog = new THREE.Fog(0x87CEEB, 50, 300);

    this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.camera.position.set(80, 40, 80);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.1;
    this.controls.minDistance = 20;
    this.controls.maxDistance = 200;

    this.lighting = new IndustrialLighting(this.scene);
    this.simulation = new SimulationSystem(rng);

    this.createEnvironment();
    this.createShip(rng);
    this.createDock(rng);
    this.createCrane(rng);
    this.createWater(rng);
    this.createContainers(rng);
    this.createVehicles(rng);
  }

  private createEnvironment(): void {
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0x5A5A5A, roughness: 0.8, metalness: 0.1,
    });
    const groundGeometry = new THREE.PlaneGeometry(300, 250);
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);

    const gridHelper = new THREE.GridHelper(300, 60, 0x888888, 0x444444);
    this.scene.add(gridHelper);
  }

  private createShip(rng: any): void {
    this.ship = new Ship(rng);
    this.scene.add(this.ship.getMesh());
  }

  private createDock(rng: any): void {
    this.dock = new Dock(rng);
    this.scene.add(this.dock.getMesh());
  }

  private createCrane(rng: any): void {
    this.crane = new GantryCrane(rng);
    this.scene.add(this.crane.getMesh());
  }

  private createWater(rng: any): void {
    this.water = new Water(rng);
    this.scene.add(this.water.getMesh());
  }

  private createContainers(rng: any): void {
    const positions = [
      { x: 30, z: 20 }, { x: 36, z: 20 }, { x: 42, z: 20 },
      { x: 30, z: 26 }, { x: 36, z: 26 }, { x: 30, z: 32 },
    ];

    for (const pos of positions) {
      const container = new Container(rng);
      container.setPosition(pos.x, 1, pos.z);
      this.scene.add(container.getMesh());
      this.containers.push(container);
    }
  }

  private createVehicles(rng: any): void {
    const vehiclePositions = [
      { x: -10, z: 10 }, { x: -15, z: 15 }, { x: -20, z: 8 },
    ];

    for (const pos of vehiclePositions) {
      const vehicle = new Vehicle(rng);
      vehicle.setPosition(pos.x, pos.z);
      this.scene.add(vehicle.getMesh());
      this.vehicles.push(vehicle);
    }
  }

  public getScene(): THREE.Scene {
    return this.scene;
  }

  public getCamera(): THREE.PerspectiveCamera {
    return this.camera;
  }

  public getRenderer(): THREE.WebGLRenderer {
    return this.renderer;
  }

  public getControls(): OrbitControls {
    return this.controls;
  }

  public animate(time: number): void {
    const delta = (time - this.lastTime) / 1000;
    this.lastTime = time;

    this.simulation.update(delta);
    
    if (this.crane) {
      this.crane.update();
    }

    for (const vehicle of this.vehicles) {
      vehicle.update();
    }

    if (this.water) {
      this.water.update();
    }

    this.controls.update();
  }

  public resize(width: number, height: number): void {
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }
}
