import * as THREE from 'three';
import { createIndustrialMetalMaterial, createConcreteMaterial } from '../utils/materials.js';

export class Dock {
  private mesh: THREE.Group;

  constructor(random: any) {
    this.mesh = new THREE.Group();
    this.mesh.name = 'Dock';
    this.createWharf();
    this.createPylons();
    this.addDetails();
  }

  private createWharf(): void {
    const concreteMaterial = createConcreteMaterial(0x696969);
    const wharfGeo = new THREE.BoxGeometry(220, 2, 35);
    const wharf = new THREE.Mesh(wharfGeo, concreteMaterial);
    wharf.position.set(0, 0, -30);
    wharf.receiveShadow = true;
    this.mesh.add(wharf);

    const floorGeo = new THREE.PlaneGeometry(200, 30);
    const floorMaterial = createConcreteMaterial(0x505050);
    const floor = new THREE.Mesh(floorGeo, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 1, -30);
    this.mesh.add(floor);
  }

  private createPylons(): void {
    const concreteMaterial = createConcreteMaterial(0x707070);
    const positions = [
      { x: -80, z: -20 }, { x: -60, z: -20 }, { x: -40, z: -20 },
      { x: -20, z: -20 }, { x: 0, z: -20 }, { x: 20, z: -20 },
      { x: 40, z: -20 }, { x: 60, z: -20 }, { x: 80, z: -20 },
    ];

    for (const pos of positions) {
      const pylonGeo = new THREE.BoxGeometry(3, 10, 3);
      const pylon = new THREE.Mesh(pylonGeo, concreteMaterial);
      pylon.position.set(pos.x, -3, pos.z);
      this.mesh.add(pylon);
    }

    const beamGeo = new THREE.BoxGeometry(220, 2, 1);
    const beam = new THREE.Mesh(beamGeo, concreteMaterial);
    beam.position.set(0, 4, -20);
    this.mesh.add(beam);
  }

  private addDetails(): void {
    const metalMaterial = createIndustrialMetalMaterial(0x888888);
    const railingGeo = new THREE.BoxGeometry(220, 1.2, 0.2);
    const railing = new THREE.Mesh(railingGeo, metalMaterial);
    railing.position.set(0, 1.5, -30);
    this.mesh.add(railing);

    const poleGeo = new THREE.CylinderGeometry(0.5, 0.5, 8, 8);
    const lightGeo = new THREE.BoxGeometry(1, 1, 2);
    const lightMaterial = new THREE.MeshStandardMaterial({ color: 0xFFFFCC, emissive: 0xFFFFCC, emissiveIntensity: 0.5 });

    const positions = [-60, -30, 0, 30, 60];
    for (const x of positions) {
      const pole = new THREE.Mesh(poleGeo, metalMaterial);
      pole.position.set(x, 2, -40);
      const light = new THREE.Mesh(lightGeo, lightMaterial);
      light.position.set(0, 4, 0);
      pole.add(light);
      this.mesh.add(pole);
    }

    const signGeo = new THREE.BoxGeometry(4, 2, 0.2);
    const signMaterial = new THREE.MeshStandardMaterial({ color: 0xFFFF00, emissive: 0xFFAA00, emissiveIntensity: 0.3 });
    const sign = new THREE.Mesh(signGeo, signMaterial);
    sign.position.set(-80, 2.5, -20);
    this.mesh.add(sign);

    const bollardGeo = new THREE.CylinderGeometry(0.8, 0.8, 1.5, 16);
    const bollardMaterial = createIndustrialMetalMaterial(0x333333);
    const bollardPositions = [-10, -5, 0, 5, 10];
    for (const x of bollardPositions) {
      const bollard = new THREE.Mesh(bollardGeo, bollardMaterial);
      bollard.position.set(x, 0.75, -45);
      this.mesh.add(bollard);
    }
  }

  public getMesh(): THREE.Group {
    return this.mesh;
  }
}
