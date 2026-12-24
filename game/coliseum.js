
const Coliseum = {
  render() {
    const root = document.getElementById("game");

    root.innerHTML = `
      <section class="game-screen coliseum">

        <header class="coliseum-header">
          <h1>POKÉMON GAMING LEÑA</h1>
          <p>OCHO LÍDERES. UN CAMPEÓN.</p>
        </header>

        <div class="arena-lights"></div>

        <div class="stadium">
          <div class="grandstand">
            <div>👥 👥 👥 👥 👥 👥 👥</div>
            <div>👥 👥 👥 👥 👥 👥 👥</div>
            <div>👥 👥 👥 👥 👥 👥 👥</div>
          </div>

          <div class="arena-floor">
            <div class="arena-circle"></div>
            <div class="arena-logo">PGL</div>
          </div>
        </div>

        <footer class="coliseum-footer">
          <h2>EL GRAN DESAFÍO</h2>
          <button onclick="Game.startChallenge()">
            ENTRAR AL TORNEO
          </button>
        </footer>

      </section>
    `;
  }
};
