class Node {
  constructor(row, column, parent = null) {
    this.row = row;
    this.column = column;
    this.coordinates = `[${this.row}, ${this.column}]`;
    this.adjacencyList = this.getAdjacencies();
    this.parent = parent;
  }

  getAdjacencies() {
    // All possible moves of the knight pawn.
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

    const minPos = 0;
    const maxPos = 8;

    // Return all possible moves that are on the game board (Range 0 - 8).
    return moves.filter(
      ([r, c]) => r >= minPos && r < maxPos && c >= minPos && c < maxPos
    );
  }
}

const showPath = (node) => {
  let currentNode = node;
  let pathMoves = -1;
  let path = [];

  while (currentNode) {
    pathMoves++;
    path.push(currentNode.coordinates);
    currentNode = currentNode.parent;
  }

  const pathStartToFinish = path.reverse().join(" --> ");

  return {
    pathMoves,
    pathStartToFinish,
  };
};

const knightMoves = (start, end) => {
  const startNode = new Node(start[0], start[1]);
  const endLocation = `[${end[0]}, ${end[1]}]`;

  // bfs traversal
  let queue = [startNode];
  let visited = new Set();

  while (queue.length > 0) {
    const current = queue.shift();

    if (current.coordinates === endLocation) {
      return showPath(current);
    }

    for (const adj of current.adjacencyList) {
      const position = `[${adj[0]}, ${adj[1]}]`;
      if (!visited.has(position)) {
        visited.add(position);
        const newNode = new Node(adj[0], adj[1], current);
        queue.push(newNode);
      }
    }
  }
};

const validateInputs = (position) => {
  if (!Array.isArray(position) || position.length !== 2) {
    throw new Error("Coordinates must be an array length of 2");
  }

  const [row, col] = position;
  if (
    typeof row !== "number" ||
    typeof col !== "number" ||
    row < 0 ||
    row > 7 ||
    col < 0 ||
    col > 7
  ) {
    throw new Error(`Coordinate values must be numbers between 0 and 7`);
  }
};

const runTests = (startPos, endPos) => {
  try {
    validateInputs(startPos);
    validateInputs(endPos);
    const test = knightMoves(startPos, endPos);
    console.log(`You made it in ${test.pathMoves} moves! Here's your path:`);
    console.log(test.pathStartToFinish);
  } catch (error) {
    console.error("Input error:", error.message);
  }
};

runTests([0, 0], [7, 7]);