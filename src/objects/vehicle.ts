import * as THREE from 'three';
import { createIndustrialMetalMaterial } from '../utils/materials.js';

export class Vehicle {
  private mesh: THREE.Group;
  private position: number = 0;
  private speed: number = 2;
  private direction: number = 1;

  constructor(random: any) {
    this.mesh = new THREE.Group();
    this.mesh.name = 'Vehicle';
    this.createChassis();
    this.createCab();
    this.createBed();
  }

  private createChassis(): void {
    const metalMaterial = createIndustrialMetalMaterial(0x888888);
    const chassisGeo = new THREE.BoxGeometry(14, 1.5, 3);
    const chassis = new THREE.Mesh(chassisGeo, metalMaterial);
    chassis.position.set(0, 1.5, 0);
    chassis.castShadow = true;
    this.mesh.add(chassis);

    const wheelGeo = new THREE.CylinderGeometry(1.2, 1.2, 0.8, 16);
    wheelGeo.rotateZ(Math.PI / 2);
    
    const wheelPositions = [
      [-5, 0.7, 1.2], [5, 0.7, 1.2],
      [-5, 0.7, -1.2], [5, 0.7, -1.2],
    ];

    for (const pos of wheelPositions) {
      const wheel = new THREE.Mesh(wheelGeo, createIndustrialMetalMaterial(0x111111));
      wheel.position.set(pos[0], pos[1], pos[2]);
      this.mesh.add(wheel);
    }
  }

  private createCab(): void {
    const metalMaterial = createIndustrialMetalMaterial(0xFFD700);
    const cabGeo = new THREE.BoxGeometry(4, 3, 2.5);
    const cab = new THREE.Mesh(cabGeo, metalMaterial);
    cab.position.set(-5, 3.5, 0);
    cab.castShadow = true;
    this.mesh.add(cab);

    const windowMaterial = new THREE.MeshStandardMaterial({
      color: 0x87CEEB, roughness: 0.1, metalness: 0.8,
    });

    const window1 = new THREE.Mesh(new THREE.BoxGeometry(3, 1.5, 0.1), windowMaterial);
    window1.position.set(-5, 3.5, -1.1);
    this.mesh.add(window1);

    const window2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.5, 2), windowMaterial);
    window2.position.set(-5, 4, 0);
    window2.rotation.y = Math.PI / 2;
    this.mesh.add(window2);

    const lightGeo = new THREE.BoxGeometry(0.8, 0.5, 0.3);
    const lightMaterial = new THREE.MeshStandardMaterial({
      color: 0xFFFFCC, emissive: 0xFFFFCC, emissiveIntensity: 0.8,
    });

    const leftLight = new THREE.Mesh(lightGeo, lightMaterial);
    leftLight.position.set(-7.2, 2, -1.1);
    this.mesh.add(leftLight);

    const rightLight = new THREE.Mesh(lightGeo, lightMaterial);
    rightLight.position.set(-7.2, 2, 1.1);
    this.mesh.add(rightLight);
  }

  private createBed(): void {
    const metalMaterial = createIndustrialMetalMaterial(0x708090);
    const bedGeo = new THREE.BoxGeometry(8, 2, 2.5);
    const bed = new THREE.Mesh(bedGeo, metalMaterial);
    bed.position.set(5, 2.5, 0);
    bed.castShadow = true;
    this.mesh.add(bed);

    const ribGeo = new THREE.BoxGeometry(0.2, 1.8, 2.3);
    const ribMaterial = createIndustrialMetalMaterial(0x555555);
    
    const rib1 = new THREE.Mesh(ribGeo, ribMaterial);
    rib1.position.set(5, 2.5, -1);
    this.mesh.add(rib1);

    const rib2 = new THREE.Mesh(ribGeo, ribMaterial);
    rib2.position.set(5, 2.5, 1);
    this.mesh.add(rib2);
  }

  public getMesh(): THREE.Group {
    return this.mesh;
  }

  public update(): void {
    this.position += this.speed * this.direction;
    if (this.position > 50) {
      this.direction = -1;
    } else if (this.position < -50) {
      this.direction = 1;
    }
    this.mesh.position.x = this.position;
  }

  public setPosition(x: number, z: number): void {
    this.mesh.position.set(x, 0, z);
    this.position = x;
  }

  public getPosition(): THREE.Vector3 {
    return this.mesh.position.clone();
  }
}
