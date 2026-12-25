import * as THREE from 'three';
import { createWaterMaterial } from '../utils/materials.js';

export class Water {
  private mesh: THREE.Mesh;

  constructor(random: any) {
    const material = createWaterMaterial(0x006994, 0.8);
    this.mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(300, 200),
      material
    );
    this.mesh.rotation.x = -Math.PI / 2;
    this.mesh.position.set(0, -2, -80);
    this.mesh.receiveShadow = true;
  }

  public getMesh(): THREE.Mesh {
    return this.mesh;
  }

  public update(): void {
    const positions = this.mesh.geometry.attributes.position.array;
    const vertexCount = positions.length / 3;
    
    for (let i = 0; i < vertexCount; i++) {
      const x = positions[i * 3];
      const z = positions[i * 3 + 2];
      const wave1 = Math.sin(x * 0.1 + Date.now() * 0.0005) * 0.5;
      const wave2 = Math.sin(z * 0.08 + Date.now() * 0.0004) * 0.3;
      const wave3 = Math.sin((x + z) * 0.05 + Date.now() * 0.0006) * 0.2;
      positions[i * 3 + 1] = wave1 + wave2 + wave3;
    }
    
    this.mesh.geometry.attributes.position.needsUpdate = true;
    this.mesh.geometry.computeVertexNormals();
  }
}
