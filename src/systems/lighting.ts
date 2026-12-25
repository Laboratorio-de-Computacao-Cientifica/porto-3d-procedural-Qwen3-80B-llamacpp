import * as THREE from 'three';

export class IndustrialLighting {
  private scene: THREE.Scene;
  private ambientLight: THREE.AmbientLight;
  private directionalLight: THREE.DirectionalLight;
  private dockLight1: THREE.SpotLight;
  private dockLight2: THREE.SpotLight;
  private craneLight: THREE.PointLight;
  private shipLight: THREE.PointLight;

  constructor(scene: THREE.Scene) {
    this.scene = scene;

    this.ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    this.scene.add(this.ambientLight);

    this.directionalLight = new THREE.DirectionalLight(0xFFFFFF, 0.8);
    this.directionalLight.position.set(50, 80, 50);
    this.directionalLight.castShadow = true;
    this.directionalLight.shadow.mapSize.width = 2048;
    this.directionalLight.shadow.mapSize.height = 2048;
    this.directionalLight.shadow.camera.near = 0.5;
    this.directionalLight.shadow.camera.far = 200;
    this.directionalLight.shadow.camera.left = -100;
    this.directionalLight.shadow.camera.right = 100;
    this.directionalLight.shadow.camera.top = 100;
    this.directionalLight.shadow.camera.bottom = -100;
    this.scene.add(this.directionalLight);

    this.dockLight1 = new THREE.SpotLight(0xFFFFCC, 500, 80, Math.PI / 6, 0.5, 1);
    this.dockLight1.position.set(-40, 12, -40);
    this.dockLight1.target.position.set(-40, 0, -40);
    this.scene.add(this.dockLight1);
    this.scene.add(this.dockLight1.target);

    this.dockLight2 = new THREE.SpotLight(0xFFFFCC, 500, 80, Math.PI / 6, 0.5, 1);
    this.dockLight2.position.set(40, 12, -40);
    this.dockLight2.target.position.set(40, 0, -40);
    this.scene.add(this.dockLight2);
    this.scene.add(this.dockLight2.target);

    this.craneLight = new THREE.PointLight(0xFFFFCC, 200, 40);
    this.craneLight.position.set(0, 60, 0);
    this.scene.add(this.craneLight);

    this.shipLight = new THREE.PointLight(0xFFFFCC, 100, 50);
    this.shipLight.position.set(0, 10, 0);
    this.scene.add(this.shipLight);

    const emergencyLight = new THREE.PointLight(0xFF0000, 50, 30);
    emergencyLight.position.set(0, 58, 0);
    this.scene.add(emergencyLight);
  }

  public setDayTime(time: number): void {
    const hour = time % 24;
    const dayFactor = Math.max(0, Math.sin((hour - 6) / 24 * Math.PI * 2));
    
    if (dayFactor < 0.2) {
      this.scene.background = new THREE.Color(0x000022);
      this.scene.fog.color = new THREE.Color(0x000022);
    } else {
      this.scene.background = new THREE.Color(0x87CEEB);
      this.scene.fog.color = new THREE.Color(0x87CEEB);
    }

    this.directionalLight.intensity = dayFactor * 0.8 + 0.2;
    
    const sunAngle = (hour - 6) / 24 * Math.PI * 2;
    this.directionalLight.position.set(
      50 * Math.cos(sunAngle),
      80 * Math.sin(sunAngle),
      50
    );
  }

  public update(time: number): void {
    this.setDayTime(time);
  }

  public getDirectionalLight(): THREE.DirectionalLight {
    return this.directionalLight;
  }

  public getDockLight1(): THREE.SpotLight {
    return this.dockLight1;
  }

  public getDockLight2(): THREE.SpotLight {
    return this.dockLight2;
  }
}
