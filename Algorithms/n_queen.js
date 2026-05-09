/**
 * Solves the n-queens problem and returns all distinct solutions.
 * @param {number} n - The size of the chessboard.
 * @return {number[][]} - A list of solutions, each solution is an array of column indices.
 */
function solveNQueens(n) {
    const solutions = [];
    const board = new Array(n).fill(0).map(() => new Array(n).fill('.'));
    const cols = new Set();
    const diag1 = new Set();
    const diag2 = new Set();

    function backtrack(row) {
        if (row === n) {
            const solution = board.map(r => r.join(''));
            solutions.push(solution);
            return;
        }

        for (let col = 0; col < n; col++) {
            if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) {
                continue;
            }

            board[row][col] = 'Q';
            cols.add(col);
            diag1.add(row - col);
            diag2.add(row + col);

            backtrack(row + 1);

            board[row][col] = '.';
            cols.delete(col);
            diag1.delete(row - col);
            diag2.delete(row + col);
        }
    }

    backtrack(0);
    return solutions;
}

console.log(solveNQueens(4));