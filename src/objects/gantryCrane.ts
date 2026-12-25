import * as THREE from 'three';
import { createIndustrialMetalMaterial } from '../utils/materials.js';

export class GantryCrane {
  private mesh: THREE.Group;
  private trolley!: THREE.Mesh;
  private spreader!: THREE.Mesh;
  private cables: THREE.Line[] = [];
  private trolleyPosition: number = 0;
  private spreaderHeight: number = 10;
  private state: 'idle' | 'moving' | 'lifting' | 'lowering' = 'idle';
  private targetTrolley: number = 0;

  constructor(random: any) {
    this.mesh = new THREE.Group();
    this.mesh.name = 'GantryCrane';

    this.createStructure();
    this.createTrolley();
    this.createSpreader();
    this.createCables();
    this.mesh.position.set(0, 0, 20);
  }

  private createStructure(): void {
    const metalMaterial = createIndustrialMetalMaterial(0xFFD700, 0.3);
    const blackMaterial = createIndustrialMetalMaterial(0x111111, 0.4);

    const legGeo = new THREE.BoxGeometry(3, 60, 3);
    
    const leg1 = new THREE.Mesh(legGeo, metalMaterial);
    leg1.position.set(-25, 25, 0);
    this.mesh.add(leg1);

    const leg2 = new THREE.Mesh(legGeo, metalMaterial);
    leg2.position.set(25, 25, 0);
    this.mesh.add(leg2);

    const connectorGeo = new THREE.BoxGeometry(50, 2, 2);
    const connector1 = new THREE.Mesh(connectorGeo, blackMaterial);
    connector1.position.set(0, 10, 0);
    this.mesh.add(connector1);

    const connector2 = new THREE.Mesh(connectorGeo, blackMaterial);
    connector2.position.set(0, 30, 0);
    this.mesh.add(connector2);

    const girderGeo = new THREE.BoxGeometry(60, 4, 4);
    const girder = new THREE.Mesh(girderGeo, metalMaterial);
    girder.position.set(0, 55, 0);
    this.mesh.add(girder);

    const cabinGeo = new THREE.BoxGeometry(4, 4, 3);
    const cabinMaterial = createIndustrialMetalMaterial(0x336699);
    const cabin = new THREE.Mesh(cabinGeo, cabinMaterial);
    cabin.position.set(0, 53, -2);
    this.mesh.add(cabin);

    const lightGeo = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    const redLight = new THREE.Mesh(lightGeo, new THREE.MeshBasicMaterial({ color: 0xFF0000 }));
    redLight.position.set(0, 57, 0);
    this.mesh.add(redLight);
  }

  private createTrolley(): void {
    const metalMaterial = createIndustrialMetalMaterial(0xFFD700);
    
    this.trolley = new THREE.Mesh(
      new THREE.BoxGeometry(6, 2, 3),
      metalMaterial
    );
    this.trolley.position.set(0, 53, 0);
    this.trolley.castShadow = true;
    this.mesh.add(this.trolley);

    const wheelGeo = new THREE.CylinderGeometry(1, 1, 0.5, 16);
    wheelGeo.rotateZ(Math.PI / 2);
    
    const wheel1 = new THREE.Mesh(wheelGeo, createIndustrialMetalMaterial(0x333333));
    wheel1.position.set(-2.5, -1, 0);
    this.trolley.add(wheel1);

    const wheel2 = new THREE.Mesh(wheelGeo, createIndustrialMetalMaterial(0x333333));
    wheel2.position.set(2.5, -1, 0);
    this.trolley.add(wheel2);
  }

  private createSpreader(): void {
    const metalMaterial = createIndustrialMetalMaterial(0xFFD700);
    
    this.spreader = new THREE.Mesh(
      new THREE.BoxGeometry(6.2, 1, 2.5),
      metalMaterial
    );
    this.spreader.position.set(0, 10, 0);
    this.spreader.castShadow = true;
    this.mesh.add(this.spreader);

    const barGeo = new THREE.BoxGeometry(6.4, 0.3, 0.3);
    
    const bar1 = new THREE.Mesh(barGeo, createIndustrialMetalMaterial(0x333333, 0.6));
    bar1.position.set(0, -0.5, -1);
    this.spreader.add(bar1);

    const bar2 = new THREE.Mesh(barGeo, createIndustrialMetalMaterial(0x333333, 0.6));
    bar2.position.set(0, -0.5, 1);
    this.spreader.add(bar2);
  }

  private createCables(): void {
    const leftCable = this.createCableLine(0, 53, -1.5, 0, 10, -1.5);
    this.mesh.add(leftCable);
    this.cables.push(leftCable);

    const rightCable = this.createCableLine(0, 53, 1.5, 0, 10, 1.5);
    this.mesh.add(rightCable);
    this.cables.push(rightCable);
  }

  private createCableLine(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number): THREE.Line {
    const points = [];
    const segments = 10;
    
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const x = x1 + (x2 - x1) * t;
      const y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 2;
      const z = z1 + (z2 - z1) * t;
      points.push(new THREE.Vector3(x, y, z));
    }

    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({ color: 0x333333 });
    return new THREE.Line(geometry, material);
  }

  public getMesh(): THREE.Group {
    return this.mesh;
  }

  public update(): void {
    switch (this.state) {
      case 'moving':
        this.moveTrolley();
        break;
      case 'lifting':
        this.liftSpreader();
        break;
      case 'lowering':
        this.lowerSpreader();
        break;
      case 'idle':
        this.checkForNewTask();
        break;
    }
    this.updateCables();
  }

  private moveTrolley(): void {
    const direction = this.targetTrolley > this.trolleyPosition ? 1 : -1;
    this.trolleyPosition += direction * 0.1;
    
    if (Math.abs(this.trolleyPosition - this.targetTrolley) < 0.1) {
      this.trolleyPosition = this.targetTrolley;
      this.state = 'lifting';
    }
    this.trolley.position.x = this.trolleyPosition;
  }

  private liftSpreader(): void {
    this.spreaderHeight += 0.1;
    if (this.spreaderHeight >= 50) {
      this.spreaderHeight = 50;
      this.state = 'idle';
    }
  }

  private lowerSpreader(): void {
    this.spreaderHeight -= 0.1;
    if (this.spreaderHeight <= 10) {
      this.spreaderHeight = 10;
      this.state = 'idle';
    }
  }

  private updateCables(): void {
    for (let i = 0; i < this.cables.length; i++) {
      const cable = this.cables[i];
      const positions = cable.geometry.attributes.position.array;
      
      const x1 = 0;
      const y1 = 53;
      const z1 = i === 0 ? -1.5 : 1.5;
      const x2 = this.trolleyPosition;
      const y2 = this.spreaderHeight;
      const z2 = z1;
      
      const segments = 10;
      for (let j = 0; j <= segments; j++) {
        const t = j / segments;
        const x = x1 + (x2 - x1) * t;
        const y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * (2 + this.spreaderHeight * 0.1);
        const z = z1 + (z2 - z1) * t;
        positions[j * 3] = x;
        positions[j * 3 + 1] = y;
        positions[j * 3 + 2] = z;
      }
      cable.geometry.attributes.position.needsUpdate = true;
    }
  }

  private checkForNewTask(): void {
    if (Math.random() < 0.01) {
      this.targetTrolley = (Math.random() - 0.5) * 40;
      this.state = 'moving';
    }
  }
}
