import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split("\n");

const directions = ["up", "right", "down", "left"];

const getNextDirection = (direction: string) =>
  directions[(directions.indexOf(direction) + 1) % directions.length];

const getNextCoord = (row: number, col: number, direction: string) =>
  direction === "up"
    ? [row - 1, col]
    : direction === "down"
    ? [row + 1, col]
    : direction === "left"
    ? [row, col - 1]
    : direction === "right"
    ? [row, col + 1]
    : [row, col];

const part1 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  let guardRow = grid.findIndex((line) => line.includes("^"));
  let guardCol = grid[guardRow].indexOf("^");

  let direction = "up";

  const visited: string[] = [];

  while (
    guardRow >= 0 &&
    guardRow < grid.length &&
    guardCol >= 0 &&
    guardCol < grid[0].length
  ) {
    if (!visited.includes(`${guardRow},${guardCol}`)) {
      visited.push(`${guardRow},${guardCol}`);
    }

    const [checkRow, checkCol] = getNextCoord(guardRow, guardCol, direction);

    if (grid[checkRow]?.[checkCol] === "#") {
      direction = getNextDirection(direction);
    } else {
      guardRow = checkRow;
      guardCol = checkCol;
    }
  }

  return visited.length;
};

// returns the empty tile before the obstruction and the direction it was going when hit
const findFurthestTileInDirection = (
  grid: string[],
  startRow: number,
  startCol: number,
  direction: string
) => {
  const [nextRow, nextCol] = getNextCoord(startRow, startCol, direction);

  if (
    nextRow < 0 ||
    nextRow >= grid.length ||
    nextCol < 0 ||
    nextCol >= grid[0].length
  ) {
    return null;
  }

  if (grid[nextRow][nextCol] === "#") {
    return [startRow, startCol, direction] as [number, number, string];
  }

  return findFurthestTileInDirection(grid, nextRow, nextCol, direction);
};

const part2 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  let guardRow = grid.findIndex((line) => line.includes("^"));
  let guardCol = grid[guardRow].indexOf("^");

  const visited: string[] = [];
  const obstructions: string[] = [];
  const possibilities: string[] = [];

  let direction = "up";

  while (true) {
    if (!visited.includes(`${guardRow},${guardCol}`)) {
      visited.push(`${guardRow},${guardCol}`);
    }

    const [checkRow, checkCol] = getNextCoord(guardRow, guardCol, direction);

    if (
      checkRow < 0 ||
      checkCol < 0 ||
      checkRow >= grid.length ||
      checkCol >= grid[0].length
    ) {
      break;
    }

    if (grid[checkRow][checkCol] === "#") {
      // include from what direction the obstruction was seen
      // if (!obstructions.includes(`${checkRow},${checkCol},${direction}`)) {
      //   obstructions.push(`${checkRow},${checkCol},${direction}`);
      // }
      direction = getNextDirection(direction);
      continue;
    }

    // check if we put an obstruction in front of the guard, whether we create a loop

    const gridWithPossibility = grid.map((row, rowIdx) =>
      rowIdx === checkRow
        ? `${row.slice(0, checkCol)}#${row.slice(checkCol + 1)}`
        : row
    );

    // points where you turn if the obstruction is in place
    const theoreticalPositions: string[] = [];

    let theoreticalPosition = findFurthestTileInDirection(
      gridWithPossibility,
      guardRow,
      guardCol,
      getNextDirection(direction)
    );

    while (
      theoreticalPosition !== null &&
      !theoreticalPositions.includes(theoreticalPosition.join(","))
    ) {
      theoreticalPositions.push(theoreticalPosition.join(","));

      theoreticalPosition = findFurthestTileInDirection(
        gridWithPossibility,
        theoreticalPosition[0],
        theoreticalPosition[1],
        getNextDirection(theoreticalPosition[2])
      );
    }

    // enough to differentiate whether the loop ended with null or a repeat for now
    if (theoreticalPosition) {
      if (
        !possibilities.includes(`${checkRow},${checkCol}`) &&
        !visited.includes(`${checkRow},${checkCol}`)
      ) {
        possibilities.push(`${checkRow},${checkCol}`);
      }
    }

    // increment to continue moving
    guardRow = checkRow;
    guardCol = checkCol;
  }

  return possibilities.length;
};

run({
  part1: {
    tests: [
      {
        input: `....#.....
.........#
..........
..#.......
.......#..
..........
.#..^.....
........#.
#.........
......#...`,
        expected: 41,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `....#.....
.........#
..........
..#.......
.......#..
..........
.#..^.....
........#.
#.........
......#...`,
        expected: 6,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
