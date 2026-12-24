
window.GameScreens = {
  root: null,
  playerTeam: [],
  enemyTeam: [],
  currentLeader: null,

  init() {
    this.root = document.getElementById("game");

    if (!this.root) return;

    this.showWelcome();
  },

  showWelcome() {
    this.root.innerHTML = `
      <section class="game-screen">
        <div class="game-panel">
          <h1>POKÉMON GAMING LEÑA</h1>
          <p>¡Prepárate para el desafío de los líderes!</p>
          <button id="startGame">COMENZAR</button>
        </div>
      </section>
    `;

    document.getElementById("startGame")
      .addEventListener("click", () => this.showTeam());
  },

  showTeam() {
    this.playerTeam = TeamSystem.generate();

    this.renderTeam();
  },

  renderTeam() {
    const changes = TeamSystem.getChangesLeft();

    this.root.innerHTML = `
      <section class="game-screen">
        <div class="game-panel">
          <h2>ELIGE TU EQUIPO</h2>
          <p>Tienes ${changes} cambios disponibles.</p>

          <div class="pokemon-grid">
            ${this.playerTeam.map(p => `
              <article class="pokemon-card">
                <h3>${p.name}</h3>
                <p>${p.type.join(" / ")}</p>
              </article>
            `).join("")}
          </div>

          <button id="changeTeam"
            ${changes <= 0 ? "disabled" : ""}>
            CAMBIAR EQUIPO (${changes})
          </button>

          <button id="confirmTeam">CONFIRMAR EQUIPO</button>
        </div>
      </section>
    `;

    document.getElementById("changeTeam")
      .addEventListener("click", () => {
        this.playerTeam = TeamSystem.changeTeam();
        this.renderTeam();
      });

    document.getElementById("confirmTeam")
      .addEventListener("click", () => this.showLeaders());
  },

  showLeaders() {
    const leaders = window.LeaderSystem?.leaders || [];

    this.root.innerHTML = `
      <section class="game-screen">
        <div class="game-panel">
          <h2>SELECCIONA TU DESAFÍO</h2>

          <div class="leader-grid">
            ${leaders.map((leader, index) => `
              <button class="leader-button" data-index="${index}">
                ${leader.name}
              </button>
            `).join("")}
          </div>
        </div>
      </section>
    `;

    this.root.querySelectorAll(".leader-button")
      .forEach(button => {
        button.addEventListener("click", () => {
          const leader = leaders[Number(button.dataset.index)];
          this.startBattle(leader);
        });
      });
  },

  startBattle(leader) {
    if (!leader) return;

    this.currentLeader = leader;

    const enemyTeam = leader.team || PokemonGame.getRandom(3);

    this.enemyTeam = enemyTeam;

    BattleSystem.start(this.playerTeam, this.enemyTeam);

    this.showBattle();
  },

  showBattle() {
    const state = BattleSystem.getState();

    if (!state.player || !state.enemy) return;

    const playerMoves = BattleSystem.getMoves(state.player);

    this.root.innerHTML = `
      <section class="game-screen battle-screen">
        <div class="battle-header">
          <h2>${this.currentLeader?.name || "RIVAL"}</h2>
          <p>COMBATE POKÉMON</p>
        </div>

        <div class="battle-field">
          <div class="pokemon-position enemy-position">
            <div class="pokemon-info">
              <h3>${state.enemy.name}</h3>
              <div class="health-bar">
                <div class="health-fill"
                  style="width:${state.enemy.hp / state.enemy.maxHp * 100}%">
                </div>
              </div>
              <p>${state.enemy.hp} / ${state.enemy.maxHp} HP</p>
            </div>
            <div class="pokemon-placeholder">?</div>
          </div>

          <div class="pokemon-position player-position">
            <div class="pokemon-placeholder">?</div>
            <div class="pokemon-info">
              <h3>${state.player.name}</h3>
              <div class="health-bar">
                <div class="health-fill"
                  style="width:${state.player.hp / state.player.maxHp * 100}%">
                </div>
              </div>
              <p>${state.player.hp} / ${state.player.maxHp} HP</p>
            </div>
          </div>
        </div>

        <div class="battle-controls">
          <h3>ELIGE UN MOVIMIENTO</h3>

          <div class="move-grid">
            ${playerMoves.map((move, index) => `
              <button class="move-button" data-move="${index}"
                ${state.turn !== "player" || !state.active ? "disabled" : ""}>
                ${move.name}
                <small>${move.type} · ${move.power} POTENCIA</small>
              </button>
            `).join("")}
          </div>

          <button id="switchButton">CAMBIAR POKÉMON</button>
        </div>

        <div class="battle-log">
          ${state.log.slice(-4).map(message => `
            <p>${message}</p>
          `).join("")}
        </div>

        ${state.winner ? `
          <div class="battle-result">
            <h2>${state.winner === "player" ? "¡VICTORIA!" : "DERROTA"}</h2>
            <button id="continueButton">CONTINUAR</button>
          </div>
        ` : ""}
      </section>
    `;

    this.root.querySelectorAll(".move-button")
      .forEach(button => {
        button.addEventListener("click", () => {
          BattleSystem.attack("player", Number(button.dataset.move));
          this.showBattle();

          if (BattleSystem.active && !BattleSystem.winner) {
            setTimeout(() => {
              BattleSystem.enemyAttack();
              this.showBattle();
            }, 900);
          }
        });
      });

    document.getElementById("switchButton")
      ?.addEventListener("click", () => this.showSwitchMenu());

    document.getElementById("continueButton")
      ?.addEventListener("click", () => this.showLeaders());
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
              ${pokemon.hp <= 0 || index === BattleSystem.playerIndex ? "disabled" : ""}>
              ${pokemon.name} — ${pokemon.hp} HP
            </button>
          `).join("")}

          <button id="backBattle">VOLVER</button>
        </div>
      </section>
    `;

    this.root.querySelectorAll(".switch-option")
      .forEach(button => {
        button.addEventListener("click", () => {
          BattleSystem.switchPokemon("player", Number(button.dataset.index));

          this.showBattle();

          setTimeout(() => {
            if (BattleSystem.active && BattleSystem.turn === "enemy") {
              BattleSystem.enemyAttack();
              this.showBattle();
            }
          }, 900);
        });
      });

    document.getElementById("backBattle")
      .addEventListener("click", () => this.showBattle());
  }
};

console.log("Interfaz del juego preparada.");
