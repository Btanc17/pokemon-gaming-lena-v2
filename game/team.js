
window.TeamSystem = {
  team: [],
  changesLeft: 3,
  teamSize: 3,

  generate() {
    if (!window.PokemonGame) {
      console.error("No se encontró el catálogo Pokémon.");
      return [];
    }

    this.team = PokemonGame.getRandom(this.teamSize);
    this.changesLeft = 3;

    console.log("Equipo generado:", this.team);
    return this.team;
  },

  changeTeam() {
    if (this.changesLeft <= 0) {
      console.log("Ya utilizaste tus tres oportunidades.");
      return this.team;
    }

    this.team = PokemonGame.getRandom(this.teamSize);
    this.changesLeft--;

    console.log("Nuevo equipo:", this.team);
    console.log("Cambios restantes:", this.changesLeft);

    return this.team;
  },

  getTeam() {
    return this.team;
  },

  getChangesLeft() {
    return this.changesLeft;
  },

  selectPokemon(id) {
    return this.team.find(pokemon => pokemon.id === id) || null;
  }
};

TeamSystem.generate();

console.log("Sistema de equipos preparado.");
