import * as THREE from 'three';
import { createIndustrialMetalMaterial } from '../utils/materials.js';

export class Ship {
  private mesh: THREE.Group;

  constructor(random: any) {
    this.mesh = new THREE.Group();
    this.mesh.name = 'Ship';
    this.createHull();
    this.createSuperstructure();
    this.createContainers();
    this.mesh.position.set(0, 0, 0);
  }

  private createHull(): void {
    const hullMaterial = createIndustrialMetalMaterial(0x2F4F4F);
    const hullGeometry = new THREE.BoxGeometry(160, 8, 25);
    const hull = new THREE.Mesh(hullGeometry, hullMaterial);
    hull.castShadow = true;
    hull.receiveShadow = true;
    this.mesh.add(hull);
    this.addHullDetails(hullMaterial);
  }

  private addHullDetails(material: THREE.MeshStandardMaterial): void {
    const redStripGeo = new THREE.BoxGeometry(160, 1.5, 24);
    const redStrip = new THREE.Mesh(redStripGeo, createIndustrialMetalMaterial(0x8B0000));
    redStrip.position.set(0, -3.25, 0);
    this.mesh.add(redStrip);

    const bowGeo = new THREE.ConeGeometry(8, 20, 8);
    const bow = new THREE.Mesh(bowGeo, material);
    bow.rotation.x = Math.PI / 2;
    bow.position.set(0, 1, 75);
    bow.scale.set(1, 1, 0.5);
    this.mesh.add(bow);

    const sternGeo = new THREE.BoxGeometry(20, 6, 18);
    const stern = new THREE.Mesh(sternGeo, material);
    stern.position.set(0, 2, -75);
    this.mesh.add(stern);

    for (let i = 0; i < 50; i++) {
      const weldGeo = new THREE.BoxGeometry(1, 0.2, 4);
      const weld = new THREE.Mesh(weldGeo, createIndustrialMetalMaterial(0x888888, 0.6));
      const angle = (Math.random() * Math.PI * 2);
      const radius = 10 + Math.random() * 5;
      weld.position.set(Math.cos(angle) * radius, -3.5, Math.sin(angle) * radius);
      weld.rotation.y = angle + Math.PI / 2;
      this.mesh.add(weld);
    }

    const draftMarkGeo = new THREE.BoxGeometry(1, 0.1, 20);
    const draftMark = new THREE.Mesh(draftMarkGeo, createIndustrialMetalMaterial(0xFFFF00));
    draftMark.position.set(0, -3.9, 0);
    this.mesh.add(draftMark);
  }

  private createSuperstructure(): void {
    const structMaterial = createIndustrialMetalMaterial(0x1E3F5A);
    const cabinGeo = new THREE.BoxGeometry(15, 8, 10);
    const cabin = new THREE.Mesh(cabinGeo, structMaterial);
    cabin.position.set(0, 6, -60);
    cabin.castShadow = true;
    this.mesh.add(cabin);

    const floorMaterial = createIndustrialMetalMaterial(0x3A5F8A);
    for (let i = 1; i <= 3; i++) {
      const floorGeo = new THREE.BoxGeometry(13, 1, 8);
      const floor = new THREE.Mesh(floorGeo, floorMaterial);
      floor.position.set(0, 6 + i * 2, -60);
      cabin.add(floor);
    }

    const windowMaterial = new THREE.MeshStandardMaterial({
      color: 0x87CEEB, roughness: 0.1, metalness: 0.5,
      emissive: 0x112244, emissiveIntensity: 0.3,
    });
    
    for (let i = 0; i < 4; i++) {
      const windowGeo = new THREE.BoxGeometry(1, 1.5, 3);
      const windowMesh = new THREE.Mesh(windowGeo, windowMaterial);
      windowMesh.position.set(-5 + i * 2.5, 7 + i * 2, -59.5);
      cabin.add(windowMesh);
    }

    const chimneyGeo = new THREE.CylinderGeometry(3, 2, 12, 8);
    const chimney = new THREE.Mesh(chimneyGeo, createIndustrialMetalMaterial(0x333333));
    chimney.position.set(0, 10, -50);
    cabin.add(chimney);

    const antennaGeo = new THREE.CylinderGeometry(0.2, 0.2, 8, 4);
    const antenna = new THREE.Mesh(antennaGeo, createIndustrialMetalMaterial(0x777777));
    antenna.position.set(5, 12, -65);
    cabin.add(antenna);

    const radarGeo = new THREE.CylinderGeometry(2, 2, 0.5, 16);
    const radar = new THREE.Mesh(radarGeo, createIndustrialMetalMaterial(0x555555));
    radar.rotation.z = Math.PI / 2;
    radar.position.set(6, 11, -65);
    cabin.add(radar);

    const navLightGeo = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    
    const redLight = new THREE.Mesh(navLightGeo, new THREE.MeshBasicMaterial({ color: 0xFF0000 }));
    redLight.position.set(-6, 9, -65);
    cabin.add(redLight);

    const greenLight = new THREE.Mesh(navLightGeo, new THREE.MeshBasicMaterial({ color: 0x00FF00 }));
    greenLight.position.set(6, 9, -65);
    cabin.add(greenLight);

    const whiteLight = new THREE.Mesh(navLightGeo, new THREE.MeshBasicMaterial({ color: 0xFFFFFF }));
    whiteLight.position.set(0, 9, -67);
    cabin.add(whiteLight);
  }

  private createContainers(): void {
    const positions = [
      { x: -20, z: -10 }, { x: -10, z: -10 }, { x: 0, z: -10 },
      { x: 10, z: -10 }, { x: 20, z: -10 },
    ];

    const colors = [0x1E90FF, 0xDC143C, 0x32CD32, 0xFF8C00, 0xFFD700];

    for (let i = 0; i < positions.length; i++) {
      const container = new THREE.Mesh(
        new THREE.BoxGeometry(6, 2.5, 2.44),
        createIndustrialMetalMaterial(colors[i % colors.length])
      );
      container.position.set(positions[i].x, 4.5, positions[i].z);
      container.castShadow = true;
      this.mesh.add(container);
    }
  }

  public getMesh(): THREE.Group {
    return this.mesh;
  }

  public update(): void {
    this.mesh.position.y = Math.sin(Date.now() * 0.001) * 0.3;
    this.mesh.rotation.z = Math.sin(Date.now() * 0.0008) * 0.02;
  }
}
