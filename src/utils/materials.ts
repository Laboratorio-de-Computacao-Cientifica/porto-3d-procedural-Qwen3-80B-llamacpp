import * as THREE from 'three';

/**
 * Cria um material metálico industrial com textura procedural
 */
export function createIndustrialMetalMaterial(color: number, roughness: number = 0.4): THREE.MeshStandardMaterial {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  
  if (ctx) {
    // Fundo
    ctx.fillStyle = new THREE.Color(color).getStyle();
    ctx.fillRect(0, 0, 256, 256);
    
    // Ruído metálico
    for (let i = 0; i < 1000; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const size = Math.random() * 3;
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.15})`;
      ctx.fillRect(x, y, size, size);
    }
    
    // Riscos
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const length = Math.random() * 40;
      const angle = Math.random() * Math.PI * 2;
      ctx.strokeStyle = `rgba(0, 0, 0, ${Math.random() * 0.2})`;
      ctx.lineWidth = 1 + Math.random() * 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;

  return new THREE.MeshStandardMaterial({
    map: texture,
    color: color,
    roughness: roughness,
    metalness: 0.7,
  });
}

/**
 * Cria material de concreto industrial
 */
export function createConcreteMaterial(color: number): THREE.MeshStandardMaterial {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  
  if (ctx) {
    ctx.fillStyle = new THREE.Color(color).getStyle();
    ctx.fillRect(0, 0, 256, 256);
    
    // Ruído de concreto
    for (let i = 0; i < 2000; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const size = Math.random() * 4;
      const gray = 0.8 + Math.random() * 0.4;
      ctx.fillStyle = `rgba(${gray * 255}, ${gray * 255}, ${gray * 255}, ${Math.random() * 0.2})`;
      ctx.fillRect(x, y, size, size);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;

  return new THREE.MeshStandardMaterial({
    map: texture,
    color: color,
    roughness: 0.8,
    metalness: 0.1,
  });
}

/**
 * Cria material de água com reflexos
 */
export function createWaterMaterial(color: number, opacity: number = 0.8): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: color,
    roughness: 0.1,
    metalness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    opacity: opacity,
    transparent: true,
    transmission: 0.9,
  });
}
