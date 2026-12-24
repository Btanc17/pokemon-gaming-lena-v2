
window.LeaderSystem = {
  leaders: [
    {
      id: "brandon",
      name: "BRANDON",
      type: "BICHO",
      pokemon: [
        "Scizor", "Volcarona", "Heracross",
        "Galvantula", "Ribombee", "Kleavor"
      ]
    },
    {
      id: "puchi",
      name: "PUCHI",
      type: "FUEGO",
      pokemon: [
        "Arcanine", "Blaziken", "Volcarona",
        "Infernape", "Talonflame", "Ceruledge"
      ]
    },
    {
      id: "roberto",
      name: "ROBERTO",
      type: "VENENO",
      pokemon: [
        "Gengar", "Toxapex", "Nidoking",
        "Roserade", "Dragalge", "Glimmora"
      ]
    },
    {
      id: "michael",
      name: "MICHAEL",
      type: "LUCHA",
      pokemon: [
        "Lucario", "Machamp", "Gallade",
        "Annihilape", "Hawlucha", "Kommo-o"
      ]
    },
    {
      id: "nay",
      name: "NAY",
      type: "HADA",
      pokemon: [
        "Togekiss", "Gardevoir", "Sylveon",
        "Mimikyu", "Azumarill", "Serperior"
      ],
      special: {
        pokemon: "Serperior",
        teraType: "HADA",
        ability: "Contrary"
      }
    },
    {
      id: "carlin",
      name: "CARLIN",
      type: "DRAGÓN",
      pokemon: [
        "Dragonite", "Garchomp", "Salamence",
        "Dragapult", "Hydreigon", "Baxcalibur"
      ]
    },
    {
      id: "jordy",
      name: "JORDY",
      type: "AGUA",
      pokemon: [
        "Milotic", "Greninja", "Gyarados",
        "Swampert", "Kingdra", "Dondozo"
      ]
    },
    {
      id: "alberlis",
      name: "ALBERLIS",
      type: "SINIESTRO",
      pokemon: [
        "Tyranitar", "Umbreon", "Kingambit",
        "Hydreigon", "Weavile", "Darkrai"
      ]
    }
  ],

  getLeader(id) {
    return this.leaders.find(leader => leader.id === id) || null;
  },

  getAll() {
    return this.leaders;
  }
};

console.log("Los ocho líderes oficiales están registrados.");
