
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
    this.scene.background = new THREE.Color(0x8bbbd8);
    this.scene.fog = new THREE.Fog(0x8bbbd8, 65, 150);

    this.camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );

    this.camera.position.set(0, 10, 22);
    this.camera.lookAt(0, 3, -12);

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
    // Plataforma principal
    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(9, 9, 0.5, 64),
      new THREE.MeshStandardMaterial({
        color: 0x315a78,
        roughness: 0.8
      })
    );

    floor.position.y = -0.4;
    this.scene.add(floor);

    // Círculo de combate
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

    this.createStands();
    this.createLandscape();
    this.createMonument();
  },

  createStands() {
    // Gradas elevadas detrás de la arena
    const rows = [
      { z: -10, y: 0.5, width: 25 },
      { z: -14, y: 1.3, width: 29 },
      { z: -18, y: 2.1, width: 33 }
    ];

    rows.forEach((row, index) => {
      const stand = new THREE.Mesh(
        new THREE.BoxGeometry(row.width, 1, 2.5),
        new THREE.MeshStandardMaterial({
          color: index % 2 === 0 ? 0x263f60 : 0x344f72
        })
      );

      stand.position.set(0, row.y, row.z);
      this.scene.add(stand);
    });

    // Público representado por pequeñas figuras
    const colors = [
      0xffd34f,
      0xe94f64,
      0x4da6ff,
      0xffffff,
      0x52c878,
      0xa878e8
    ];

    rows.forEach((row, rowIndex) => {
      for (let i = 0; i < 35; i++) {
        const x = -row.width / 2 + 1 + i * (row.width - 2) / 34;

        const person = new THREE.Mesh(
          new THREE.SphereGeometry(0.16, 8, 8),
          new THREE.MeshStandardMaterial({
            color: colors[(i + rowIndex) % colors.length]
          })
        );

        person.position.set(
          x,
          row.y + 0.7,
          row.z
        );

        this.scene.add(person);
      }
    });
  },

  createLandscape() {
    // Suelo de la ciudad
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(180, 120),
      new THREE.MeshStandardMaterial({
        color: 0x66865a,
        roughness: 1
      })
    );

    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.7, -48);
    this.scene.add(ground);

    // Montañas lejanas
    for (let i = 0; i < 12; i++) {
      const mountain = new THREE.Mesh(
        new THREE.ConeGeometry(
          7 + (i % 3) * 2,
          12 + (i % 4) * 2,
          5
        ),
        new THREE.MeshStandardMaterial({
          color: 0x527b70,
          flatShading: true
        })
      );

      mountain.position.set(
        -65 + i * 12,
        5,
        -65 - (i % 3) * 5
      );

      this.scene.add(mountain);
    }

    // Edificios de Santiago
    for (let i = 0; i < 65; i++) {
      const width = 2 + (i % 3);
      const height = 3 + ((i * 7) % 9);

      const building = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, 2.5),
        new THREE.MeshStandardMaterial({
          color: [
            0xc8b69b,
            0xd9d0bd,
            0xb9c2c7,
            0xd8ad85
          ][i % 4]
        })
      );

      const x = ((i * 13) % 90) - 45;
      const z = -29 - ((i * 7) % 18);

      building.position.set(
        x,
        height / 2 - 0.5,
        z
      );

      this.scene.add(building);
    }
  },

  createMonument() {
    const monument = new THREE.Group();

    const stone = new THREE.MeshStandardMaterial({
      color: 0xe1d7c3,
      roughness: 0.85
    });

    const detail = new THREE.MeshStandardMaterial({
      color: 0xb7a78e,
      roughness: 0.9
    });

    // Base
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(9, 1.5, 7),
      detail
    );

    base.position.y = 0.75;
    monument.add(base);

    // Cuerpo central del monumento
    const tower = new THREE.Mesh(
      new THREE.CylinderGeometry(2.7, 3.4, 15, 16),
      stone
    );

    tower.position.y = 9;
    monument.add(tower);

    // Columnas verticales
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;

      const column = new THREE.Mesh(
        new THREE.CylinderGeometry(0.17, 0.22, 13, 8),
        detail
      );

      column.position.set(
        Math.cos(angle) * 2.85,
        9,
        Math.sin(angle) * 2.85
      );

      monument.add(column);
    }

    // Corona superior
    const roof = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 3.2, 1, 16),
      detail
    );

    roof.position.y = 16.5;
    monument.add(roof);

    // Cúpula
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(2.7, 20, 16),
      stone
    );

    dome.scale.y = 0.65;
    dome.position.y = 17.3;
    monument.add(dome);

    // Punta superior
    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(0.65, 2, 8),
      detail
    );

    tip.position.y = 19.2;
    monument.add(tip);

    monument.position.set(0, -0.5, -48);
    monument.scale.set(1.15, 1.15, 1.15);

    this.scene.add(monument);
  },

  createLights() {
    const ambient = new THREE.AmbientLight(0xffffff, 1.5);
    this.scene.add(ambient);

    const sunlight = new THREE.DirectionalLight(0xffffff, 2);
    sunlight.position.set(5, 15, 8);
    this.scene.add(sunlight);

    // Reflectores del estadio
    for (let i = 0; i < 4; i++) {
      const light = new THREE.PointLight(
        0xffffff,
        35,
        35
      );

      light.position.set(
        i % 2 === 0 ? -12 : 12,
        10,
        i < 2 ? -5 : 5
      );

      this.scene.add(light);
    }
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
