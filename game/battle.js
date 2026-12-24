
window.BattleSystem = {
  active: false,
  turn: "player",
  playerTeam: [],
  enemyTeam: [],
  playerIndex: 0,
  enemyIndex: 0,
  log: [],
  winner: null,

  typeChart: {
    Fire: { Grass: 2, Water: 0.5, Fire: 0.5, Ice: 2, Steel: 2 },
    Water: { Fire: 2, Ground: 2, Rock: 2, Grass: 0.5 },
    Grass: { Water: 2, Ground: 2, Rock: 2, Fire: 0.5 },
    Electric: { Water: 2, Flying: 2, Ground: 0 },
    Ground: { Electric: 2, Fire: 2, Poison: 2, Flying: 0 },
    Fighting: { Normal: 2, Rock: 2, Steel: 2, Ice: 2, Dark: 2, Ghost: 0 },
    Psychic: { Fighting: 2, Poison: 2, Dark: 0 },
    Dragon: { Dragon: 2, Steel: 0.5, Fairy: 0 },
    Fairy: { Fighting: 2, Dragon: 2, Dark: 2, Fire: 0.5, Poison: 0.5, Steel: 0.5 },
    Steel: { Rock: 2, Ice: 2, Fairy: 2, Fire: 0.5, Water: 0.5, Electric: 0.5 }
  },

  moves: {
    pikachu: [
      { name: "Thunderbolt", type: "Electric", power: 90, accuracy: 100 },
      { name: "Quick Attack", type: "Normal", power: 40, accuracy: 100 },
      { name: "Iron Tail", type: "Steel", power: 100, accuracy: 75 },
      { name: "Electro Ball", type: "Electric", power: 80, accuracy: 100 }
    ],
    charizard: [
      { name: "Flamethrower", type: "Fire", power: 90, accuracy: 100 },
      { name: "Air Slash", type: "Flying", power: 75, accuracy: 95 },
      { name: "Dragon Claw", type: "Dragon", power: 80, accuracy: 100 },
      { name: "Earthquake", type: "Ground", power: 100, accuracy: 100 }
    ],
    lucario: [
      { name: "Aura Sphere", type: "Fighting", power: 80, accuracy: 100 },
      { name: "Flash Cannon", type: "Steel", power: 80, accuracy: 100 },
      { name: "Extreme Speed", type: "Normal", power: 80, accuracy: 100 },
      { name: "Shadow Ball", type: "Ghost", power: 80, accuracy: 100 }
    ],
    greninja: [
      { name: "Hydro Pump", type: "Water", power: 110, accuracy: 80 },
      { name: "Dark Pulse", type: "Dark", power: 80, accuracy: 100 },
      { name: "Ice Beam", type: "Ice", power: 90, accuracy: 100 },
      { name: "Water Shuriken", type: "Water", power: 60, accuracy: 100 }
    ],
    garchomp: [
      { name: "Earthquake", type: "Ground", power: 100, accuracy: 100 },
      { name: "Dragon Claw", type: "Dragon", power: 80, accuracy: 100 },
      { name: "Stone Edge", type: "Rock", power: 100, accuracy: 80 },
      { name: "Fire Fang", type: "Fire", power: 65, accuracy: 95 }
    ],
    metagross: [
      { name: "Meteor Mash", type: "Steel", power: 90, accuracy: 90 },
      { name: "Zen Headbutt", type: "Psychic", power: 80, accuracy: 90 },
      { name: "Earthquake", type: "Ground", power: 100, accuracy: 100 },
      { name: "Explosion", type: "Normal", power: 250, accuracy: 100 }
    ],
    serperior: [
      { name: "Leaf Storm", type: "Grass", power: 130, accuracy: 90 },
      { name: "Dragon Pulse", type: "Dragon", power: 85, accuracy: 100 },
      { name: "Glare", type: "Normal", power: 0, accuracy: 100 },
      { name: "Tera Blast", type: "Fairy", power: 80, accuracy: 100 }
    ]
  },

  start(playerTeam, enemyTeam) {
    this.playerTeam = this.prepareTeam(playerTeam);
    this.enemyTeam = this.prepareTeam(enemyTeam);

    this.playerIndex = 0;
    this.enemyIndex = 0;
    this.turn = "player";
    this.log = [];
    this.winner = null;
    this.active = true;

    this.addLog("¡Comienza el combate!");
    this.addLog(
      this.playerActive().name + " entra al campo."
    );
    this.addLog(
      this.enemyActive().name + " aparece como rival."
    );

    return this.getState();
  },

  prepareTeam(team) {
    return team.map(pokemon => ({
      ...pokemon,
      maxHp: pokemon.maxHp || 300,
      hp: pokemon.hp || 300,
      attack: pokemon.attack || 100,
      defense: pokemon.defense || 100,
      speed: pokemon.speed || 100,
      status: null
    }));
  },

  playerActive() {
    return this.playerTeam[this.playerIndex];
  },

  enemyActive() {
    return this.enemyTeam[this.enemyIndex];
  },

  getMoves(pokemon) {
    return this.moves[pokemon.id] || [];
  },

  effectiveness(move, defender) {
    let multiplier = 1;

    (defender.type || []).forEach(type => {
      multiplier *= this.typeChart[move.type]?.[type] ?? 1;
    });

    return multiplier;
  },

  calculateDamage(attacker, defender, move) {
    if (move.power <= 0) return 0;

    const effectiveness = this.effectiveness(move, defender);

    if (effectiveness === 0) return 0;

    const stab = (attacker.type || []).includes(move.type)
      ? 1.5
      : 1;

    const random = 0.85 + Math.random() * 0.15;

    const base =
      ((42 * move.power * attacker.attack) /
      Math.max(1, defender.defense)) / 50 + 2;

    return Math.max(
      1,
      Math.floor(base * stab * effectiveness * random)
    );
  },

  attack(attackerSide, moveIndex) {
    if (!this.active || this.winner) return this.getState();
    if (this.turn !== attackerSide) return this.getState();

    const attacker = attackerSide === "player"
      ? this.playerActive()
      : this.enemyActive();

    const defender = attackerSide === "player"
      ? this.enemyActive()
      : this.playerActive();

    if (!attacker || !defender) return this.getState();

    const moves = this.getMoves(attacker);
    const move = moves[moveIndex];

    if (!move) return this.getState();

    if (Math.random() * 100 >= move.accuracy) {
      this.addLog(attacker.name + " usó " + move.name + ", ¡pero falló!");
    } else {
      const damage = this.calculateDamage(attacker, defender, move);

      defender.hp = Math.max(0, defender.hp - damage);

      this.addLog(
        attacker.name + " usó " + move.name +
        " e hizo " + damage + " puntos de daño."
      );

      const effectiveness = this.effectiveness(move, defender);

      if (effectiveness === 0) {
        this.addLog("¡No tuvo efecto!");
      } else if (effectiveness > 1) {
        this.addLog("¡Es supereficaz!");
      } else if (effectiveness < 1) {
        this.addLog("No es muy eficaz...");
      }
    }

    if (move.name === "Explosion") {
      attacker.hp = 0;
      this.addLog(attacker.name + " quedó fuera de combate.");
    }

    this.checkFaint(attackerSide === "player" ? "enemy" : "player");

    if (!this.winner) {
      this.turn = attackerSide === "player" ? "enemy" : "player";
    }

    return this.getState();
  },

  enemyAttack() {
    if (!this.active || this.winner || this.turn !== "enemy") {
      return this.getState();
    }

    const moves = this.getMoves(this.enemyActive());

    if (!moves.length) return this.getState();

    let bestIndex = 0;
    let bestScore = -1;

    moves.forEach((move, index) => {
      const score =
        move.power *
        this.effectiveness(move, this.playerActive());

      if (score > bestScore) {
        bestScore = score;
        bestIndex = index;
      }
    });

    return this.attack("enemy", bestIndex);
  },

  switchPokemon(side, index) {
    if (!this.active || this.winner || this.turn !== side) {
      return this.getState();
    }

    const team = side === "player"
      ? this.playerTeam
      : this.enemyTeam;

    if (
      !team[index] ||
      team[index].hp <= 0 ||
      index === (side === "player" ? this.playerIndex : this.enemyIndex)
    ) {
      return this.getState();
    }

    if (side === "player") this.playerIndex = index;
    else this.enemyIndex = index;

    this.addLog("¡Cambio de Pokémon!");

    this.turn = side === "player" ? "enemy" : "player";

    return this.getState();
  },

  checkFaint(side) {
    const team = side === "player"
      ? this.playerTeam
      : this.enemyTeam;

    const currentIndex = side === "player"
      ? this.playerIndex
      : this.enemyIndex;

    if (team[currentIndex].hp > 0) return;

    this.addLog(team[currentIndex].name + " quedó fuera de combate.");

    const next = team.findIndex(p => p.hp > 0);

    if (next === -1) {
      this.winner = side === "player" ? "enemy" : "player";
      this.active = false;
      this.addLog(
        this.winner === "player"
          ? "¡Victoria del jugador!"
          : "El rival ganó el combate."
      );
    } else {
      if (side === "player") this.playerIndex = next;
      else this.enemyIndex = next;

      this.addLog("¡" + team[next].name + " entra al combate!");
    }
  },

  addLog(message) {
    this.log.push(message);
    if (this.log.length > 30) this.log.shift();
  },

  getState() {
    return {
      active: this.active,
      turn: this.turn,
      player: this.playerActive(),
      enemy: this.enemyActive(),
      playerTeam: this.playerTeam,
      enemyTeam: this.enemyTeam,
      log: [...this.log],
      winner: this.winner
    };
  }
};

console.log("Sistema de combate preparado.");
