
window.PokemonGame = {
  catalog: [
    // BRANDON - BICHO
    {id:"scizor",name:"Scizor",type:["Bug","Steel"]},
    {id:"volcarona",name:"Volcarona",type:["Bug","Fire"]},
    {id:"heracross",name:"Heracross",type:["Bug","Fighting"]},
    {id:"galvantula",name:"Galvantula",type:["Bug","Electric"]},
    {id:"ribombee",name:"Ribombee",type:["Bug","Fairy"]},
    {id:"kleavor",name:"Kleavor",type:["Bug","Rock"]},

    // PUCHI - FUEGO
    {id:"arcanine",name:"Arcanine",type:["Fire"]},
    {id:"blaziken",name:"Blaziken",type:["Fire","Fighting"]},
    {id:"infernape",name:"Infernape",type:["Fire","Fighting"]},
    {id:"talonflame",name:"Talonflame",type:["Fire","Flying"]},
    {id:"ceruledge",name:"Ceruledge",type:["Fire","Ghost"]},

    // ROBERTO - VENENO
    {id:"gengar",name:"Gengar",type:["Ghost","Poison"]},
    {id:"toxapex",name:"Toxapex",type:["Poison","Water"]},
    {id:"nidoking",name:"Nidoking",type:["Poison","Ground"]},
    {id:"roserade",name:"Roserade",type:["Grass","Poison"]},
    {id:"dragalge",name:"Dragalge",type:["Poison","Dragon"]},
    {id:"glimmora",name:"Glimmora",type:["Rock","Poison"]},

    // MICHAEL - LUCHA
    {id:"lucario",name:"Lucario",type:["Fighting","Steel"]},
    {id:"machamp",name:"Machamp",type:["Fighting"]},
    {id:"gallade",name:"Gallade",type:["Psychic","Fighting"]},
    {id:"annihilape",name:"Annihilape",type:["Fighting","Ghost"]},
    {id:"hawlucha",name:"Hawlucha",type:["Fighting","Flying"]},
    {id:"kommo-o",name:"Kommo-o",type:["Dragon","Fighting"]},

    // NAY - HADA
    {id:"togekiss",name:"Togekiss",type:["Fairy","Flying"]},
    {id:"gardevoir",name:"Gardevoir",type:["Psychic","Fairy"]},
    {id:"sylveon",name:"Sylveon",type:["Fairy"]},
    {id:"mimikyu",name:"Mimikyu",type:["Ghost","Fairy"]},
    {id:"azumarill",name:"Azumarill",type:["Water","Fairy"]},
    {
      id:"serperior",
      name:"Serperior",
      type:["Grass"],
      special:{
        ability:"Contrary",
        teraType:"Fairy"
      }
    },

    // CARLIN - DRAGÓN
    {id:"dragonite",name:"Dragonite",type:["Dragon","Flying"]},
    {id:"garchomp",name:"Garchomp",type:["Dragon","Ground"]},
    {id:"salamence",name:"Salamence",type:["Dragon","Flying"]},
    {id:"dragapult",name:"Dragapult",type:["Dragon","Ghost"]},
    {id:"hydreigon",name:"Hydreigon",type:["Dark","Dragon"]},
    {id:"baxcalibur",name:"Baxcalibur",type:["Dragon","Ice"]},

    // JORDY - AGUA
    {id:"milotic",name:"Milotic",type:["Water"]},
    {id:"greninja",name:"Greninja",type:["Water","Dark"]},
    {id:"gyarados",name:"Gyarados",type:["Water","Flying"]},
    {id:"swampert",name:"Swampert",type:["Water","Ground"]},
    {id:"kingdra",name:"Kingdra",type:["Water","Dragon"]},
    {id:"dondozo",name:"Dondozo",type:["Water"]},

    // ALBERLIS - SINIESTRO
    {id:"tyranitar",name:"Tyranitar",type:["Rock","Dark"]},
    {id:"umbreon",name:"Umbreon",type:["Dark"]},
    {id:"kingambit",name:"Kingambit",type:["Dark","Steel"]},
    {id:"weavile",name:"Weavile",type:["Dark","Ice"]},
    {id:"darkrai",name:"Darkrai",type:["Dark"]}
  ],

  get(id) {
    if (!id) return null;

    const search = String(id).toLowerCase();

    return this.catalog.find(pokemon =>
      pokemon.id.toLowerCase() === search ||
      pokemon.name.toLowerCase() === search
    ) || null;
  },

  getRandom(count = 6) {
    const available = [...this.catalog];
    const selected = [];

    while (selected.length < count && available.length > 0) {
      const index = Math.floor(Math.random() * available.length);
      selected.push(available.splice(index, 1)[0]);
    }

    return selected.map(pokemon => ({...pokemon}));
  },

  loadModel(id, position, scale = 1) {
    const pokemon = this.get(id);

    if (!pokemon) {
      console.error("Pokémon no encontrado:", id);
      return null;
    }

    if (!window.Game3D || !window.Game3D.loader) {
      console.error("El motor 3D todavía no está preparado.");
      return null;
    }

    const path = `assets/pokemon/${pokemon.id}.glb`;

    window.Game3D.loader.load(
      path,
      gltf => {
        const model = gltf.scene;

        model.position.set(
          position.x || 0,
          position.y || 0,
          position.z || 0
        );

        model.scale.setScalar(scale);
        window.Game3D.scene.add(model);
      },
      undefined,
      error => {
        console.error("No se pudo cargar el modelo:", pokemon.name, error);
      }
    );
  }
};

console.log(
  "Catálogo Pokémon cargado:",
  window.PokemonGame.catalog.length,
  "especies."
);
