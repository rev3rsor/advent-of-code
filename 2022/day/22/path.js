const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const [gridRaw, instructionsRaw] = contents.split("\n\n");

const grid = gridRaw
  .split("\n")
  .map((line) => line.split("").map((char) => (char === " " ? "" : char)));

const directions = ["right", "down", "left", "up"];

// row, column, facing
let position = [0, grid[0].indexOf("."), "right"];

const getWrappedPoint = (row, column, direction) => {
  switch (direction) {
    case "up": {
      let r = row + 1;
      while (grid[r + 1]?.[column]) {
        r++;
      }
      return [r, column];
    }
    case "down": {
      let r = row - 1;
      while (grid[r - 1]?.[column]) {
        r--;
      }
      return [r, column];
    }
    case "left": {
      let c = column + 1;
      while (grid[row][c + 1]) {
        c++;
      }
      return [row, c];
    }
    case "right": {
      let c = column - 1;
      while (grid[row][c - 1]) {
        c--;
      }
      return [row, c];
    }
  }
};

const handleMove = (direction) => {
  const newRow =
    direction === "up"
      ? position[0] - 1
      : direction === "down"
      ? position[0] + 1
      : position[0];

  const newColumn =
    direction === "left"
      ? position[1] - 1
      : direction === "right"
      ? position[1] + 1
      : position[1];

  const newPoint = grid[newRow]?.[newColumn]
    ? [newRow, newColumn]
    : getWrappedPoint(position[0], position[1], direction);

  if (grid[newPoint[0]][newPoint[1]] === ".") {
    position = [newPoint[0], newPoint[1], direction];
    return false;
  }

  // done moving
  return true;
};

let instructions = instructionsRaw;

while (instructions.length) {
  const moveAmountMatch = instructions.match(/(^\d+)/);

  if (moveAmountMatch) {
    const moveAmount = Number(moveAmountMatch[1]);

    for (let i = 0; i < moveAmount; i++) {
      const done = handleMove(position[2]);
      if (done) {
        break;
      }
    }

    instructions = instructions.replace(/^\d+/, "");
  } else {
    const rotation = instructions[0];

    if (rotation === "R") {
      position[2] =
        directions[(directions.indexOf(position[2]) + 1) % directions.length];
    } else if (rotation === "L") {
      position[2] =
        directions[
          (directions.indexOf(position[2]) - 1 + directions.length) %
            directions.length
        ];
    }

    instructions = instructions.slice(1);
  }
}

console.log(
  (position[0] + 1) * 1000 +
    (position[1] + 1) * 4 +
    directions.indexOf(position[2])
);

// part 2

/*
cube faces

.12
.3.
45.
6..
*/

let position2 = [0, grid[0].indexOf("."), "right"];

/*
// example
const getWrappedPoint2 = (row, column, direction) => {
  const face = ((r, c) => {
    if (r < 4) {
      return 1;
    }

    if (r < 8) {
      return c < 4 ? 2 : c < 8 ? 3 : 4;
    }

    return c < 12 ? 5 : 6;
  })(row, column);

  switch (direction) {
    case "up": {
      if (face === 1) {
        return [4, 3 - (column - 8), "down"];
      }

      if (face === 2) {
        return [0, 3 - column + 8, "down"];
      }

      if (face === 3) {
        return [column - 4, 8, "right"];
      }

      if (face === 6) {
        return [3 - (column - 12) + 4, 11, "left"];
      }
    }
    case "down": {
      if (face === 2) {
        return [11, 3 - column + 8, "up"];
      }

      if (face === 3) {
        return [3 - (column - 4), 8, "right"];
      }

      if (face === 5) {
        return [7, 3 - (column - 8), "up"];
      }

      if (face === 6) {
        return [3 - (column - 12) + 4, 0, "left"];
      }
    }
    case "left": {
      if (face === 1) {
        return [4, row + 4, "down"];
      }
      if (face === 2) {
        return [11, 3 - (row - 4) + 12, "up"];
      }
      if (face === 5) {
        return [7, 3 - (row - 8) + 4, "up"];
      }
    }
    case "right": {
      if (face === 1) {
        return [3 - row + 8, 15, "left"];
      }
      if (face === 4) {
        return [8, 3 - (row - 4) + 12, "down"];
      }
      if (face === 6) {
        return [3 - (row - 8), 11, "left"];
      }
    }
  }
};
*/

