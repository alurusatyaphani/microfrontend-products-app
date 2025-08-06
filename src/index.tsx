// DO NOT IMPORT React or App here directly
import('./bootstrap').then(({ mount }) => {
  const devRoot = document.getElementById('root');
  if (devRoot) {
    mount(devRoot);
  }
});
