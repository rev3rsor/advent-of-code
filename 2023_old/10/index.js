const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

const grid = contents.split("\n");

const startRow = grid.findIndex((row) => row.includes("S"));
const startCol = grid[startRow].indexOf("S");

// part 1

const pathCoords = [`${startRow},${startCol}`];

let next;

if (startRow > 0 && ["|", "7", "F"].includes(grid[startRow - 1][startCol])) {
  next = {
    coord: [startRow - 1, startCol],
    direction: "north",
  };
} else if (
  startCol > 0 &&
  ["-", "L", "F"].includes(grid[startRow][startCol - 1])
) {
  next = {
    coord: [startRow, startCol - 1],
    direction: "west",
  };
} else if (
  startRow < grid.length - 1 &&
  ["|", "J", "L"].includes(grid[startRow + 1][startCol])
) {
  next = {
    coord: [startRow + 1, startCol],
    direction: "south",
  };
}

const getNorth = (pos) => ({
  coord: [pos.coord[0] - 1, pos.coord[1]],
  direction: "north",
});
const getSouth = (pos) => ({
  coord: [pos.coord[0] + 1, pos.coord[1]],
  direction: "south",
});
const getEast = (pos) => ({
  coord: [pos.coord[0], pos.coord[1] + 1],
  direction: "east",
});
const getWest = (pos) => ({
  coord: [pos.coord[0], pos.coord[1] - 1],
  direction: "west",
});

while (grid[next.coord[0]][next.coord[1]] !== "S") {
  pathCoords.push(`${next.coord[0]},${next.coord[1]}`);

  next = (() => {
    switch (grid[next.coord[0]][next.coord[1]]) {
      case "|": {
        return next.direction === "south" ? getSouth(next) : getNorth(next);
      }
      case "-": {
        return next.direction === "west" ? getWest(next) : getEast(next);
      }
      case "L": {
        return next.direction === "west" ? getNorth(next) : getEast(next);
      }
      case "J": {
        return next.direction === "east" ? getNorth(next) : getWest(next);
      }
      case "7": {
        return next.direction === "east" ? getSouth(next) : getWest(next);
      }
      case "F": {
        return next.direction === "west" ? getSouth(next) : getEast(next);
      }
    }
  })();
}

console.log(pathCoords.length / 2);

// part 2

let topLeftCoord;

outer: for (let row = 0; row < grid.length; row++) {
  for (let diag = 0; diag < row + 1; diag++) {
    if (pathCoords.includes(`${row - diag},${diag}`)) {
      topLeftCoord = `${row - diag},${diag}`;
      break outer;
    }
  }
}

const [topLeftRow, topLeftCol] = topLeftCoord.split(",").map(Number);

let startIndex = pathCoords.indexOf(topLeftCoord);

// assert that the order is clockwise, otherwise reverse
if (
  pathCoords[(startIndex + 1) % pathCoords.length] !==
  `${topLeftRow},${topLeftCol + 1}`
) {
  pathCoords.reverse();
  startIndex = pathCoords.indexOf(topLeftCoord);
}

// traverse path clockwise starting at top left, always checking the inside

const areaCoords = [];

let checkDirection = "south";
let index = (startIndex + 1) % pathCoords.length;

const getNextCheckCoord = (coordStr, direction) => {
  const [coordRow, coordCol] = coordStr.split(",").map(Number);

  if (direction === "south") {
    return `${coordRow + 1},${coordCol}`;
  }

  if (direction === "north") {
    return `${coordRow - 1},${coordCol}`;
  }

  if (direction === "east") {
    return `${coordRow},${coordCol + 1}`;
  }

  if (direction === "west") {
    return `${coordRow},${coordCol - 1}`;
  }
};

while (index !== startIndex) {
  // check all tiles in the required direction of the tile
  const checkStartCoord = pathCoords[index];
  const [checkStartRow, checkStartCol] = checkStartCoord.split(",").map(Number);

  const pathChar = grid[checkStartRow][checkStartCol];

  let checkCoord = getNextCheckCoord(checkStartCoord, checkDirection);

  while (!pathCoords.includes(checkCoord)) {
    if (!areaCoords.includes(checkCoord)) {
      areaCoords.push(checkCoord);
    }
    checkCoord = getNextCheckCoord(checkCoord, checkDirection);
  }

  // check the direction after turning
  if (checkDirection === "south" && pathChar === "7") {
    checkDirection = "west";
  } else if (checkDirection === "south" && pathChar === "J") {
    checkDirection = "east";
  } else if (checkDirection === "west" && pathChar === "J") {
    checkDirection = "north";
  } else if (checkDirection === "west" && pathChar === "L") {
    checkDirection = "south";
  } else if (checkDirection === "north" && pathChar === "L") {
    checkDirection = "east";
  } else if (checkDirection === "north" && pathChar === "F") {
    checkDirection = "west";
  } else if (checkDirection === "east" && pathChar === "F") {
    checkDirection = "south";
  } else if (checkDirection === "east" && pathChar === "7") {
    checkDirection = "north";
  } else {
    index = (index + 1) % pathCoords.length;
  }
}

console.log(areaCoords.length);
