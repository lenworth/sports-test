const TIERS = [
  { ops: ['+', '-'], range: [1, 20] },
  { ops: ['+', '-', '×'], range: [1, 12] },
  { ops: ['+', '-', '×', '÷'], range: [2, 50] },
];

export class MathEngine {
  constructor() {
    this.tier = 0;
    this.history = [];
    this.totalCorrect = 0;
    this.totalAnswered = 0;
  }

  recordAnswer(correct) {
    this.history.push(correct);
    if (this.history.length > 8) this.history.shift();
    this.totalAnswered++;
    if (correct) this.totalCorrect++;
    this._adaptTier();
  }

  _adaptTier() {
    if (this.history.length < 4) return;
    const accuracy = this.history.filter(Boolean).length / this.history.length;
    if (accuracy >= 0.75 && this.tier < TIERS.length - 1) this.tier++;
    else if (accuracy < 0.45 && this.tier > 0) this.tier--;
  }

  get accuracy() {
    return this.totalAnswered ? Math.round((this.totalCorrect / this.totalAnswered) * 100) : 0;
  }

  generateProblem() {
    const { ops, range } = TIERS[this.tier];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a = rand(range[0], range[1]);
    let b = rand(range[0], range[1]);
    let answer;

    switch (op) {
      case '+':
        answer = a + b;
        break;
      case '-':
        if (a < b) [a, b] = [b, a];
        answer = a - b;
        break;
      case '×':
        a = rand(1, 12);
        b = rand(1, 12);
        answer = a * b;
        break;
      case '÷':
        b = rand(2, 12);
        answer = rand(2, 12);
        a = answer * b;
        break;
    }

    const choices = this._buildChoices(answer, range);
    return {
      text: `${a} ${op} ${b} = ?`,
      answer,
      choices: shuffle(choices),
      tier: this.tier,
    };
  }

  _buildChoices(answer, range) {
    const set = new Set([answer]);
    const offsets = [1, -1, 2, -2, 3, -3, 5, -5];
    while (set.size < 4) {
      const offset = offsets[Math.floor(Math.random() * offsets.length)];
      const candidate = answer + offset;
      if (candidate >= 0 && candidate !== answer) set.add(candidate);
      else set.add(rand(range[0], Math.min(range[1], answer + 10)));
    }
    return [...set].slice(0, 4);
  }
}

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
