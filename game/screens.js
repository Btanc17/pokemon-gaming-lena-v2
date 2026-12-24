
window.GameScreens = {
  root: null,
  playerTeam: [],
  enemyTeam: [],
  currentLeader: null,
  currentLeaderIndex: 0,
  defeatedLeaders: [],

  init() {
    this.root = document.getElementById("game-ui");

    if (!this.root) {
      console.error("Falta el contenedor game-ui. Hay que conectarlo en main.js.");
      return;
    }

    this.currentLeaderIndex = 0;
    this.defeatedLeaders = [];
    this.showWelcome();
  },

  showWelcome() {
    this.root.innerHTML = `
      <section class="game-screen">
        <div class="game-panel">
          <h1>POKÉMON GAMING LEÑA</h1>
          <h2>OCHO LÍDERES. UN CAMPEÓN.</h2>
          <p>Prepárate para conquistar el Coliseo Pokémon.</p>
          <button id="startGame">COMENZAR DESAFÍO</button>
        </div>
      </section>
    `;

    this.root.querySelector("#startGame")
      .addEventListener("click", () => {
        this.currentLeaderIndex = 0;
        this.defeatedLeaders = [];
        this.showTeam();
      });
  },

  showTeam() {
    if (!window.TeamSystem || !window.PokemonGame) {
      this.root.innerHTML = "<h2>Error: falta el sistema de equipos.</h2>";
      return;
    }

    // El jugador siempre recibe seis Pokémon.
    TeamSystem.teamSize = 6;
    this.playerTeam = TeamSystem.generate();

    this.renderTeam();
  },

  renderTeam() {
    const changes = TeamSystem.getChangesLeft();

    this.root.innerHTML = `
      <section class="game-screen">
        <div class="game-panel">
          <h2>FORMACIÓN DE EQUIPO</h2>
          <p>Tu equipo aleatorio para el próximo combate.</p>

          <h3>CAMBIOS DISPONIBLES: ${changes}/3</h3>

          <div class="pokemon-grid">
            ${this.playerTeam.map((p, index) => `
              <article class="pokemon-card">
                <span>POKÉMON ${index + 1}</span>
                <h3>${p.name}</h3>
                <p>${(p.type || []).join(" / ")}</p>
              </article>
            `).join("")}
          </div>

          <button id="changeTeam" ${changes <= 0 ? "disabled" : ""}>
            CAMBIAR EQUIPO
          </button>

          <button id="confirmTeam">
            CONFIRMAR EQUIPO
          </button>
        </div>
      </section>
    `;

    this.root.querySelector("#changeTeam")
      .addEventListener("click", () => {
        if (TeamSystem.getChangesLeft() <= 0) return;

        this.playerTeam = TeamSystem.changeTeam();
        this.renderTeam();
      });

    this.root.querySelector("#confirmTeam")
      .addEventListener("click", () => {
        this.showLeaders();
      });
  },

  showLeaders() {
    const leaders = LeaderSystem.getAll();
    const leader = leaders[this.currentLeaderIndex];

    if (!leader) {
      this.showChampion();
      return;
    }

    this.root.innerHTML = `
      <section class="game-screen">
        <div class="game-panel">
          <h2>CAMINO AL CAMPEONATO</h2>

          <p>
            LÍDER ${this.currentLeaderIndex + 1} DE 8
          </p>

          <div class="leader-grid">
            ${leaders.map((item, index) => `
              <div class="leader-button"
                style="opacity:${index <= this.currentLeaderIndex ? "1" : "0.35"}">
                ${index < this.currentLeaderIndex ? "✓ " : ""}
                ${item.name}
                <br>
                <small>${item.type}</small>
                <br>
                <small>
                  ${index < this.currentLeaderIndex
                    ? "DERROTADO"
                    : index === this.currentLeaderIndex
                    ? "DISPONIBLE"
                    : "BLOQUEADO"}
                </small>
              </div>
            `).join("")}
          </div>

          <h2>${leader.name}</h2>
          <h3>ESPECIALIDAD: ${leader.type}</h3>
          <p>Equipo fijo de seis Pokémon.</p>

          <button id="fightLeader">
            ENFRENTAR A ${leader.name}
          </button>
        </div>
      </section>
    `;

    this.root.querySelector("#fightLeader")
      .addEventListener("click", () => {
        this.startBattle(leader);
      });
  },

  startBattle(leader) {
    if (!leader || !Array.isArray(leader.pokemon)) return;

    this.currentLeader = leader;

    // Convertir los nombres oficiales en datos del catálogo.
    this.enemyTeam = leader.pokemon
      .map(name => PokemonGame.get(name))
      .filter(Boolean)
      .map(pokemon => ({ ...pokemon }));

    if (this.enemyTeam.length !== 6) {
      this.root.innerHTML = `
        <div class="game-panel">
          <h2>ERROR DE EQUIPO</h2>
          <p>No se encontraron los seis Pokémon de ${leader.name}.</p>
          <button onclick="GameScreens.showLeaders()">
            VOLVER
          </button>
        </div>
      `;
      return;
    }

    if (this.playerTeam.length !== 6) {
      this.root.innerHTML = `
        <div class="game-panel">
          <h2>EQUIPO INCOMPLETO</h2>
          <p>Se necesitan seis Pokémon para combatir.</p>
          <button onclick="GameScreens.showTeam()">GENERAR EQUIPO</button>
        </div>
      `;
      return;
    }

    BattleSystem.start(this.playerTeam, this.enemyTeam);
    this.showBattle();
  },

  showBattle() {
    const state = BattleSystem.getState();

    if (!state.player || !state.enemy) return;

    const playerMoves = BattleSystem.getMoves(state.player);
    const enemyMoves = BattleSystem.getMoves(state.enemy);

    const playerPercent = Math.max(
      0,
      state.player.hp / state.player.maxHp * 100
    );

    const enemyPercent = Math.max(
      0,
      state.enemy.hp / state.enemy.maxHp * 100
    );

    this.root.innerHTML = `
      <section class="game-screen battle-screen">

        <div class="battle-header">
          <h2>${this.currentLeader.name}</h2>
          <p>TIPO ${this.currentLeader.type}</p>
          <p>COMBATE ${this.currentLeaderIndex + 1} / 8</p>
        </div>

        <div class="battle-field">

          <div class="pokemon-position enemy-position">
            <div class="pokemon-info">
              <h3>${state.enemy.name}</h3>
              <div class="health-bar">
                <div class="health-fill"
                  style="width:${enemyPercent}%"></div>
              </div>
              <p>${state.enemy.hp} / ${state.enemy.maxHp} PS</p>
            </div>
            <div class="pokemon-placeholder">?</div>
          </div>

          <div class="pokemon-position player-position">
            <div class="pokemon-placeholder">?</div>
            <div class="pokemon-info">
              <h3>${state.player.name}</h3>
              <div class="health-bar">
                <div class="health-fill"
                  style="width:${playerPercent}%"></div>
              </div>
              <p>${state.player.hp} / ${state.player.maxHp} PS</p>
            </div>
          </div>

        </div>

        <div class="battle-controls">
          <h3>ELIGE UN MOVIMIENTO</h3>

          <div class="move-grid">
            ${playerMoves.length
              ? playerMoves.map((move, index) => `
                <button class="move-button"
                  data-move="${index}"
                  ${state.turn !== "player" || !state.active ? "disabled" : ""}>
                  ${move.name}
                  <small>${move.type} · ${move.power} POTENCIA</small>
                </button>
              `).join("")
              : `<p>Movimientos pendientes de configurar para ${state.player.name}.</p>`
            }
          </div>

          <button id="switchButton"
            ${state.turn !== "player" || !state.active ? "disabled" : ""}>
            CAMBIAR POKÉMON
          </button>
        </div>

        <div class="battle-log">
          ${state.log.slice(-5).map(message => `
            <p>${message}</p>
          `).join("")}
        </div>

        ${state.winner ? `
          <div class="battle-result">
            <h2>
              ${state.winner === "player" ? "¡VICTORIA!" : "DERROTA"}
            </h2>
            <button id="continueButton">
              CONTINUAR
            </button>
          </div>
        ` : ""}

      </section>
    `;

    this.root.querySelectorAll(".move-button")
      .forEach(button => {
        button.addEventListener("click", () => {
          BattleSystem.attack("player", Number(button.dataset.move));
          this.showBattle();

          if (
            BattleSystem.active &&
            !BattleSystem.winner &&
            BattleSystem.turn === "enemy"
          ) {
            setTimeout(() => {
              BattleSystem.enemyAttack();
              this.showBattle();
            }, 900);
          }
        });
      });

    this.root.querySelector("#switchButton")
      ?.addEventListener("click", () => this.showSwitchMenu());

    this.root.querySelector("#continueButton")
      ?.addEventListener("click", () => this.continueAfterBattle());

    if (!enemyMoves.length && !state.winner) {
      console.warn(
        "Faltan movimientos configurados para:",
        state.enemy.name
      );
    }
  },

  showSwitchMenu() {
    const state = BattleSystem.getState();

    this.root.innerHTML = `
      <section class="game-screen">
        <div class="game-panel">
          <h2>CAMBIAR POKÉMON</h2>

          ${state.playerTeam.map((pokemon, index) => `
            <button class="switch-option"
              data-index="${index}"
              ${pokemon.hp <= 0 ||
                index === BattleSystem.playerIndex ||
                state.turn !== "player" ? "disabled" : ""}>
              ${pokemon.name} — ${pokemon.hp} PS
            </button>
          `).join("")}

          <button id="backBattle">VOLVER AL COMBATE</button>
        </div>
      </section>
    `;

    this.root.querySelectorAll(".switch-option")
      .forEach(button => {
        button.addEventListener("click", () => {
          BattleSystem.switchPokemon(
            "player",
            Number(button.dataset.index)
          );

          this.showBattle();

          if (
            BattleSystem.active &&
            BattleSystem.turn === "enemy"
          ) {
            setTimeout(() => {
              BattleSystem.enemyAttack();
              this.showBattle();
            }, 900);
          }
        });
      });

    this.root.querySelector("#backBattle")
      .addEventListener("click", () => this.showBattle());
  },

  continueAfterBattle() {
    const state = BattleSystem.getState();

    if (state.winner === "player") {
      this.defeatedLeaders.push(this.currentLeader.id);
      this.currentLeaderIndex++;

      if (this.currentLeaderIndex >= 8) {
        this.showChampion();
      } else {
        // Nuevo equipo y tres cambios para el siguiente líder.
        this.showTeam();
      }

      return;
    }

    // Una derrota termina el intento.
    this.currentLeaderIndex = 0;
    this.defeatedLeaders = [];
    this.showWelcome();
  },

  showChampion() {
    this.root.innerHTML = `
      <section class="game-screen">
        <div class="game-panel">
          <h1>¡CAMPEÓN GAMING LEÑA!</h1>
          <h2>OCHO LÍDERES. UN CAMPEÓN.</h2>
          <p>Has superado los ocho desafíos del Coliseo.</p>
          <p>Insignias conseguidas: ${this.defeatedLeaders.length}/8</p>
          <button id="newChallenge">NUEVO DESAFÍO</button>
        </div>
      </section>
    `;

    this.root.querySelector("#newChallenge")
      .addEventListener("click", () => {
        this.currentLeaderIndex = 0;
        this.defeatedLeaders = [];
        this.showTeam();
      });
  }
};

console.log("Interfaz y progresión de los ocho líderes preparadas.");
