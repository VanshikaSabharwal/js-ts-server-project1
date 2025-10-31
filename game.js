// game.js
import readline from "readline";

export default class Game {
  constructor(id, rows, cols) {
    this.id = id;
    this.rows = rows;
    this.cols = cols;
    this.players = [];
    this.turn = 0;
    this.interval = null;
    this.destination = this.getRandomEmptyPosition();
  }

  static gameCounter = 1;

  static create(rows, cols) {
    return new Game(Game.gameCounter++, rows, cols);
  }

  getRandomEmptyPosition() {
    const x = Math.floor(Math.random() * this.rows);
    const y = Math.floor(Math.random() * this.cols);
    return { x, y };
  }

  addPlayer(player) {
    const pos = this.getRandomEmptyPosition();
    player.setPosition(pos.x, pos.y);
    this.players.push(player);
  }

  render() {
    const grid = Array.from({ length: this.rows }, () => Array(this.cols).fill("_"));

    for (const player of this.players) {
      if (player.isAlive) grid[player.x][player.y] = player.symbol;
    }

    grid[this.destination.x][this.destination.y] = "X";

    console.log(`\nGame ${String(this.id).padStart(2, "0")} Turn ${String(this.turn).padStart(3, "0")}:`);
    console.log("");
    for (const row of grid) console.log(row.join(" "));
  }

  checkCollisions() {
    const positions = new Map();

    for (const player of this.players) {
      if (!player.isAlive) continue;
      const key = `${player.x},${player.y}`;

      if (positions.has(key)) {
        // Collision detected
        const other = positions.get(key);
        other.isAlive = false;
        player.isAlive = false;
      } else {
        positions.set(key, player);
      }
    }
  }

  checkWinner() {
    for (const player of this.players) {
      if (player.isAlive && player.x === this.destination.x && player.y === this.destination.y) {
        console.log(`\n🎉 Player ${player.symbol} wins Game ${this.id}!\n`);
        return true;
      }
    }
    return false;
  }

  nextTurn() {
    this.turn++;
    for (const player of this.players) {
      player.moveTowards(this.destination.x, this.destination.y, this.cols, this.rows);
    }

    this.checkCollisions();
    this.render();

    if (this.checkWinner()) {
      clearInterval(this.interval);
    }

    // Remove dead players
    this.players = this.players.filter(p => p.isAlive);
  }

  start() {
    this.render();
    this.interval = setInterval(() => this.nextTurn(), 5000);
  }
}
