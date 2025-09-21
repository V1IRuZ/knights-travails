# knights-travails

The goal of this project was to implement a function called `knightMoves` that calculates and displays the shortest possible path a knight can take from one square to another on a standard 8×8 chessboard. The knight’s movement rules were modeled as a graph, where each square represents a vertex and each valid knight move forms an edge between vertices.

To find the shortest path, the project used the Breadth-First Search (BFS) algorithm, which is ideal for unweighted graphs. BFS ensures that the first time a destination is reached, it’s via the shortest possible route. Each move was tracked using parent references, allowing the full path to be reconstructed once the target square was found.

The final output displays the number of moves taken and the sequence of squares visited by the knight along the way.