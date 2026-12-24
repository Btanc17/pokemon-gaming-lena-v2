
const Game = {
  currentScreen: "menu",
  currentLeader: 0,
  playerTeam: [],
  initialized: false,

  init() {
    this.initialized = true;
    console.log("Pokémon Gaming Leña iniciado");
    this.showMenu();
  },

  showMenu() {
    this.currentScreen = "menu";

    const root = document.getElementById("game");

    root.innerHTML = `
      <section class="game-screen">
        <h1>POKÉMON GAMING LEÑA</h1>
        <h2>OCHO LÍDERES. UN CAMPEÓN.</h2>
        <button id="start-game">COMENZAR DESAFÍO</button>
      </section>
    `;

    document.getElementById("start-game")
      .addEventListener("click", () => {
        this.startChallenge();
      });
  },

  startChallenge() {
    this.currentScreen = "challenge";

    document.getElementById("game").innerHTML = `
      <section class="game-screen">
        <h1>EL DESAFÍO COMIENZA</h1>
        <p>Próximamente: Coliseo Gaming Leña</p>
        <button onclick="Game.showMenu()">VOLVER</button>
      </section>
    `;
  }
};

document.addEventListener("DOMContentLoaded", () => {
  Game.init();
});
