
window.Game3D = {
  scene: null,
  camera: null,
  renderer: null,
  animationId: null,
  loader: null,
  stadium: null,

  init() {
    const container = document.getElementById("arena3d");

    if (!container || !window.THREE || !window.GLTFLoader) {
      console.error("Falta el escenario, Three.js o GLTFLoader.");
      return;
    }

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x071326);
    this.scene.fog = new THREE.Fog(0x071326, 65, 180);

    this.camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / container.clientHeight,
      0.1,
      500
    );

    this.camera.position.set(0, 24, 48);
    this.camera.lookAt(0, 5, 0);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance"
    });

    this.renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );

    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.5)
    );

    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    container.innerHTML = "";
    container.appendChild(this.renderer.domElement);

    this.loader = new GLTFLoader();

    this.createLights();
    this.loadStadium();

    window.addEventListener("resize", () => this.resize());

    this.animate();
  },

  createLights() {
    const ambient = new THREE.HemisphereLight(
      0xc9e4ff,
      0x172033,
      2.1
    );

    this.scene.add(ambient);

    const mainLight = new THREE.DirectionalLight(0xffffff, 3);
    mainLight.position.set(25, 45, 20);
    mainLight.castShadow = true;
    this.scene.add(mainLight);

    const blueLight = new THREE.PointLight(0x168cff, 90, 100);
    blueLight.position.set(-35, 15, 0);
    this.scene.add(blueLight);

    const redLight = new THREE.PointLight(0xff315a, 90, 100);
    redLight.position.set(35, 15, 0);
    this.scene.add(redLight);
  },

  loadStadium() {
    this.loader.load(
      "football-stadium.glb",

      (gltf) => {
        this.stadium = gltf.scene;

        const box = new THREE.Box3().setFromObject(this.stadium);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        const maxDimension = Math.max(size.x, size.y, size.z);
        const scale = 52 / maxDimension;

        this.stadium.scale.setScalar(scale);

        this.stadium.position.set(
          -center.x * scale,
          -box.min.y * scale,
          -center.z * scale
        );

        this.stadium.traverse((object) => {
          if (object.isMesh) {
            object.castShadow = true;
            object.receiveShadow = true;

            if (object.material) {
              object.material.side = THREE.DoubleSide;
            }
          }
        });

        this.scene.add(this.stadium);

        console.log("Estadio 3D cargado correctamente.");
      },

      undefined,

      (error) => {
        console.error("No se pudo cargar football-stadium.glb:", error);
      }
    );
  },

  resize() {
    const container = document.getElementById("arena3d");

    if (!container || !this.camera || !this.renderer) return;

    this.camera.aspect =
      container.clientWidth / container.clientHeight;

    this.camera.updateProjectionMatrix();

    this.renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );
  },

  animate() {
    this.animationId = requestAnimationFrame(
      () => this.animate()
    );

    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }
};
