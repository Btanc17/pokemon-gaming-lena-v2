
document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("game");

  root.innerHTML = `
    <div id="arena3d" style="
      width:100%;
      height:100vh;
      min-height:500px;
      overflow:hidden;
      background:#8bbbd8;
    ">
      <p style="color:white;text-align:center;padding:40px;font-family:Arial">
        CARGANDO POKÉMON GAMING LEÑA...
      </p>
    </div>
  `;

  if (typeof THREE === "undefined") {
    root.innerHTML = "No se pudo cargar Three.js.";
    return;
  }

  if (typeof Game3D === "undefined") {
    root.innerHTML = "No se encontró el motor 3D.";
    return;
  }

  Game3D.init();

  console.log("Pokémon Gaming Leña: escenario iniciado");
});
