const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const [gridRaw, instructionsRaw] = contents.split("\n\n");

let grid = gridRaw
  .split("\n")
  .map((line) => line.split(",").map((val) => parseInt(val, 10)));

console.log(grid);

const processGrid = (grid, foldAxis, foldCoord) => {
  const newGrid = grid.map(([x, y]) => {
    if (foldAxis === "x") {
      return [x > foldCoord ? x - 2 * (x - foldCoord) : x, y];
    } else if (foldAxis === "y") {
      return [x, y > foldCoord ? y - 2 * (y - foldCoord) : y];
    }
  });

  // dedupe
  return [...new Set(newGrid.map(([x, y]) => `${x},${y}`))].map((str) =>
    str.split(",").map((val) => parseInt(val, 10))
  );
};

const outputGrid = (grid) => {
  const width = Math.max(...grid.map(([x]) => x)) + 1;
  const height = Math.max(...grid.map(([, y]) => y)) + 1;

  let output = "";
  let gridString = grid.map(([x, y]) => `${x},${y}`);

  for (let i = 0; i < height; i++) {
    for (let j = 0; j < width; j++) {
      if (gridString.includes(`${j},${i}`)) {
        output += "#";
      } else {
        output += ".";
      }
    }
    output += "\n";
  }

  console.log(output);
};

// outputGrid(grid);
// const line = instructionsRaw.split("\n")[0].replace("fold along ", "");
// const [axis, coord] = line.split("=");
// grid = processGrid(grid, axis, parseInt(coord, 10));

instructionsRaw.split("\n").forEach((instruction) => {
  const line = instruction.replace("fold along ", "");
  const [axis, coord] = line.split("=");
  grid = processGrid(grid, axis, parseInt(coord, 10));
});

outputGrid(grid);

console.log(grid.length);
