
const BattleSystem = {
  playerTeam: [],
  enemyTeam: [],
  activePlayer: 0,
  activeEnemy: 0,
  finished: false,

  start(playerTeam, leader) {
    this.playerTeam = playerTeam;
    this.enemyTeam = leader.pokemon.map(name => ({
      name,
      hp: 100,
      maxHp: 100,
      attack: 22,
      defense: 18,
      speed: 20
    }));

    this.activePlayer = 0;
    this.activeEnemy = 0;
    this.finished = false;

    return this.getState();
  },

  getState() {
    return {
      player: this.playerTeam[this.activePlayer],
      enemy: this.enemyTeam[this.activeEnemy],
      finished: this.finished
    };
  },

  attack() {
    if (this.finished) return this.getState();

    const player = this.playerTeam[this.activePlayer];
    const enemy = this.enemyTeam[this.activeEnemy];

    if (!player || !enemy) return this.getState();

    const damage = Math.max(
      5,
      player.attack - Math.floor(enemy.defense / 2)
    );

    enemy.hp = Math.max(0, enemy.hp - damage);

    if (enemy.hp === 0) {
      this.activeEnemy++;

      if (this.activeEnemy >= this.enemyTeam.length) {
        this.finished = true;
        return { ...this.getState(), result: "victory" };
      }

      return { ...this.getState(), message: "¡El rival envía otro Pokémon!" };
    }

    player.hp = Math.max(
      0,
      player.hp - Math.max(5, enemy.attack - Math.floor(player.defense / 2))
    );

    if (player.hp === 0) {
      this.activePlayer++;

      if (this.activePlayer >= this.playerTeam.length) {
        this.finished = true;
        return { ...this.getState(), result: "defeat" };
      }
    }

    return this.getState();
  },

  switchPokemon(index) {
    if (
      this.finished ||
      !this.playerTeam[index] ||
      this.playerTeam[index].hp <= 0
    ) {
      return false;
    }

    this.activePlayer = index;
    return this.getState();
  }
};
