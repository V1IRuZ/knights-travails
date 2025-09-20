class Node {
  constructor(x, y) {
    this.coordinates = [x, y];
    this.row = x;
    this.column = y;
    this.adjacencyList = this.getAdjacencies();
  }

  getAdjacencies() {
    const moves = [
      [this.row + 2, this.column - 1],
      [this.row + 2, this.column + 1],
      [this.row + 1, this.column - 2],
      [this.row + 1, this.column + 2],
      [this.row - 1, this.column - 2],
      [this.row - 1, this.column + 2],
      [this.row - 2, this.column - 1],
      [this.row - 2, this.column + 1],
    ];

    return moves.filter(([r, c]) => r >= 0 && r < 8 && c >= 0 && c < 8);
  }
}

const knight = new Node(3, 3);
console.log(knight);