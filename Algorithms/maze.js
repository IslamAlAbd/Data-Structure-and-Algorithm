function solveMaze(maze) {
  const n = maze.length;
  const visited = Array.from({ length: n }, () => Array(n).fill(false));
  const paths = [];

  function backtrack(row, col, path) {
    // base case: reached destination ✅
    if (row === n - 1 && col === n - 1) {
      paths.push(path);
      return;
    }

    // directions: Down, Up, Right, Left
    const dirs = [
      [1, 0, "D"],
      [-1, 0, "U"],
      [0, 1, "R"],
      [0, -1, "L"],
    ];

    // dr = row delta (change in row)
    // dc = col delta (change in col)
    // dir = the direction letter
    for (const [dr, dc, dir] of dirs) {
      const nr = row + dr;
      const nc = col + dc;

      // check bounds, walls, and visited
      if (nr < 0 || nc < 0 || nr >= n || nc >= n) continue; // out of bounds
      if (maze[nr][nc] === 0) continue; // wall
      if (visited[nr][nc]) continue; // already used

      visited[nr][nc] = true;
      backtrack(nr, nc, path + dir); // explore
      visited[nr][nc] = false; // backtrack
    }
  }

  visited[0][0] = true;
  backtrack(0, 0, "");
  return paths;
}
const maze = [
  [1, 1, 0, 0],
  [1, 1, 1, 1],
  [1, 1, 0, 0],
  [0, 1, 1, 1],
];

const result = solveMaze(maze);

console.log(result.join(" "));
