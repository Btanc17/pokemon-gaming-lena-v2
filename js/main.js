document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("game");

  root.innerHTML = `
    <div id="arena3d" style="
      width:100%;
      height:100vh;
      min-height:500px;
      background:#101827;
      display:flex;
      align-items:center;
      justify-content:center;
      overflow:hidden;
    ">
      <p id="loading" style="color:white;font-family:Arial;">
        CARGANDO POKÉMON GAMING LEÑA...
      </p>
    </div>
  `;

  if (typeof THREE === "undefined") {
    document.getElementById("loading").textContent =
      "No se pudo cargar Three.js. Recarga la página.";
    return;
  }

  const originalInit = Game3D.init;

  Game3D.init = function () {
    const container = document.getElementById("arena3d");

    if (!container) return;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x101827);

    this.camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );

    this.camera.position.set(0, 9, 17);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(container.clientWidth, container.clientHeight);

    container.innerHTML = "";
    container.appendChild(this.renderer.domElement);

    this.createArena();
    this.createLights();
    this.animate();

    window.addEventListener("resize", () => this.resize());

    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
  };

  Game3D.init();

  console.log("Arena 3D iniciada");
});