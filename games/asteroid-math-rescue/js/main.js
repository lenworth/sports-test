import { Game } from './game.js';
import { MultiplayerRoom } from './multiplayer.js';

const canvas = document.getElementById('game-canvas');
const hudScore = document.getElementById('hud-score');
const hudStreak = document.getElementById('hud-streak');
const hudLives = document.getElementById('hud-lives');
const hudWave = document.getElementById('hud-wave');
const hudTier = document.getElementById('hud-tier');
const btnLeft = document.getElementById('btn-left');
const btnRight = document.getElementById('btn-right');
const btnFire = document.getElementById('btn-fire');
const btnPlay = document.getElementById('btn-play');
const multiplayerStatus = document.getElementById('multiplayer-status');

const assets = {
  spaceship: new Image(),
  asteroid: new Image(),
};
assets.spaceship.src = 'assets/spaceship.png';
assets.asteroid.src = 'assets/asteroid.png';

const game = new Game(canvas, assets);
const room = new MultiplayerRoom();

room.connect('demo').then((res) => {
  multiplayerStatus.textContent = res.message;
});

let lastTime = 0;
function loop(time) {
  const dt = time - lastTime;
  lastTime = time;
  game.update(dt);
  game.draw();
  updateHud();
  requestAnimationFrame(loop);
}

function updateHud() {
  const h = game.getHud();
  hudScore.textContent = h.score.toLocaleString();
  hudStreak.textContent = `x${Math.max(h.streak, 1)}`;
  hudWave.textContent = `${h.wave}/${h.maxWaves}`;
  hudTier.textContent = `Tier ${h.tier}`;
  hudLives.innerHTML = '❤️'.repeat(h.lives) + (h.lives === 0 ? '💔' : '');
  document.getElementById('hud').style.opacity = h.state === 'playing' ? '1' : '0.3';
}

document.addEventListener('keydown', (e) => game.handleKeyDown(e));
document.addEventListener('keyup', (e) => game.handleKeyUp(e));

btnPlay.addEventListener('click', () => game.start());
btnLeft.addEventListener('pointerdown', () => game.moveLeft());
btnRight.addEventListener('pointerdown', () => game.moveRight());
btnFire.addEventListener('pointerdown', () => game.fire());

btnLeft.addEventListener('touchstart', (e) => { e.preventDefault(); game.moveLeft(); });
btnRight.addEventListener('touchstart', (e) => { e.preventDefault(); game.moveRight(); });
btnFire.addEventListener('touchstart', (e) => { e.preventDefault(); game.fire(); });

let touchInterval;
canvas.addEventListener('touchstart', (e) => {
  const touch = e.touches[0];
  const rect = canvas.getBoundingClientRect();
  const x = touch.clientX - rect.left;
  if (x < rect.width / 2) {
    touchInterval = setInterval(() => game.moveLeft(), 50);
  } else {
    touchInterval = setInterval(() => game.moveRight(), 50);
  }
});
canvas.addEventListener('touchend', () => clearInterval(touchInterval));

requestAnimationFrame(loop);
