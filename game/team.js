
const TeamSystem = {
  team: [],
  changes: 3,

  generate() {
    const pool = [...PokemonDatabase];
    this.team = [];

    for (let i = 0; i < 6; i++) {
      const index = Math.floor(Math.random() * pool.length);
      const pokemon = pool.splice(index, 1)[0];

      this.team.push({
        ...pokemon,
        hp: 100,
        maxHp: 100,
        attack: 20,
        defense: 15,
        speed: 20
      });
    }

    return this.team;
  },

  reroll() {
    if (this.changes <= 0) {
      return false;
    }

    this.changes--;
    this.generate();

    return true;
  },

  confirm() {
    return this.team.length === 6;
  },

  reset() {
    this.team = [];
    this.changes = 3;
  }
};
