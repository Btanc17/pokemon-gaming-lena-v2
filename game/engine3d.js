
const Game3D = {
  scene: null,
  camera: null,
  renderer: null,
  animationId: null,
  loader: null,
  loadedModels: [],

  init() {
    const container = document.getElementById("arena3d");

    if (!container || typeof THREE === "undefined") {
      console.error("No se encontró el escenario 3D o Three.js.");
      return;
    }

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x050b20);
    this.scene.fog = new THREE.Fog(0x050b20, 100, 190);

    this.camera = new THREE.PerspectiveCamera(
      50,
      container.clientWidth / container.clientHeight,
      0.1,
      400
    );

    this.camera.position.set(0, 19, 38);
    this.camera.lookAt(0, 7, -20);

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

    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.25;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = "";
    container.appendChild(this.renderer.domElement);

    if (typeof GLTFLoader !== "undefined") {
      this.loader = new GLTFLoader();
    } else {
      console.warn("GLTFLoader no está disponible.");
    }

    this.createArena();
    this.createStands();
    this.createLandscape();
    this.createMonument();
    this.createScreens();
    this.createLights();
    this.createStars();

    this.animate();

    window.addEventListener("resize", () => this.resize());
  },

  // =====================================
  // CARGADOR DE MODELOS 3D GLB / GLTF
  // =====================================

  loadModel(path, position, scale = 1, rotationY = 0) {
    if (!this.loader) {
      console.error("GLTFLoader no está disponible.");
      return;
    }

    this.loader.load(
      path,
      (gltf) => {
        const model = gltf.scene;

        model.position.set(
          position.x,
          position.y,
          position.z
        );

        model.scale.setScalar(scale);
        model.rotation.y = rotationY;

        model.traverse((object) => {
          if (object.isMesh) {
            object.castShadow = true;
            object.receiveShadow = true;
          }
        });

        this.scene.add(model);
        this.loadedModels.push(model);

        console.log("Modelo 3D cargado:", path);
      },
      (progress) => {
        if (progress.total > 0) {
          console.log(
            "Cargando modelo:",
            Math.round(progress.loaded / progress.total * 100) + "%"
          );
        }
      },
      (error) => {
        console.error("Error cargando modelo:", path, error);
      }
    );
  },

  // =====================================
  // MATERIALES Y OBJETOS
  // =====================================

  material(color, emissive = 0x000000, intensity = 0) {
    return new THREE.MeshStandardMaterial({
      color,
      roughness: 0.7,
      metalness: 0.2,
      emissive,
      emissiveIntensity: intensity
    });
  },

  addBox(width, height, depth, x, y, z, material) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(width, height, depth),
      material
    );

    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    this.scene.add(mesh);
    return mesh;
  },

  // =====================================
  // ARENA PRINCIPAL
  // =====================================

  createArena() {
    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(10, 10.5, 1.2, 96),
      this.material(0x152c48, 0x071a35, 0.5)
    );

    platform.position.y = -0.6;
    platform.receiveShadow = true;
    this.scene.add(platform);

    const border = new THREE.Mesh(
      new THREE.TorusGeometry(10, 0.18, 12, 120),
      this.material(0xffc94a, 0xffa500, 2)
    );

    border.rotation.x = Math.PI / 2;
    border.position.y = 0;
    this.scene.add(border);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(8.8, 96),
      this.material(0x244765, 0x102a45, 0.4)
    );

    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.02;
    floor.receiveShadow = true;
    this.scene.add(floor);

    const circle = new THREE.Mesh(
      new THREE.TorusGeometry(5, 0.1, 16, 120),
      this.material(0xffd34f, 0xffaa00, 2)
    );

    circle.rotation.x = Math.PI / 2;
    circle.position.y = 0.08;
    this.scene.add(circle);

    const center = new THREE.Mesh(
      new THREE.CircleGeometry(2.5, 64),
      this.material(0x315e80, 0x163e65, 0.7)
    );

    center.rotation.x = -Math.PI / 2;
    center.position.y = 0.07;
    this.scene.add(center);
  },

  // =====================================
  // GRADAS
  // =====================================

  createStands() {
    const rows = [
      { radius: 12, y: 0.8 },
      { radius: 14, y: 1.8 },
      { radius: 16, y: 2.8 },
      { radius: 18, y: 3.8 },
      { radius: 20, y: 4.8 }
    ];

    const seatMaterial = this.material(0x173b65);
    const gold = this.material(0xffc94a, 0xffa500, 1.5);

    rows.forEach((row) => {
      const arc = new THREE.Mesh(
        new THREE.TorusGeometry(
          row.radius,
          0.85,
          8,
          100,
          Math.PI * 1.75
        ),
        seatMaterial
      );

      arc.rotation.x = Math.PI / 2;
      arc.rotation.z = Math.PI * 0.125;
      arc.position.set(0, row.y, -5);
      this.scene.add(arc);

      const lightStrip = new THREE.Mesh(
        new THREE.TorusGeometry(
          row.radius,
          0.055,
          8,
          100,
          Math.PI * 1.75
        ),
        gold
      );

      lightStrip.rotation.x = Math.PI / 2;
      lightStrip.rotation.z = Math.PI * 0.125;
      lightStrip.position.set(0, row.y - 0.7, -5);
      this.scene.add(lightStrip);
    });

    const colors = [
      0xffd34f,
      0xe94f64,
      0x4da6ff,
      0xffffff,
      0x52c878,
      0xa878e8
    ];

    for (let row = 0; row < 5; row++) {
      const radius = 12 + row * 2;
      const y = 1.6 + row;

      for (let i = 0; i < 75; i++) {
        const angle = Math.PI * 0.12 +
          (i / 74) * Math.PI * 1.75;

        const color = colors[(i + row) % colors.length];

        const person = new THREE.Mesh(
          new THREE.SphereGeometry(0.19, 8, 8),
          new THREE.MeshStandardMaterial({
            color,
            emissive: color,
            emissiveIntensity: 0.12
          })
        );

        person.position.set(
          Math.cos(angle) * radius,
          y,
          -5 + Math.sin(angle) * radius
        );

        this.scene.add(person);
      }
    }

    const roof = new THREE.Mesh(
      new THREE.TorusGeometry(21, 0.55, 12, 100, Math.PI * 1.75),
      this.material(0x172b48, 0x0b1933, 0.8)
    );

    roof.rotation.x = Math.PI / 2;
    roof.rotation.z = Math.PI * 0.125;
    roof.position.set(0, 10, -5);
    this.scene.add(roof);

    [-1, 1].forEach(side => {
      for (let i = 0; i < 3; i++) {
        const column = this.addBox(
          0.8,
          11,
          1,
          side * (19 + i),
          5,
          -8 - i * 5,
          this.material(0x1d3555)
        );

        column.rotation.z = side * -0.08;
      }
    });
  },

  // =====================================
  // CIUDAD Y MONTAÑAS
  // =====================================

  createLandscape() {
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(220, 150),
      this.material(0x101e28)
    );

    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -1, -65);
    ground.receiveShadow = true;
    this.scene.add(ground);

    for (let i = 0; i < 16; i++) {
      const mountain = new THREE.Mesh(
        new THREE.ConeGeometry(
          8 + (i % 3) * 3,
          14 + (i % 4) * 3,
          6
        ),
        this.material(0x152b35)
      );

      mountain.position.set(
        -90 + i * 12,
        5,
        -100 - (i % 3) * 6
      );

      this.scene.add(mountain);
    }

    const buildingColors = [
      0x34465a,
      0x435268,
      0x293d50,
      0x4a4c60
    ];

    const windowMaterial = this.material(
      0xffd77a,
      0xffa52b,
      1.8
    );

    for (let i = 0; i < 100; i++) {
      const width = 2 + (i % 3);
      const height = 4 + ((i * 7) % 12);

      const building = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, 3),
        this.material(buildingColors[i % 4])
      );

      const x = ((i * 17) % 110) - 55;
      const z = -39 - ((i * 11) % 34);

      building.position.set(x, height / 2 - 0.5, z);
      building.castShadow = true;
      this.scene.add(building);

      for (let floor = 0; floor < Math.floor(height / 2); floor++) {
        for (let w = 0; w < 2; w++) {
          if ((i + floor + w) % 3 === 0) continue;

          this.addBox(
            0.35,
            0.45,
            0.06,
            x - 0.45 + w * 0.9,
            floor * 2 + 1,
            z + 1.53,
            windowMaterial
          );
        }
      }
    }
  },

  // =====================================
  // MONUMENTO PROVISIONAL
  // =====================================

  createMonument() {
    const monument = new THREE.Group();

    const stone = this.material(0xc8bda9, 0x332819, 0.3);
    const detail = this.material(0x9d8b70);

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(10, 2, 9),
      detail
    );

    base.position.y = 1;
    monument.add(base);

    const tower = new THREE.Mesh(
      new THREE.CylinderGeometry(2.8, 3.5, 15, 16),
      stone
    );

    tower.position.y = 9.5;
    monument.add(tower);

    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;

      const column = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.25, 14, 8),
        detail
      );

      column.position.set(
        Math.cos(angle) * 3,
        9.5,
        Math.sin(angle) * 3
      );

      monument.add(column);
    }

    const ring = new THREE.Mesh(
      new THREE.CylinderGeometry(3.7, 3.7, 0.7, 20),
      detail
    );

    ring.position.y = 16.8;
    monument.add(ring);

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(3, 24, 16),
      stone
    );

    dome.scale.y = 0.7;
    dome.position.y = 17.5;
    monument.add(dome);

    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(0.7, 2.5, 8),
      detail
    );

    tip.position.y = 19.5;
    monument.add(tip);

    monument.position.set(0, -0.5, -93);
    monument.scale.set(1.2, 1.2, 1.2);

    this.scene.add(monument);

    const monumentLight = new THREE.SpotLight(
      0xffd69a,
      180,
      100,
      Math.PI / 5,
      0.5
    );

    monumentLight.position.set(0, 12, -80);
    monumentLight.target.position.set(0, 8, -93);

    this.scene.add(monumentLight);
    this.scene.add(monumentLight.target);
  },

  // =====================================
  // PANTALLAS
  // =====================================

  createScreens() {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 256;

    const ctx = canvas.getContext("2d");

    const gradient = ctx.createLinearGradient(0, 0, 1024, 256);
    gradient.addColorStop(0, "#07152d");
    gradient.addColorStop(0.5, "#123e72");
    gradient.addColorStop(1, "#07152d");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1024, 256);

    ctx.strokeStyle = "#ffd34f";
    ctx.lineWidth = 12;
    ctx.strokeRect(8, 8, 1008, 240);

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "bold 78px Arial";
    ctx.fillText("POKÉMON GAMING LEÑA", 512, 112);

    ctx.fillStyle = "#ffd34f";
    ctx.font = "bold 35px Arial";
    ctx.fillText("OCHO LÍDERES. UN CAMPEÓN.", 512, 180);

    const texture = new THREE.CanvasTexture(canvas);

    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(17, 4.25),
      new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.DoubleSide
      })
    );

    screen.position.set(0, 9, -19);
    this.scene.add(screen);

    [-1, 1].forEach(side => {
      const panel = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 4, 9),
        this.material(0x153b65, 0x087dff, 2)
      );

      panel.position.set(side * 20, 6, -8);
      this.scene.add(panel);
    });
  },

  // =====================================
  // ESTRELLAS
  // =====================================

  createStars() {
    const starGeometry = new THREE.BufferGeometry();
    const positions = [];

    for (let i = 0; i < 500; i++) {
      positions.push(
        (Math.random() - 0.5) * 200,
        25 + Math.random() * 65,
        -30 - Math.random() * 120
      );
    }

    starGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.55,
        sizeAttenuation: true
      })
    );

    this.scene.add(stars);
  },

  // =====================================
  // ILUMINACIÓN
  // =====================================

  createLights() {
    this.scene.add(
      new THREE.AmbientLight(0x7189c2, 0.8)
    );

    const moon = new THREE.DirectionalLight(
      0x8ebaff,
      1.5
    );

    moon.position.set(-30, 50, -30);
    moon.castShadow = true;

    this.scene.add(moon);

    const positions = [
      [-18, 19, 5],
      [18, 19, 5],
      [-18, 19, -17],
      [18, 19, -17]
    ];

    positions.forEach((position, index) => {
      const light = new THREE.SpotLight(
        index % 2 === 0 ? 0x77aaff : 0xffd58a,
        230,
        65,
        Math.PI / 5,
        0.5
      );

      light.position.set(...position);
      light.target.position.set(0, 0, -3);

      this.scene.add(light);
      this.scene.add(light.target);

      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 12, 12),
        this.material(0xffffff, 0xffffff, 3)
      );

      bulb.position.set(...position);
      this.scene.add(bulb);
    });

    const arenaLight = new THREE.PointLight(
      0xffc65a,
      100,
      45
    );

    arenaLight.position.set(0, 12, 0);
    this.scene.add(arenaLight);
  },

  // =====================================
  // AJUSTAR TAMAÑO
  // =====================================

  resize() {
    const container = document.getElementById("arena3d");

    if (!container || !this.renderer) return;

    this.camera.aspect =
      container.clientWidth / container.clientHeight;

    this.camera.updateProjectionMatrix();

    this.renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );
  },

  // =====================================
  // ANIMACIÓN
  // =====================================

  animate() {
    this.animationId = requestAnimationFrame(
      () => this.animate()
    );

    this.renderer.render(this.scene, this.camera);
  }
};
