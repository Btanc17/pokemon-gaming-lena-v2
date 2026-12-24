
const Game = {
  currentScreen: "menu",

  init() {
    this.showMenu();
  },

  showMenu() {
    this.currentScreen = "menu";

    const root = document.getElementById("game");

    root.innerHTML = `
      <section class="game-screen">
        <h1>POKÉMON GAMING LEÑA</h1>
        <h2>OCHO LÍDERES. UN CAMPEÓN.</h2>

        <button id="enter-coliseum">
          ENTRAR AL COLISEO
        </button>
      </section>
    `;

    document
      .getElementById("enter-coliseum")
      .addEventListener("click", () => {
        Coliseum.render();
      });
  },

  startChallenge() {
    this.currentScreen = "challenge";

    const root = document.getElementById("game");

    root.innerHTML = `
      <section class="game-screen">
        <h1>EL DESAFÍO COMIENZA</h1>
        <p>Próximamente: selección de equipo y primer líder.</p>

        <button id="back-menu">
          VOLVER
        </button>
      </section>
    `;

    document
      .getElementById("back-menu")
      .addEventListener("click", () => {
        this.showMenu();
      });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  Game.init();
});
