import { SceneBuilder } from './core/sceneBuilder.js';

// Inicialização após o carregamento do DOM
document.addEventListener('DOMContentLoaded', () => {
  const sceneBuilder = new SceneBuilder();
  
  // Adicionar renderer ao DOM
  document.body.appendChild(sceneBuilder.getRenderer().domElement);
  
  // Handle resize
  window.addEventListener('resize', () => {
    sceneBuilder.resize(window.innerWidth, window.innerHeight);
  });
  
  // Loop de animação
  const animate = (time: number) => {
    requestAnimationFrame(animate);
    sceneBuilder.animate(time);
  };
  
  animate(0);
});

export {};
