
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

window.THREE = THREE;
window.GLTFLoader = GLTFLoader;

document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("game");

  root.innerHTML = `
    <div id="arena3d" style="
      width:100%;
      height:100vh;
      min-height:500px;
      overflow:hidden;
      background:#050b20;
    ">
      <p style="
        color:white;
        text-align:center;
        padding:40px;
        font-family:Arial;
      ">
        CARGANDO POKÉMON GAMING LEÑA...
      </p>
    </div>
  `;

  if (typeof Game3D === "undefined") {
    root.innerHTML = `
      <p style="color:white;padding:30px">
        No se encontró el motor 3D.
      </p>
    `;
    return;
  }

  Game3D.init();

  console.log("Pokémon Gaming Leña: motor 3D iniciado");
});
