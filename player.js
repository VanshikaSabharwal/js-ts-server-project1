// player.js
let playerCounter = 0;

export default class Player {
  constructor(symbol) {
    this.symbol = symbol;
    this.x = null;
    this.y = null;
    this.isAlive = true;
  }

  static create() {
    const symbol = String.fromCharCode(65 + playerCounter++); // A, B, C, D...
    return new Player(symbol);
  }

  setPosition(x, y) {
    this.x = x;
    this.y = y;
  }

  moveTowards(targetX, targetY, gridWidth, gridHeight) {
    if (!this.isAlive) return;

    const dx = Math.sign(targetX - this.x);
    const dy = Math.sign(targetY - this.y);

    const newX = this.x + dx;
    const newY = this.y + dy;

    // Keep player inside grid bounds
    if (newX >= 0 && newX < gridHeight && newY >= 0 && newY < gridWidth) {
      this.x = newX;
      this.y = newY;
    }
  }
}
