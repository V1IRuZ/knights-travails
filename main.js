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

const showPath = (node) => {
  let currentNode = node;
  let pathMoves = -1;
  let path = [];

  while (currentNode) {
    pathMoves++;
    path.push(`[${currentNode.row}, ${currentNode.column}]`);
    currentNode = currentNode.parent;
  }

  const pathStartToFinish = path.reverse().join(" --> ");

  return {
    pathMoves,
    pathStartToFinish,
  };
};

function knightMoves(start, end) {
  const headNode = new Node(start[0], start[1]);
  const endLocation = `${end[0]},${end[1]}`;

  let queue = [headNode];
  let visited = new Set();

  while (queue.length > 0) {
    const current = queue.shift();

    if (`${current.row},${current.column}` === endLocation) {
      return showPath(current);
    }

    for (const adj of current.adjacencyList) {
      const position = `${adj[0]},${adj[1]}`;
      if (!visited.has(position)) {
        visited.add(position);
        const newNode = new Node(adj[0], adj[1], current);
        queue.push(newNode);
      }
    }
  }
}

const test = knightMoves([3, 3], [4, 3]);
console.log(`You made it in ${test.pathMoves} moves! Here's your path:`);
console.log(test.pathStartToFinish);