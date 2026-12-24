
const Game3D = {
  scene: null,
  camera: null,
  renderer: null,
  animationId: null,

  init() {
    const container = document.getElementById("game");

    if (!container || typeof THREE === "undefined") {
      console.error("No se pudo iniciar el motor 3D.");
      return;
    }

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

    this.renderer = new THREE.WebGLRenderer({
      antialias: true
    });

    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    this.renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );

    container.innerHTML = "";
    container.appendChild(this.renderer.domElement);

    this.createArena();
    this.createLights();
    this.animate();

    window.addEventListener("resize", () => this.resize());
  },

  createArena() {
    const floorGeometry = new THREE.CylinderGeometry(
      9, 9, 0.5, 64
    );

    const floorMaterial = new THREE.MeshStandardMaterial({
      color: 0x315a78,
      roughness: 0.8
    });

    const floor = new THREE.Mesh(
      floorGeometry,
      floorMaterial
    );

    floor.position.y = -0.4;
    this.scene.add(floor);

    const circle = new THREE.Mesh(
      new THREE.TorusGeometry(5, 0.09, 12, 100),
      new THREE.MeshStandardMaterial({
        color: 0xffd34f,
        emissive: 0x805000
      })
    );

    circle.rotation.x = Math.PI / 2;
    circle.position.y = -0.12;
    this.scene.add(circle);

    const center = new THREE.Mesh(
      new THREE.CircleGeometry(2.5, 64),
      new THREE.MeshStandardMaterial({
        color: 0x426d8b
      })
    );

    center.rotation.x = -Math.PI / 2;
    center.position.y = -0.13;
    this.scene.add(center);
  },

  createLights() {
    const ambient = new THREE.AmbientLight(0xffffff, 1.5);
    this.scene.add(ambient);

    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(5, 12, 8);
    this.scene.add(light);
  },

  resize() {
    const container = document.getElementById("game");

    if (!container || !this.renderer) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);
  },

  animate() {
    this.animationId = requestAnimationFrame(
      () => this.animate()
    );

    this.renderer.render(this.scene, this.camera);
  }
};
