
const Coliseum = {
  render() {
    const root = document.getElementById("game");

    root.innerHTML = `
      <section class="game-screen coliseum">

        <header class="coliseum-header">
          <h1>POKÉMON GAMING LEÑA</h1>
          <h2>EL GRAN COLISEO</h2>
          <p>OCHO LÍDERES. UN CAMPEÓN.</p>
        </header>

        <div class="stadium">

          <div class="grandstand">
            👥 👥 👥 👥 👥 👥 👥
            <br>
            👥 👥 👥 👥 👥 👥 👥
            <br>
            👥 👥 👥 👥 👥 👥 👥
          </div>

          <div class="arena-floor">
            <div class="arena-circle"></div>
            <div class="arena-logo">PGL</div>
          </div>

        </div>

        <h2>LOS OCHO LÍDERES</h2>

        <div class="leader-list">
          ${Leaders.map((leader, index) => `
            <div class="leader-card">
              <h2>${index + 1}. ${leader.name}</h2>
              <p>TIPO ${leader.type}</p>
              <p>6 POKÉMON</p>
            </div>
          `).join("")}
        </div>

        <button onclick="Game.startChallenge()">
          ENTRAR AL TORNEO
        </button>

        <button onclick="Game.showMenu()">
          VOLVER AL MENÚ
        </button>

      </section>
    `;
  }
};
