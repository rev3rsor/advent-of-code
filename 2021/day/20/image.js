const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const [algorithm, gridRaw] = contents.split("\n\n");

const padGrid = (grid, padChar, padAmount = 3) => [
  ...new Array(padAmount).fill(padChar.repeat(grid[0].length + padAmount * 2)),
  ...grid.map(
    (str) => `${padChar.repeat(padAmount)}${str}${padChar.repeat(padAmount)}`
  ),
  ...new Array(padAmount).fill(padChar.repeat(grid[0].length + padAmount * 2)),
];

let infiniteChar = ".";
const initialGrid = padGrid(gridRaw.split("\n"), infiniteChar);

const getNewInfiniteChar = (prevInfiniteChar) => {
  if (prevInfiniteChar === ".") {
    return algorithm[0];
  }

  if (prevInfiniteChar === "#") {
    return algorithm[algorithm.length - 1];
  }
};

const getNewChar = (grid, rowIdx, colIdx) => {
  const str = [
    grid[rowIdx - 1][colIdx - 1],
    grid[rowIdx - 1][colIdx],
    grid[rowIdx - 1][colIdx + 1],
    grid[rowIdx][colIdx - 1],
    grid[rowIdx][colIdx],
    grid[rowIdx][colIdx + 1],
    grid[rowIdx + 1][colIdx - 1],
    grid[rowIdx + 1][colIdx],
    grid[rowIdx + 1][colIdx + 1],
  ]
    .map((char) => (char === "#" ? 1 : 0))
    .join("");

  return algorithm[parseInt(str, 2)];
};

const iterate = (grid) => {
  infiniteChar = getNewInfiniteChar(infiniteChar);

  const newGrid = grid.map((row, rowIdx) =>
    row
      .split("")
      .map((char, colIdx) => {
        if (
          rowIdx < 2 ||
          colIdx < 2 ||
          rowIdx >= grid.length - 2 ||
          colIdx >= row.length - 2
        ) {
          return infiniteChar;
        }

        return getNewChar(grid, rowIdx, colIdx);
      })
      .join("")
  );

  return padGrid(newGrid, infiniteChar);
};

let finalGrid = [...initialGrid];

// for (let i = 0; i < 2; i++) {
//   finalGrid = iterate(finalGrid);
// }

for (let i = 0; i < 50; i++) {
  finalGrid = iterate(finalGrid);
}

console.log(
  finalGrid.reduce(
    (sum, line) =>
      (sum += line
        .split("")
        .reduce((lineSum, char) => lineSum + (char === "#" ? 1 : 0), 0)),
    0
  )
);
