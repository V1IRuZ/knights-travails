class Node {
  constructor(row, column, parent = null) {
    this.coordinates = [row, column];
    this.row = row;
    this.column = column;
    this.adjacencyList = this.getAdjacencies();
    this.parent = parent;
  }

  getAdjacencies() {
    // All moves of the knight pawn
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

    // Return all possible moves that are on the game board
    return moves.filter(([r, c]) => r >= 0 && r < 8 && c >= 0 && c < 8);
  }
}