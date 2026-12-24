
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

window.THREE = THREE;
window.GLTFLoader = GLTFLoader;

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(
      new Error("No se pudo cargar: " + src)
    );
    document.body.appendChild(script);
  });
}

async function startGame() {
  const root = document.getElementById("game");

  root.innerHTML = `
    <div id="arena3d"></div>
    <div id="game-ui"></div>
  `;

  const arena = document.getElementById("arena3d");
  arena.style.cssText = `
    position:fixed;
    inset:0;
    width:100%;
    height:100%;
    z-index:0;
    overflow:hidden;
    background:#071326;
  `;

  const ui = document.getElementById("game-ui");
  ui.style.cssText = `
    position:fixed;
    inset:0;
    z-index:10;
    overflow:auto;
    pointer-events:auto;
  `;

  try {
    const scripts = [
      "game/engine3d.js",
      "game/leaders.js",
      "game/pokemon.js",
      "game/team.js",
      "game/battle.js",
      "game/screens.js",
      "game/coliseum.js"
    ];

    for (const src of scripts) {
      await loadScript(src);
    }

    if (!window.GameScreens) {
      throw new Error("No se encontró GameScreens.");
    }

    // Primero iniciamos la interfaz.
    window.GameScreens.init();

    // El motor 3D se inicia por separado.
    try {
      if (window.Game3D) {
        window.Game3D.init();
      }
    } catch (error3D) {
      console.error("Error del escenario 3D:", error3D);
    }

    console.log("Interfaz de Pokémon Gaming Leña iniciada.");

  } catch (error) {
    console.error("Error al iniciar:", error);

    ui.innerHTML = `
      <div style="color:white;padding:30px">
        <h2>ERROR AL INICIAR EL JUEGO</h2>
        <p>${error.message}</p>
      </div>
    `;
  }
}

startGame();
