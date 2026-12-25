import * as THREE from 'three';
import { createIndustrialMetalMaterial } from '../utils/materials.js';

export class Container {
  private mesh: THREE.Mesh;

  constructor(random: any, type: '20ft' | '40ft' = '20ft') {
    const color = this.getRandomColor();
    const material = createIndustrialMetalMaterial(color);
    
    const width = type === '20ft' ? 6.06 : 12.19;
    const height = 2.59;
    const depth = 2.44;

    this.mesh = new THREE.Mesh(
      new THREE.BoxGeometry(width, height, depth),
      material
    );
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.addContainerDetails(width, height, depth);
  }

  private getRandomColor(): number {
    const colors = [0x1E90FF, 0xDC143C, 0x32CD32, 0xFF8C00, 0xFFD700, 0x4682B4, 0x8B4513, 0x5F9EA0];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  private addContainerDetails(width: number, height: number, depth: number): void {
    const ribMaterial = createIndustrialMetalMaterial(0x333333, 0.6);
    const ribGeo = new THREE.BoxGeometry(0.2, height - 0.2, depth - 0.2);
    
    const leftRib = new THREE.Mesh(ribGeo, ribMaterial);
    leftRib.position.set(-width / 2 + 0.3, 0, 0);
    this.mesh.add(leftRib);

    const rightRib = new THREE.Mesh(ribGeo, ribMaterial);
    rightRib.position.set(width / 2 - 0.3, 0, 0);
    this.mesh.add(rightRib);

    const doorMaterial = createIndustrialMetalMaterial(0x222222, 0.5);
    const doorGeo = new THREE.BoxGeometry(0.1, height - 0.2, depth - 0.2);
    const door = new THREE.Mesh(doorGeo, doorMaterial);
    door.position.set(width / 2, 0, 0);
    this.mesh.add(door);

    const idMaterial = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.2 });
    const idGeo = new THREE.PlaneGeometry(1.5, 0.6);
    const id = new THREE.Mesh(idGeo, idMaterial);
    id.position.set(0, 1.5, -depth / 2 + 0.1);
    this.mesh.add(id);
  }

  public getMesh(): THREE.Mesh {
    return this.mesh;
  }

  public setPosition(x: number, y: number, z: number): void {
    this.mesh.position.set(x, y, z);
  }

  public getPosition(): THREE.Vector3 {
    return this.mesh.position.clone();
  }

  public update(): void {
    this.mesh.position.y += Math.sin(Date.now() * 0.0005) * 0.001;
  }
}
