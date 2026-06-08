import { MathEngine } from './math.js';

const COLORS = {
  bg: '#0a0e27',
  laser: '#00cec9',
  correct: '#fdcb6e',
  wrong: '#ff6b6b',
  text: '#ffffff',
  hud: '#6c5ce7',
};

export class Game {
  constructor(canvas, assets) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.assets = assets;
    this.math = new MathEngine();

    this.state = 'start';
    this.score = 0;
    this.lives = 3;
    this.streak = 0;
    this.wave = 0;
    this.maxWaves = 10;
    this.waveTimer = 0;
    this.shake = 0;

    this.ship = { x: 0, y: 0, w: 60, h: 60, speed: 6 };
    this.asteroids = [];
    this.lasers = [];
    this.particles = [];
    this.stars = [];
    this.problem = null;
    this.waveStartTime = 0;
    this.overlay = null;
    this.overlayTimer = 0;
    this.waveResolved = false;

    this.keys = {};
    this.lastShot = 0;
    this.shotCooldown = 250;
    this.fireReadyAt = 0;

    this._resize();
    this._initStars();
    window.addEventListener('resize', () => this._resize());
  }

  _resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width;
    this.canvas.height = rect.height;
    this.ship.x = this.canvas.width / 2;
    this.ship.y = this.canvas.height - 90;
  }

  _initStars() {
    this.stars = Array.from({ length: 80 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.3 + 0.1,
    }));
  }

  start() {
    this.state = 'playing';
    this.score = 0;
    this.lives = 3;
    this.streak = 0;
    this.wave = 0;
    this.math = new MathEngine();
    this.asteroids = [];
    this.lasers = [];
    this.particles = [];
    this.keys['Space'] = false;
    this.fireReadyAt = Date.now() + 800;
    this._nextWave();
  }

  _nextWave() {
    this.wave++;
    if (this.wave > this.maxWaves) {
      this.state = 'victory';
      return;
    }
    this.waveResolved = false;
    this.problem = this.math.generateProblem();
    this.waveStartTime = Date.now();
    this.fireReadyAt = Date.now() + 500;
    this.asteroids = this.problem.choices.map((choice, i) => ({
      answer: choice,
      x: (this.canvas.width / (this.problem.choices.length + 1)) * (i + 1),
      y: -60 - Math.random() * 80,
      w: 70,
      h: 70,
      speed: 0.6 + this.wave * 0.12 + Math.random() * 0.3,
      wobble: Math.random() * Math.PI * 2,
      hit: false,
    }));
  }

  handleKeyDown(e) {
    if (e.code === 'Space') e.preventDefault();

    if (this.state === 'start' && (e.code === 'Space' || e.code === 'Enter')) {
      this.start();
      return;
    }
    if ((this.state === 'gameover' || this.state === 'victory') && (e.code === 'Space' || e.code === 'Enter')) {
      this.state = 'start';
      this.keys['Space'] = false;
      return;
    }

    this.keys[e.code] = true;

    if (this.state === 'playing' && e.code === 'Space') {
      this.fire();
    }
  }

  handleKeyUp(e) {
    this.keys[e.code] = false;
  }

  moveLeft() {
    if (this.state !== 'playing') return;
    this.ship.x = Math.max(this.ship.w / 2 + 10, this.ship.x - this.ship.speed);
  }

  moveRight() {
    if (this.state !== 'playing') return;
    this.ship.x = Math.min(this.canvas.width - this.ship.w / 2 - 10, this.ship.x + this.ship.speed);
  }

  fire() {
    if (this.state !== 'playing') return;
    const now = Date.now();
    if (now < this.fireReadyAt) return;
    if (now - this.lastShot < this.shotCooldown) return;
    this.lastShot = now;
    this.lasers.push({
      x: this.ship.x,
      y: this.ship.y - 30,
      w: 4,
      h: 20,
      speed: 12,
    });
  }

  update(dt) {
    if (this.shake > 0) this.shake -= dt * 0.01;

    this.stars.forEach((s) => {
      s.y += s.speed * dt * 0.05;
      if (s.y > 1) {
        s.y = 0;
        s.x = Math.random();
      }
    });

    if (this.overlayTimer > 0) {
      this.overlayTimer -= dt;
      if (this.overlayTimer <= 0) this.overlay = null;
    }

    if (this.state !== 'playing') return;

    if (this.keys['ArrowLeft'] || this.keys['KeyA']) this.moveLeft();
    if (this.keys['ArrowRight'] || this.keys['KeyD']) this.moveRight();
    if (this.keys['Space']) this.fire(); // hold Space for rapid fire after grace period

    this.lasers = this.lasers.filter((l) => {
      l.y -= l.speed;
      return l.y > -20;
    });

    for (const ast of this.asteroids) {
      if (ast.hit) continue;
      ast.y += ast.speed;
      ast.wobble += 0.03;
      ast.x += Math.sin(ast.wobble) * 0.5;

      if (!this.waveResolved && ast.y > this.canvas.height + 40) {
        this._onMiss();
        ast.hit = true;
      }
    }

    for (const laser of this.lasers) {
      for (const ast of this.asteroids) {
        if (ast.hit) continue;
        const dx = laser.x - ast.x;
        const dy = laser.y - ast.y;
        if (Math.abs(dx) < ast.w / 2 + 4 && Math.abs(dy) < ast.h / 2 + 10) {
          laser.y = -999;
          ast.hit = true;
          const correct = ast.answer === this.problem.answer;
          this.math.recordAnswer(correct);
          if (correct) this._onCorrect(ast);
          else this._onWrong(ast);
        }
      }
    }

    this.asteroids = this.asteroids.filter((a) => !a.hit || a.y < this.canvas.height + 100);
    this.lasers = this.lasers.filter((l) => l.y > -20);

    this.particles = this.particles.filter((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= dt * 0.003;
      p.vy += 0.05;
      return p.life > 0;
    });

    if (this.waveResolved && !this.overlay) {
      this._clearWave();
    }
  }

  _clearWave() {
    this.score += 200;
    this.overlay = `WAVE ${this.wave} CLEAR! +200`;
    this.overlayTimer = 1500;
    this.asteroids = [];
    this.lasers = [];
    setTimeout(() => {
      if (this.state === 'playing') this._nextWave();
    }, 1500);
  }

  _onCorrect(ast) {
    this.waveResolved = true;
    this.streak = Math.min(this.streak + 1, 5);
    const mult = this.streak;
    let pts = 100 * mult;
    const elapsed = Date.now() - this.waveStartTime;
    if (elapsed < 3000) pts += 50;
    this.score += pts;
    this._spawnParticles(ast.x, ast.y, COLORS.correct, 20);
    this._spawnScorePopup(ast.x, ast.y, `+${pts}`);
    for (const other of this.asteroids) {
      if (!other.hit) {
        this._spawnParticles(other.x, other.y, COLORS.correct, 8);
        other.hit = true;
      }
    }
  }

  _onWrong(ast) {
    this.streak = 0;
    this.lives--;
    this.shake = 8;
    this._spawnParticles(ast.x, ast.y, COLORS.wrong, 15);
    if (this.lives <= 0) this.state = 'gameover';
  }

  _onMiss() {
    this.streak = 0;
    this.lives--;
    this.shake = 6;
    this.math.recordAnswer(false);
    if (this.lives <= 0) this.state = 'gameover';
  }

  _spawnParticles(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4 + 1;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        life: 1,
        size: Math.random() * 4 + 2,
      });
    }
  }

  _spawnScorePopup(x, y, text) {
    this.particles.push({
      x,
      y,
      vx: 0,
      vy: -1.5,
      color: COLORS.correct,
      life: 1.5,
      size: 0,
      text,
    });
  }

  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    ctx.save();
    if (this.shake > 0) {
      ctx.translate((Math.random() - 0.5) * this.shake, (Math.random() - 0.5) * this.shake);
    }

    ctx.fillStyle = COLORS.bg;
    ctx.fillRect(0, 0, w, h);

    for (const s of this.stars) {
      ctx.fillStyle = `rgba(255,255,255,${0.3 + s.size * 0.2})`;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.size, 0, Math.PI * 2);
      ctx.fill();
    }

    if (this.state === 'start') {
      this._drawStartScreen();
      ctx.restore();
      return;
    }

    if (this.state === 'gameover' || this.state === 'victory') {
      this._drawEndScreen();
      ctx.restore();
      return;
    }

    if (this.problem) {
      ctx.fillStyle = 'rgba(108, 92, 231, 0.3)';
      ctx.fillRect(0, 55, w, 50);
      ctx.fillStyle = COLORS.text;
      ctx.font = 'bold 28px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(this.problem.text, w / 2, 88);
    }

    for (const ast of this.asteroids) {
      if (ast.hit) continue;
      const img = this.assets.asteroid;
      if (img.complete) {
        ctx.drawImage(img, ast.x - ast.w / 2, ast.y - ast.h / 2, ast.w, ast.h);
      } else {
        ctx.fillStyle = '#8b7355';
        ctx.beginPath();
        ctx.arc(ast.x, ast.y, ast.w / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = COLORS.text;
      ctx.font = 'bold 22px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(ast.answer), ast.x, ast.y + 8);
    }

    for (const laser of this.lasers) {
      ctx.fillStyle = COLORS.laser;
      ctx.shadowColor = COLORS.laser;
      ctx.shadowBlur = 10;
      ctx.fillRect(laser.x - laser.w / 2, laser.y, laser.w, laser.h);
      ctx.shadowBlur = 0;
    }

    const shipImg = this.assets.spaceship;
    if (shipImg.complete) {
      ctx.drawImage(shipImg, this.ship.x - this.ship.w / 2, this.ship.y - this.ship.h / 2, this.ship.w, this.ship.h);
    } else {
      ctx.fillStyle = '#0984e3';
      ctx.beginPath();
      ctx.moveTo(this.ship.x, this.ship.y - 30);
      ctx.lineTo(this.ship.x - 25, this.ship.y + 20);
      ctx.lineTo(this.ship.x + 25, this.ship.y + 20);
      ctx.closePath();
      ctx.fill();
    }

    if (this.streak >= 3) {
      ctx.strokeStyle = `rgba(253, 203, 110, ${0.4 + Math.sin(Date.now() * 0.005) * 0.3})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(this.ship.x, this.ship.y, 40, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (const p of this.particles) {
      if (p.text) {
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.font = 'bold 20px Nunito, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(p.text, p.x, p.y);
        ctx.globalAlpha = 1;
      } else {
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    if (this.overlay) {
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = COLORS.correct;
      ctx.font = 'bold 36px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(this.overlay, w / 2, h / 2);
    }

    ctx.restore();
  }

  _drawStartScreen() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.fillStyle = COLORS.text;
    ctx.font = 'bold 48px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Asteroid Math Rescue', w / 2, h / 2 - 60);
    ctx.font = '20px Nunito, sans-serif';
    ctx.fillStyle = '#a29bfe';
    ctx.fillText('Blast asteroids with the correct answer!', w / 2, h / 2 - 10);
    ctx.fillStyle = COLORS.correct;
    ctx.font = 'bold 24px Fredoka, sans-serif';
    const pulse = 0.8 + Math.sin(Date.now() * 0.004) * 0.2;
    ctx.globalAlpha = pulse;
    ctx.fillText('▶  PRESS SPACE TO PLAY', w / 2, h / 2 + 50);
    ctx.globalAlpha = 1;
    ctx.font = '14px Nunito, sans-serif';
    ctx.fillStyle = '#636e72';
    ctx.fillText('A/D or ←/→ to move  •  SPACE to fire', w / 2, h / 2 + 90);
  }

  _drawEndScreen() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const victory = this.state === 'victory';
    ctx.fillStyle = victory ? COLORS.correct : COLORS.wrong;
    ctx.font = 'bold 42px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(victory ? '🏆 MISSION COMPLETE!' : '💫 GAME OVER', w / 2, h / 2 - 60);
    ctx.fillStyle = COLORS.text;
    ctx.font = '24px Nunito, sans-serif';
    ctx.fillText(`Score: ${this.score}`, w / 2, h / 2 - 10);
    ctx.fillText(`Accuracy: ${this.math.accuracy}%`, w / 2, h / 2 + 25);
    ctx.fillText(`Waves cleared: ${Math.min(this.wave, this.maxWaves)}/${this.maxWaves}`, w / 2, h / 2 + 55);
    ctx.fillStyle = COLORS.correct;
    ctx.font = 'bold 20px Fredoka, sans-serif';
    ctx.fillText('PRESS SPACE TO PLAY AGAIN', w / 2, h / 2 + 110);
  }

  getHud() {
    return {
      score: this.score,
      streak: this.streak,
      lives: this.lives,
      wave: Math.min(this.wave, this.maxWaves),
      maxWaves: this.maxWaves,
      tier: this.math.tier + 1,
      state: this.state,
    };
  }
}
