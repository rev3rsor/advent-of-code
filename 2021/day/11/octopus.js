const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const grid = contents
  .split("\n")
  .map((line) => line.split("").map((val) => parseInt(val, 10)));

const increment = (prev) => {
  if (prev !== -1) {
    return prev + 1;
  }

  return prev;
};

let flashes = 0;

const runTick = (grid) => {
  let flashesThisStep = 0;

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      const triggerIncrement = (row, col) => {
        grid[row][col] = increment(grid[row][col]);

        if (grid[row][col] > 9) {
          flashesThisStep++;
          grid[row][col] = -1;

          [
            [row - 1, col - 1],
            [row - 1, col],
            [row - 1, col + 1],
            [row, col - 1],
            [row, col + 1],
            [row + 1, col - 1],
            [row + 1, col],
            [row + 1, col + 1],
          ]
            .filter(
              ([y, x]) =>
                y >= 0 && y < grid.length && x >= 0 && x < grid[i].length
            )
            .forEach(([y, x]) => triggerIncrement(y, x));
        }
      };

      triggerIncrement(i, j);
    }
  }

  // reset to 0 before next tick
  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      if (grid[i][j] === -1) {
        grid[i][j] = 0;
      }
    }
  }

  flashes += flashesThisStep;
  return flashesThisStep;
};

// for (let i = 0; i < 100; i++) {
//   const flashesThisStep = runTick(grid);
//   if (flashesThisStep === grid.length * grid[0].length) {
//     console.log(i);
//   }
// }

// console.log(flashes);

// part 2

let i = 0;

while (true) {
  const flashesThisStep = runTick(grid);
  if (flashesThisStep === grid.length * grid[0].length) {
    console.log(i);
    break;
  }
  i++;
}
