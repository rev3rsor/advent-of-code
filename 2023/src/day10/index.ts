import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split("\n");

type Direction = "north" | "south" | "east" | "west";

type Position = {
  coord: [number, number];
  direction: Direction;
};

const part1 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  const startRow = grid.findIndex((row) => row.includes("S"));
  const startCol = grid[startRow].indexOf("S");

  const pathCoords = [`${startRow},${startCol}`];

  let next: Position;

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
  }
  // guaranteed to always return
  // else if (
  //   startRow < grid.length - 1 &&
  //   ["|", "J", "L"].includes(grid[startRow + 1][startCol])
  // )
  else {
    next = {
      coord: [startRow + 1, startCol],
      direction: "south",
    };
  }

  const getNorth = (pos: Position): Position => ({
    coord: [pos.coord[0] - 1, pos.coord[1]],
    direction: "north",
  });
  const getSouth = (pos: Position): Position => ({
    coord: [pos.coord[0] + 1, pos.coord[1]],
    direction: "south",
  });
  const getEast = (pos: Position): Position => ({
    coord: [pos.coord[0], pos.coord[1] + 1],
    direction: "east",
  });
  const getWest = (pos: Position): Position => ({
    coord: [pos.coord[0], pos.coord[1] - 1],
    direction: "west",
  });

  while (grid[next.coord[0]][next.coord[1]] !== "S") {
    pathCoords.push(`${next.coord[0]},${next.coord[1]}`);

    next = (() => {
      switch (grid[next.coord[0]][next.coord[1]]) {
        case "|":
          return next.direction === "south" ? getSouth(next) : getNorth(next);
        case "-":
          return next.direction === "west" ? getWest(next) : getEast(next);
        case "L":
          return next.direction === "west" ? getNorth(next) : getEast(next);
        case "J":
          return next.direction === "east" ? getNorth(next) : getWest(next);
        case "7":
          return next.direction === "east" ? getSouth(next) : getWest(next);
        case "F":
          return next.direction === "west" ? getSouth(next) : getEast(next);
        // should not need to run
        default:
          return next;
      }
    })();
  }

  return pathCoords.length / 2;
};

const part2 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  const startRow = grid.findIndex((row) => row.includes("S"));
  const startCol = grid[startRow].indexOf("S");

  const pathCoords = [`${startRow},${startCol}`];

  let next: Position;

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
  }
  // guaranteed to always return
  // else if (
  //   startRow < grid.length - 1 &&
  //   ["|", "J", "L"].includes(grid[startRow + 1][startCol])
  // )
  else {
    next = {
      coord: [startRow + 1, startCol],
      direction: "south",
    };
  }

  const getNorth = (pos: Position): Position => ({
    coord: [pos.coord[0] - 1, pos.coord[1]],
    direction: "north",
  });
  const getSouth = (pos: Position): Position => ({
    coord: [pos.coord[0] + 1, pos.coord[1]],
    direction: "south",
  });
  const getEast = (pos: Position): Position => ({
    coord: [pos.coord[0], pos.coord[1] + 1],
    direction: "east",
  });
  const getWest = (pos: Position): Position => ({
    coord: [pos.coord[0], pos.coord[1] - 1],
    direction: "west",
  });

  while (grid[next.coord[0]][next.coord[1]] !== "S") {
    pathCoords.push(`${next.coord[0]},${next.coord[1]}`);

    next = (() => {
      switch (grid[next.coord[0]][next.coord[1]]) {
        case "|":
          return next.direction === "south" ? getSouth(next) : getNorth(next);
        case "-":
          return next.direction === "west" ? getWest(next) : getEast(next);
        case "L":
          return next.direction === "west" ? getNorth(next) : getEast(next);
        case "J":
          return next.direction === "east" ? getNorth(next) : getWest(next);
        case "7":
          return next.direction === "east" ? getSouth(next) : getWest(next);
        case "F":
          return next.direction === "west" ? getSouth(next) : getEast(next);
        // should not need to run
        default:
          return next;
      }
    })();
  }

  // initial value never used
  let topLeftCoord = "";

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

  const areaCoords: string[] = [];

  let checkDirection: Direction = "south";
  let index = (startIndex + 1) % pathCoords.length;

  const getNextCheckCoord = (coordStr: string, direction: Direction) => {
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

    // should not need to run
    return `${coordRow},${coordCol}`;
  };

  while (index !== startIndex) {
    // check all tiles in the required direction of the tile
    const checkStartCoord = pathCoords[index];
    const [checkStartRow, checkStartCol] = checkStartCoord
      .split(",")
      .map(Number);

    const pathChar = grid[checkStartRow][checkStartCol];

    let checkCoord = getNextCheckCoord(checkStartCoord, checkDirection);

    while (!pathCoords.includes(checkCoord)) {
      if (!areaCoords.includes(checkCoord)) {
        areaCoords.push(checkCoord);
      }
      checkCoord = getNextCheckCoord(checkCoord, checkDirection);
    }

    // check again using the direction after turning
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

  return areaCoords.length;
};

run({
  part1: {
    tests: [
      {
        input: `-L|F7
7S-7|
L|7||
-L-J|
L|-JF`,
        expected: 4,
      },
      {
        input: `7-F7-
.FJ|7
SJLL7
|F--J
LJ.LJ`,
        expected: 8,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `...........
.S-------7.
.|F-----7|.
.||.....||.
.||.....||.
.|L-7.F-J|.
.|..|.|..|.
.L--J.L--J.
...........`,
        expected: 4,
      },
      {
        input: `..........
.S------7.
.|F----7|.
.||....||.
.||....||.
.|L-7F-J|.
.|..||..|.
.L--JL--J.
..........`,
        expected: 4,
      },
      {
        input: `.F----7F7F7F7F-7....
.|F--7||||||||FJ....
.||.FJ||||||||L7....
FJL7L7LJLJ||LJ.L-7..
L--J.L7...LJS7F-7L7.
....F-J..F7FJ|L7L7L7
....L7.F7||L7|.L7L7|
.....|FJLJ|FJ|F7|.LJ
....FJL-7.||.||||...
....L---J.LJ.LJLJ...`,
        expected: 8,
      },
      {
        input: `FF7FSF7F7F7F7F7F---7
L|LJ||||||||||||F--J
FL-7LJLJ||||||LJL-77
F--JF--7||LJLJ7F7FJ-
L---JF-JLJ.||-FJLJJ7
|F|F-JF---7F7-L7L|7|
|FFJF7L7F-JF7|JL---7
7-L-JL7||F7|L7F-7F7|
L.L7LFJ|||||FJL7||LJ
L7JLJL-JLJLJL--JLJ.L`,
        expected: 10,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
