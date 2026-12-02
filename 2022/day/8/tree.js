const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const grid = contents.split("\n").map((line) => line.split("").map(Number));

let numVisible = 0;

const isVisible = (grid, row, col) => {
  const above = new Array(row).fill(0).map((elm, idx) => grid[idx][col]);
  const below = new Array(grid.length - row - 1)
    .fill(0)
    .map((elm, idx) => grid[idx + row + 1][col]);
  const left = new Array(col).fill(0).map((elm, idx) => grid[row][idx]);
  const right = new Array(grid[row].length - col - 1)
    .fill(0)
    .map((elm, idx) => grid[row][idx + col + 1]);

  return [above, below, left, right].some((arr) =>
    arr.every((elm) => elm < grid[row][col])
  );
};

for (let i = 0; i < grid.length; i++) {
  for (let j = 0; j < grid[i].length; j++) {
    if (isVisible(grid, i, j)) {
      numVisible += 1;
    }
  }
}

console.log(numVisible);

// part 2

const getCount = (arr, val) => {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    count++;
    if (arr[i] >= val) {
      break;
    }
  }

  return count;
};

const getScore = (grid, row, col) => {
  const above = new Array(row)
    .fill(0)
    .map((elm, idx) => grid[idx][col])
    .reverse();
  const below = new Array(grid.length - row - 1)
    .fill(0)
    .map((elm, idx) => grid[idx + row + 1][col]);
  const left = new Array(col)
    .fill(0)
    .map((elm, idx) => grid[row][idx])
    .reverse();
  const right = new Array(grid[row].length - col - 1)
    .fill(0)
    .map((elm, idx) => grid[row][idx + col + 1]);

  return [above, below, left, right].reduce(
    (product, arr) => product * getCount(arr, grid[row][col]),
    1
  );
};

let maxScore = 0;

for (let i = 1; i < grid.length - 1; i++) {
  for (let j = 1; j < grid[i].length - 1; j++) {
    const score = getScore(grid, i, j);
    if (score > maxScore) {
      maxScore = score;
    }
  }
}

console.log(maxScore);
