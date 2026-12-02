const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const lines = contents
  .split("\n")
  .map((line) =>
    line
      .split(" -> ")
      .flatMap((part) => part.split(",").map((val) => parseInt(val, 10)))
  );

const createGrid = (lines) => {
  const grid = [];
  lines.forEach(([x1, y1, x2, y2]) => {
    // horizontal
    if (y1 === y2) {
      for (let i = Math.min(x1, x2); i <= Math.max(x1, x2); i++) {
        if (!grid[y1]) {
          grid[y1] = [];
        }
        grid[y1][i] = (grid[y1][i] ?? 0) + 1;
      }
    }
    // vertical
    else if (x1 === x2) {
      for (let i = Math.min(y1, y2); i <= Math.max(y1, y2); i++) {
        if (!grid[i]) {
          grid[i] = [];
        }
        grid[i][x1] = (grid[i][x1] ?? 0) + 1;
      }
    }
  });

  return grid;
};

console.log(
  createGrid(lines).reduce(
    (sum, row) => (sum += row.filter((val) => val > 1).length),
    0
  )
);

// part 2

const createGrid2 = (lines) => {
  const grid = [];
  lines.forEach(([x1, y1, x2, y2]) => {
    // horizontal
    if (y1 === y2) {
      for (let i = Math.min(x1, x2); i <= Math.max(x1, x2); i++) {
        if (!grid[y1]) {
          grid[y1] = [];
        }
        grid[y1][i] = (grid[y1][i] ?? 0) + 1;
      }
    }
    // vertical
    else if (x1 === x2) {
      for (let i = Math.min(y1, y2); i <= Math.max(y1, y2); i++) {
        if (!grid[i]) {
          grid[i] = [];
        }
        grid[i][x1] = (grid[i][x1] ?? 0) + 1;
      }
    }
    // diagonal
    else if (Math.abs(x1 - x2) === Math.abs(y1 - y2)) {
      for (
        let i = x1, j = y1;
        x2 > x1 ? i <= x2 : i >= x2;
        x2 > x1 ? i++ : i--, y2 > y1 ? j++ : j--
      ) {
        if (!grid[j]) {
          grid[j] = [];
        }
        grid[j][i] = (grid[j][i] ?? 0) + 1;
      }
    }
  });

  return grid;
};

console.log(
  createGrid2(lines).reduce(
    (sum, row) => (sum += row.filter((val) => val > 1).length),
    0
  )
);
