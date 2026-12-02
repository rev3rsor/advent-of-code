const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const grid = contents
  .split("\n")
  .map((row) => row.split("").map((val) => parseInt(val, 10)));

const width = grid[0].length;
const height = grid.length;

const generateNewPaths = (prevPaths) => {
  const newPaths = [];
  prevPaths.forEach((path) => {
    if (path.filter((direction) => direction === "D").length < height) {
      newPaths.push([...path, "D"]);
    }

    if (path.filter((direction) => direction === "R").length < width) {
      newPaths.push([...path, "R"]);
    }
  });
  return newPaths;
};

let paths = [[]];

for (let i = 0; i < width + height; i++) {
  paths = generateNewPaths(paths);
}

console.log(paths.length);

const pathSums = [];