// real
const getWrappedPoint2 = (row, column, direction) => {
  const face = ((r, c) => {
    if (r < 50) {
      return c < 100 ? 1 : 2;
    }

    if (r < 100) {
      return 3;
    }

    if (r < 150) {
      return c < 50 ? 4 : 5;
    }

    return 6;
  })(row, column);

  switch (direction) {
    case "up": {
      if (face === 1) {
        return [column - 50 + 150, 0, "right"];
      }

      if (face === 2) {
        return [199, column - 100, "up"];
      }

      if (face === 4) {
        return [column + 50, 50, "right"];
      }
    }
    case "down": {
      if (face === 2) {
        return [column - 100 + 50, 99, "left"];
      }

      if (face === 5) {
        return [column - 50 + 150, 49, "left"];
      }

      if (face === 6) {
        return [0, column + 100, "down"];
      }
    }
    case "left": {
      if (face === 1) {
        return [49 - row + 100, 0, "right"];
      }
      if (face === 3) {
        return [100, row - 50, "down"];
      }
      if (face === 4) {
        return [49 - (row - 100), 50, "right"];
      }
      if (face === 6) {
        return [0, row - 150 + 50, "down"];
      }
    }
    case "right": {
      if (face === 2) {
        return [49 - row + 100, 99, "left"];
      }
      if (face === 3) {
        return [49, row - 50 + 100, "up"];
      }
      if (face === 5) {
        return [49 - (row - 100), 149, "left"];
      }
      if (face === 6) {
        return [149, row - 150 + 50, "up"];
      }
    }
  }
};

const getCharForDirection = (direction) => {
  switch (direction) {
    case "up":
      return "^";
    case "down":
      return "v";
    case "left":
      return "<";
    case "right":
      return ">";
  }
};

const handleMove2 = (direction) => {
  const newRow =
    direction === "up"
      ? position2[0] - 1
      : direction === "down"
      ? position2[0] + 1
      : position2[0];

  const newColumn =
    direction === "left"
      ? position2[1] - 1
      : direction === "right"
      ? position2[1] + 1
      : position2[1];

  const newPoint = grid[newRow]?.[newColumn]
    ? [newRow, newColumn, direction]
    : getWrappedPoint2(position2[0], position2[1], direction);

  // if (grid[newPoint[0]][newPoint[1]] === ".") {
  if (grid[newPoint[0]][newPoint[1]] !== "#") {
    grid[position2[0]][position2[1]] = getCharForDirection(position2[2]);
    position2 = [newPoint[0], newPoint[1], newPoint[2]];
    return false;
  }

  // done moving
  return true;
};

let instructions2 = instructionsRaw;

while (instructions2.length) {
  const moveAmountMatch = instructions2.match(/(^\d+)/);

  if (moveAmountMatch) {
    const moveAmount = Number(moveAmountMatch[1]);

    for (let i = 0; i < moveAmount; i++) {
      const done = handleMove2(position2[2]);
      if (done) {
        break;
      }
    }

    instructions2 = instructions2.replace(/^\d+/, "");
  } else {
    const rotation = instructions2[0];

    if (rotation === "R") {
      position2[2] =
        directions[(directions.indexOf(position2[2]) + 1) % directions.length];
    } else if (rotation === "L") {
      position2[2] =
        directions[
          (directions.indexOf(position2[2]) - 1 + directions.length) %
            directions.length
        ];
    }

    instructions2 = instructions2.slice(1);
  }
}

console.log(
  (position2[0] + 1) * 1000 +
    (position2[1] + 1) * 4 +
    directions.indexOf(position2[2])
);
