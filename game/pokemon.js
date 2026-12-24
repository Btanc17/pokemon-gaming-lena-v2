
window.PokemonGame = {
  catalog: [
    {
      id: "pikachu",
      name: "Pikachu",
      type: ["Electric"],
      model: "assets/pokemon/pikachu.glb"
    },
    {
      id: "charizard",
      name: "Charizard",
      type: ["Fire", "Flying"],
      model: "assets/pokemon/charizard.glb"
    },
    {
      id: "lucario",
      name: "Lucario",
      type: ["Fighting", "Steel"],
      model: "assets/pokemon/lucario.glb"
    },
    {
      id: "greninja",
      name: "Greninja",
      type: ["Water", "Dark"],
      model: "assets/pokemon/greninja.glb"
    },
    {
      id: "garchomp",
      name: "Garchomp",
      type: ["Dragon", "Ground"],
      model: "assets/pokemon/garchomp.glb"
    },
    {
      id: "metagross",
      name: "Metagross",
      type: ["Steel", "Psychic"],
      model: "assets/pokemon/metagross.glb"
    },
    {
      id: "serperior",
      name: "Serperior",
      type: ["Grass"],
      special: {
        teraType: "Fairy",
        trainer: "Nay"
      },
      model: "assets/pokemon/serperior.glb"
    }
  ],

  get(id) {
    return this.catalog.find(p => p.id === id) || null;
  },

  getRandom(count = 3) {
    const pool = [...this.catalog];
    const result = [];

    while (result.length < count && pool.length) {
      const index = Math.floor(Math.random() * pool.length);
      result.push(pool.splice(index, 1)[0]);
    }

    return result;
  },

  loadModel(id, position, scale = 1) {
    return new Promise((resolve, reject) => {
      const pokemon = this.get(id);

      if (!pokemon) {
        reject(new Error("Pokémon no encontrado: " + id));
        return;
      }

      if (!window.Game3D || !window.Game3D.loader) {
        reject(new Error("El motor 3D todavía no está preparado."));
        return;
      }

      window.Game3D.loader.load(
        pokemon.model,
        gltf => {
          const model = gltf.scene;

          model.position.set(
            position.x || 0,
            position.y || 0,
            position.z || 0
          );

          model.scale.setScalar(scale);

          model.traverse(object => {
            if (object.isMesh) {
              object.castShadow = true;
              object.receiveShadow = true;
            }
          });

          window.Game3D.scene.add(model);
          resolve(model);
        },
        undefined,
        error => reject(error)
      );
    });
  }
};

console.log("Catálogo Pokémon Gaming Leña preparado.");
