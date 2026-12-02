const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

let grid = contents.split("\n").map((line) => line.split(""));

const padGrid = (grid) => [
  new Array(grid[0].length + 2).fill("."),
  ...grid.map((line) => [".", ...line, "."]),
  new Array(grid[0].length + 2).fill("."),
];

const directionPriority = ["north", "south", "west", "east"];

const runStep = (grid) => {
  const newGrid = [
    grid[0].every((elm) => elm === "."),
    grid[grid.length - 1].every((elm) => elm === "."),
    grid.map((line) => line[0]).every((elm) => elm === "."),
    grid.map((line) => line[line.length - 1]).every((elm) => elm === "."),
  ].every((elm) => elm)
    ? grid
    : padGrid(grid);

  const elfDestinations = {};

  newGrid.forEach((line, row) =>
    line.forEach((char, col) => {
      if (
        char !== "#" ||
        [
          newGrid[row - 1][col - 1],
          newGrid[row - 1][col],
          newGrid[row - 1][col + 1],
          newGrid[row][col - 1],
          newGrid[row][col + 1],
          newGrid[row + 1][col - 1],
          newGrid[row + 1][col],
          newGrid[row + 1][col + 1],
        ].every((elm) => elm === ".")
      ) {
        return;
      }

      findDirection: for (let i = 0; i < directionPriority.length; i++) {
        switch (directionPriority[i]) {
          case "north": {
            if (
              newGrid[row - 1][col - 1] === "." &&
              newGrid[row - 1][col] === "." &&
              newGrid[row - 1][col + 1] === "."
            ) {
              elfDestinations[[row, col].join(",")] = [row - 1, col].join(",");
              break findDirection;
            }
          }
          case "south": {
            if (
              newGrid[row + 1][col - 1] === "." &&
              newGrid[row + 1][col] === "." &&
              newGrid[row + 1][col + 1] === "."
            ) {
              elfDestinations[[row, col].join(",")] = [row + 1, col].join(",");
              break findDirection;
            }
          }
          case "west": {
            if (
              newGrid[row - 1][col - 1] === "." &&
              newGrid[row][col - 1] === "." &&
              newGrid[row + 1][col - 1] === "."
            ) {
              elfDestinations[[row, col].join(",")] = [row, col - 1].join(",");
              break findDirection;
            }
          }
          case "east": {
            if (
              newGrid[row - 1][col + 1] === "." &&
              newGrid[row][col + 1] === "." &&
              newGrid[row + 1][col + 1] === "."
            ) {
              elfDestinations[[row, col].join(",")] = [row, col + 1].join(",");
              break findDirection;
            }
          }
        }
      }
    })
  );

  directionPriority.push(directionPriority.shift());

  const allDestinations = Object.values(elfDestinations);

  const elfMovement = Object.entries(elfDestinations).filter(
    ([elf, destination]) =>
      allDestinations.indexOf(destination) ===
      allDestinations.lastIndexOf(destination)
  );

  if (elfMovement.length === 0) {
    return "done";
  }

  elfMovement.forEach(([elf, destination]) => {
    const [elfRow, elfCol] = elf.split(",").map(Number);
    const [destinationRow, destinationCol] = destination.split(",").map(Number);
    newGrid[elfRow][elfCol] = ".";
    newGrid[destinationRow][destinationCol] = "#";
  });

  return newGrid;
};

// for (let i = 0; i < 10; i++) {
//   grid = runStep(grid);
// }

const minRow = ((grid) => {
  for (let i = 0; i < grid.length; i++) {
    if (grid[i].includes("#")) {
      return i;
    }
  }
})(grid);

const maxRow = ((grid) => {
  for (let i = grid.length - 1; i >= 0; i--) {
    if (grid[i].includes("#")) {
      return i;
    }
  }
})(grid);

const minCol = ((grid) => {
  for (let i = 0; i < grid[0].length; i++) {
    if (grid.map((line) => line[i]).includes("#")) {
      return i;
    }
  }
})(grid);

const maxCol = ((grid) => {
  for (let i = grid.length - 1; i >= 0; i--) {
    if (grid.map((line) => line[i]).includes("#")) {
      return i;
    }
  }
})(grid);

let squares = 0;
for (let i = minRow; i <= maxRow; i++) {
  for (let j = minCol; j <= maxCol; j++) {
    if (grid[i][j] === ".") {
      squares++;
    }
  }
}

// console.log(squares);

// part 2

let iterations = 0;

while (grid !== "done") {
  grid = runStep(grid);
  iterations++;
}

console.log(iterations);
