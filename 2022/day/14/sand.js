const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const walls = [];

const addWall = (x, y) => {
  if (!walls[x]) {
    walls[x] = [];
  }

  walls[x][y] = true;
};

let lowestPoint = 0;

contents.split("\n").forEach((line) => {
  const coordPairs = line.split(" -> ");
  coordPairs.forEach((pair, idx, pairs) => {
    const [x, y] = pair.split(",").map(Number);
    if (y > lowestPoint) {
      lowestPoint = y;
    }

    if (idx === pairs.length - 1) {
      addWall(x, y);
      return;
    }

    const [x1, y1] = pairs[idx + 1].split(",").map(Number);

    if (x !== x1) {
      for (let i = x; i !== x1; i += Math.abs(x1 - x) / (x1 - x)) {
        addWall(i, y);
      }
    } else if (y !== y1) {
      for (let i = y; i !== y1; i += Math.abs(y1 - y) / (y1 - y)) {
        addWall(x, i);
      }
    }
  });
});

/*
let grains = 0;

let sand = [500, 0];

newSand: while (true) {
  sand = [500, 0];

  while (true) {
    if (sand[1] > lowestPoint) {
      break newSand;
    }
    if (!walls[sand[0]]?.[sand[1] + 1]) {
      sand = [sand[0], sand[1] + 1];
    } else if (!walls[sand[0] - 1]?.[sand[1] + 1]) {
      sand = [sand[0] - 1, sand[1] + 1];
    } else if (!walls[sand[0] + 1]?.[sand[1] + 1]) {
      sand = [sand[0] + 1, sand[1] + 1];
    } else {
      addWall(sand[0], sand[1]);
      grains++;
      continue newSand;
    }
  }
}

console.log(grains);
*/

// part 2

let grains = 0;

let sand = [500, 0];

newSand: while (true) {
  sand = [500, 0];

  while (true) {
    if (sand[1] + 1 === lowestPoint + 2) {
      addWall(sand[0], sand[1]);
      grains++;
      continue newSand;
    }

    if (!walls[sand[0]]?.[sand[1] + 1]) {
      sand = [sand[0], sand[1] + 1];
    } else if (!walls[sand[0] - 1]?.[sand[1] + 1]) {
      sand = [sand[0] - 1, sand[1] + 1];
    } else if (!walls[sand[0] + 1]?.[sand[1] + 1]) {
      sand = [sand[0] + 1, sand[1] + 1];
    } else {
      addWall(sand[0], sand[1]);
      grains++;

      if (sand[0] === 500 && sand[1] === 0) {
        break newSand;
      }
      continue newSand;
    }
  }
}

console.log(grains);
