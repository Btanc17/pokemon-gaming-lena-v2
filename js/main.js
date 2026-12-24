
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
    <div id="arena3d" style="
      width:100%;
      height:100vh;
      min-height:500px;
      overflow:hidden;
      background:#050b20;
    ">
      <p style="color:white;text-align:center;padding:40px">
        CARGANDO POKÉMON GAMING LEÑA...
      </p>
    </div>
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

    if (typeof Game3D === "undefined") {
      throw new Error("No se encontró Game3D");
    }

    Game3D.init();

    console.log("Pokémon Gaming Leña iniciado correctamente");

  } catch (error) {
    console.error(error);

    root.innerHTML = `
      <p style="color:white;padding:30px">
        Error al iniciar el juego. Revisa la consola.
      </p>
    `;
  }
}

startGame();
