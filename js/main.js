
const Game = {
  currentScreen: "menu",
  currentLeader: 0,

  init() {
    this.showMenu();
  },

  showMenu() {
    this.currentScreen = "menu";

    document.getElementById("game").innerHTML =
      GameScreens.showMenu();
  },

  showColiseum() {
    this.currentScreen = "coliseum";

    Coliseum.render();
  },

  startChallenge() {
    this.currentScreen = "challenge";
    this.currentLeader = 0;

    this.prepareTeam();
  },

  prepareTeam() {
    TeamSystem.reset();
    TeamSystem.generate();

    const leader = Leaders[this.currentLeader];

    document.getElementById("game").innerHTML = `
      <section class="game-screen">
        <h1>${leader.name}</h1>
        <h2>TIPO ${leader.type}</h2>
        <p>Selecciona tu equipo aleatorio.</p>

        <div class="leader-card">
          ${TeamSystem.team.map(p => `
            <p>${p.emoji} ${p.name}</p>
          `).join("")}
        </div>

        <h2>Cambios disponibles: ${TeamSystem.changes}/3</h2>

        <button onclick="Game.changeTeam()">
          CAMBIAR EQUIPO
        </button>

        <button onclick="Game.confirmTeam()">
          CONFIRMAR EQUIPO
        </button>
      </section>
    `;
  },

  changeTeam() {
    if (TeamSystem.reroll()) {
      this.prepareTeam();
    }
  },

  confirmTeam() {
    if (!TeamSystem.confirm()) return;

    const leader = Leaders[this.currentLeader];

    BattleSystem.start(TeamSystem.team, leader);

    document.getElementById("game").innerHTML = `
      <section class="game-screen">
        <h1>COMBATE</h1>
        <h2>${leader.name}</h2>
        <p>Tu equipo está preparado.</p>
        <p>Rival: ${BattleSystem.enemyTeam[0].name}</p>
        <button onclick="Game.showColiseum()">
          VOLVER AL COLISEO
        </button>
      </section>
    `;
  }
};

document.addEventListener("DOMContentLoaded", () => {
  Game.init();
});
