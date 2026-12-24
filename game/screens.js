
const GameScreens = {
  showMenu() {
    return `
      <section class="game-screen menu-screen">
        <h1>POKÉMON GAMING LEÑA</h1>
        <h2>OCHO LÍDERES. UN CAMPEÓN.</h2>
        <p>Prepárate para conquistar el Coliseo.</p>
        <button onclick="Game.startChallenge()">
          COMENZAR DESAFÍO
        </button>
      </section>
    `;
  },

  showColiseum() {
    return `
      <section class="game-screen coliseum-screen">
        <h1>COLISEO GAMING LEÑA</h1>
        <p>Ocho líderes esperan por ti.</p>
        <div class="leader-list">
          ${Leaders.map((leader, index) => `
            <div class="leader-card">
              <h2>${index + 1}. ${leader.name}</h2>
              <p>Especialidad: ${leader.type}</p>
            </div>
          `).join("")}
        </div>
        <button onclick="Game.startChallenge()">
          ENTRAR AL TORNEO
        </button>
      </section>
    `;
  }
};
