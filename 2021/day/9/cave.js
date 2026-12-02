const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const grid = contents
  .split("\n")
  .map((str) => str.split("").map((val) => parseInt(val, 10)));

let lowPointsSum = 0;

for (let i = 0; i < grid.length; i++) {
  for (let j = 0; j < grid[i].length; j++) {
    if (
      [grid[i - 1]?.[j], grid[i + 1]?.[j], grid[i][j - 1], grid[i][j + 1]]
        .filter((val) => typeof val === "number")
        .every((val) => val > grid[i][j])
    ) {
      lowPointsSum += 1 + grid[i][j];
    }
  }
}

console.log(lowPointsSum);

// part 2

let basinSizes = [];

for (let i = 0; i < grid.length; i++) {
  for (let j = 0; j < grid[i].length; j++) {
    let basinSize = 0;

    if (
      [grid[i - 1]?.[j], grid[i + 1]?.[j], grid[i][j - 1], grid[i][j + 1]]
        .filter((val) => typeof val === "number")
        .every((val) => val > grid[i][j])
    ) {
      basinSize = 1;

      const checkedPoints = [`${i},${j}`];

      const checkSurroundingPoints = (row, col) => {
        const pointsToCheck = [
          [row - 1, col],
          [row + 1, col],
          [row, col - 1],
          [row, col + 1],
        ].filter(
          ([y, x]) =>
            y >= 0 &&
            y < grid.length &&
            x >= 0 &&
            x < grid[0].length &&
            grid[y][x] > grid[row][col] && // new point to check is higher than the current point
            grid[y][x] < 9 &&
            !checkedPoints.includes(`${y},${x}`)
        );

        basinSize += pointsToCheck.length;
        checkedPoints.push(...pointsToCheck.map(([y, x]) => `${y},${x}`));

        pointsToCheck.forEach(([y, x]) => checkSurroundingPoints(y, x));
      };

      checkSurroundingPoints(i, j);

      basinSizes.push(basinSize);
    }
  }
}

console.log(
  basinSizes
    .sort((a, b) => b - a)
    .slice(0, 3)
    .reduce((acc, val) => acc * val, 1)
);
