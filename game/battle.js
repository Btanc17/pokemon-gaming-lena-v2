
window.BattleSystem = {
  active: false,
  turn: "player",
  winner: null,

  playerTeam: [],
  enemyTeam: [],

  playerIndex: 0,
  enemyIndex: 0,

  log: [],

  moveSets: {
    Bug: [
      ["X-Scissor", "Bug", 80],
      ["U-turn", "Bug", 70],
      ["Megahorn", "Bug", 120],
      ["Bug Buzz", "Bug", 90]
    ],
    Fire: [
      ["Flamethrower", "Fire", 90],
      ["Fire Blast", "Fire", 110],
      ["Flare Blitz", "Fire", 120],
      ["Heat Wave", "Fire", 95]
    ],
    Poison: [
      ["Sludge Bomb", "Poison", 90],
      ["Poison Jab", "Poison", 80],
      ["Sludge Wave", "Poison", 95],
      ["Toxic", "Poison", 0]
    ],
    Fighting: [
      ["Close Combat", "Fighting", 120],
      ["Drain Punch", "Fighting", 75],
      ["Aura Sphere", "Fighting", 80],
      ["Brick Break", "Fighting", 75]
    ],
    Fairy: [
      ["Moonblast", "Fairy", 95],
      ["Play Rough", "Fairy", 90],
      ["Dazzling Gleam", "Fairy", 80],
      ["Fairy Wind", "Fairy", 40]
    ],
    Dragon: [
      ["Dragon Claw", "Dragon", 80],
      ["Dragon Pulse", "Dragon", 85],
      ["Draco Meteor", "Dragon", 130],
      ["Outrage", "Dragon", 120]
    ],
    Water: [
      ["Surf", "Water", 90],
      ["Hydro Pump", "Water", 110],
      ["Liquidation", "Water", 85],
      ["Aqua Jet", "Water", 40]
    ],
    Dark: [
      ["Crunch", "Dark", 80],
      ["Dark Pulse", "Dark", 80],
      ["Knock Off", "Dark", 65],
      ["Sucker Punch", "Dark", 70]
    ],
    Electric: [
      ["Thunderbolt", "Electric", 90],
      ["Thunder", "Electric", 110],
      ["Volt Switch", "Electric", 70],
      ["Wild Charge", "Electric", 90]
    ],
    Grass: [
      ["Energy Ball", "Grass", 90],
      ["Leaf Storm", "Grass", 130],
      ["Leaf Blade", "Grass", 90],
      ["Giga Drain", "Grass", 75]
    ],
    Ground: [
      ["Earthquake", "Ground", 100],
      ["Earth Power", "Ground", 90],
      ["High Horsepower", "Ground", 95],
      ["Bulldoze", "Ground", 60]
    ],
    Rock: [
      ["Stone Edge", "Rock", 100],
      ["Rock Slide", "Rock", 75],
      ["Power Gem", "Rock", 80],
      ["Rock Blast", "Rock", 25]
    ],
    Ghost: [
      ["Shadow Ball", "Ghost", 80],
      ["Shadow Claw", "Ghost", 70],
      ["Poltergeist", "Ghost", 110],
      ["Hex", "Ghost", 65]
    ],
    Psychic: [
      ["Psychic", "Psychic", 90],
      ["Psyshock", "Psychic", 80],
      ["Future Sight", "Psychic", 120],
      ["Stored Power", "Psychic", 20]
    ],
    Ice: [
      ["Ice Beam", "Ice", 90],
      ["Blizzard", "Ice", 110],
      ["Ice Punch", "Ice", 75],
      ["Icicle Crash", "Ice", 85]
    ],
    Flying: [
      ["Air Slash", "Flying", 75],
      ["Brave Bird", "Flying", 120],
      ["Hurricane", "Flying", 110],
      ["Dual Wingbeat", "Flying", 40]
    ],
    Steel: [
      ["Iron Head", "Steel", 80],
      ["Flash Cannon", "Steel", 80],
      ["Meteor Mash", "Steel", 90],
      ["Steel Beam", "Steel", 140]
    ],
    Normal: [
      ["Body Slam", "Normal", 85],
      ["Return", "Normal", 102],
      ["Facade", "Normal", 70],
      ["Hyper Beam", "Normal", 150]
    ]
  },

  typeChart: {
    Normal: {Rock:0.5, Steel:0.5, Ghost:0},
    Fire: {Fire:0.5, Water:0.5, Grass:2, Ice:2, Bug:2, Rock:0.5, Dragon:0.5, Steel:2},
    Water: {Fire:2, Water:0.5, Grass:0.5, Ground:2, Rock:2, Dragon:0.5},
    Electric: {Water:2, Electric:0.5, Grass:0.5, Ground:0, Flying:2, Dragon:0.5},
    Grass: {Fire:0.5, Water:2, Grass:0.5, Poison:0.5, Ground:2, Flying:0.5, Bug:0.5, Rock:2, Dragon:0.5, Steel:0.5},
    Ice: {Fire:0.5, Water:0.5, Grass:2, Ice:0.5, Ground:2, Flying:2, Dragon:2, Steel:0.5},
    Fighting: {Normal:2, Ice:2, Rock:2, Dark:2, Steel:2, Poison:0.5, Flying:0.5, Psychic:0.5, Bug:0.5, Fairy:0.5, Ghost:0},
    Poison: {Grass:2, Fairy:2, Poison:0.5, Ground:0.5, Rock:0.5, Ghost:0.5, Steel:0},
    Ground: {Fire:2, Electric:2, Grass:0.5, Poison:2, Flying:0, Bug:0.5, Rock:2, Steel:2},
    Flying: {Grass:2, Fighting:2, Bug:2, Electric:0.5, Rock:0.5, Steel:0.5},
    Psychic: {Fighting:2, Poison:2, Psychic:0.5, Steel:0.5, Dark:0},
    Bug: {Grass:2, Psychic:2, Dark:2, Fire:0.5, Fighting:0.5, Poison:0.5, Flying:0.5, Ghost:0.5, Steel:0.5, Fairy:0.5},
    Rock: {Fire:2, Ice:2, Flying:2, Bug:2, Fighting:0.5, Ground:0.5, Steel:0.5},
    Ghost: {Psychic:2, Ghost:2, Dark:0.5, Normal:0},
    Dragon: {Dragon:2, Steel:0.5, Fairy:0},
    Dark: {Psychic:2, Ghost:2, Fighting:0.5, Dark:0.5, Fairy:0.5},
    Steel: {Ice:2, Rock:2, Fairy:2, Fire:0.5, Water:0.5, Electric:0.5, Steel:0.5},
    Fairy: {Fighting:2, Dragon:2, Dark:2, Fire:0.5, Poison:0.5, Steel:0.5}
  },

  prepareTeam(team) {
    return team.map(pokemon => {
      const maxHp = pokemon.maxHp || 300;

      return {
        ...pokemon,
        maxHp,
        hp: pokemon.hp !== undefined ? pokemon.hp : maxHp,
        attack: pokemon.attack || 110,
        defense: pokemon.defense || 100,
        speed: pokemon.speed || 100
      };
    });
  },

  start(playerTeam, enemyTeam) {
    if (!playerTeam || !enemyTeam ||
        playerTeam.length !== 6 ||
        enemyTeam.length !== 6) {
      console.error("Cada entrenador necesita seis Pokémon.");
      return false;
    }

    this.playerTeam = this.prepareTeam(playerTeam);
    this.enemyTeam = this.prepareTeam(enemyTeam);

    this.playerIndex = 0;
    this.enemyIndex = 0;
    this.turn = "player";
    this.winner = null;
    this.active = true;

    this.log = ["¡Comienza el combate!"];

    this.log.push(
      `¡${this.player.name} entra al combate!`
    );

    this.log.push(
      `¡${this.enemy.name} aparece por el equipo rival!`
    );

    return true;
  },

  get player() {
    return this.playerTeam[this.playerIndex];
  },

  get enemy() {
    return this.enemyTeam[this.enemyIndex];
  },

  getMoves(pokemon) {
    if (!pokemon) return [];

    if (pokemon.moves && pokemon.moves.length) {
      return pokemon.moves;
    }

    const primaryType = pokemon.type?.[0] || "Normal";

    return this.moveSets[primaryType] || this.moveSets.Normal;
  },

  effectiveness(moveType, defender) {
    let multiplier = 1;

    for (const type of defender.type || []) {
      multiplier *=
        this.typeChart[moveType]?.[type] ?? 1;
    }

    return multiplier;
  },

  calculateDamage(attacker, defender, move) {
    if (move.power <= 0) return 0;

    const effectiveness =
      this.effectiveness(move.type, defender);

    if (effectiveness === 0) return 0;

    const stab = attacker.type?.includes(move.type)
      ? 1.5
      : 1;

    const baseDamage =
      (move.power * attacker.attack / defender.defense) / 2;

    return Math.max(
      1,
      Math.floor(baseDamage * stab * effectiveness)
    );
  },

  attack(side, moveIndex) {
    if (!this.active || this.turn !== side) return;

    const attacker =
      side === "player" ? this.player : this.enemy;

    const defender =
      side === "player" ? this.enemy : this.player;

    if (!attacker || !defender) return;

    const moves = this.getMoves(attacker);
    const move = moves[moveIndex];

    if (!move) return;

    if (move.power === 0) {
      this.log.push(
        `${attacker.name} utilizó ${move.name}.`
      );
    } else {
      const multiplier =
        this.effectiveness(move.type, defender);

      const damage =
        this.calculateDamage(attacker, defender, move);

      defender.hp = Math.max(0, defender.hp - damage);

      let message =
        `${attacker.name} utilizó ${move.name}. ` +
        `${defender.name} perdió ${damage} PS.`;

      if (multiplier === 0) {
        message = `${defender.name} es inmune al ataque.`;
      } else if (multiplier > 1) {
        message += " ¡Es supereficaz!";
      } else if (multiplier < 1) {
        message += " No es muy eficaz...";
      }

      this.log.push(message);
    }

    this.checkFaint(side);

    if (this.active && !this.winner) {
      this.turn = side === "player" ? "enemy" : "player";
    }
  },

  enemyAttack() {
    if (!this.active || this.turn !== "enemy") return;

    const moves = this.getMoves(this.enemy);

    let bestIndex = 0;
    let bestDamage = -1;

    moves.forEach((move, index) => {
      const damage = this.calculateDamage(
        this.enemy,
        this.player,
        move
      );

      if (damage > bestDamage) {
        bestDamage = damage;
        bestIndex = index;
      }
    });

    this.attack("enemy", bestIndex);
  },

  switchPokemon(side, index) {
    if (!this.active || this.turn !== side) return false;

    const team =
      side === "player" ? this.playerTeam : this.enemyTeam;

    if (
      !team[index] ||
      team[index].hp <= 0 ||
      index === (side === "player"
        ? this.playerIndex
        : this.enemyIndex)
    ) {
      return false;
    }

    if (side === "player") {
      this.playerIndex = index;
    } else {
      this.enemyIndex = index;
    }

    this.log.push(
      `${side === "player" ? "Jugador" : "Rival"} cambió a ${team[index].name}.`
    );

    this.turn = side === "player" ? "enemy" : "player";

    return true;
  },

  checkFaint(side) {
    const defenderTeam =
      side === "player" ? this.enemyTeam : this.playerTeam;

    const currentIndex =
      side === "player" ? this.enemyIndex : this.playerIndex;

    const defender = defenderTeam[currentIndex];

    if (defender && defender.hp <= 0) {
      this.log.push(`${defender.name} ha sido debilitado.`);

      const nextIndex = defenderTeam.findIndex(
        pokemon => pokemon.hp > 0
      );

      if (nextIndex === -1) {
        this.winner = side;
        this.active = false;

        this.log.push(
          side === "player"
            ? "¡Has ganado el combate!"
            : "Has perdido el combate."
        );

        return;
      }

      if (side === "player") {
        this.enemyIndex = nextIndex;
        this.log.push(
          `El rival envía a ${this.enemy.name}.`
        );
      } else {
        this.playerIndex = nextIndex;
        this.log.push(
          `¡Entras con ${this.player.name}!`
        );
      }
    }
  },

  getState() {
    return {
      player: this.player,
      enemy: this.enemy,
      playerTeam: this.playerTeam,
      enemyTeam: this.enemyTeam,
      playerIndex: this.playerIndex,
      enemyIndex: this.enemyIndex,
      turn: this.turn,
      active: this.active,
      winner: this.winner,
      log: this.log
    };
  }
};

console.log("Motor básico de combate cargado.");
