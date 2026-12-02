import run from "aocrunner";

const parseInput = (rawInput: string): [string[], string] => {
  const [gridRaw, movements] = rawInput.split("\n\n");

  return [gridRaw.split("\n"), movements];
};

const getNextCoord = (
  row: number,
  col: number,
  direction: string
): [number, number] => {
  switch (direction) {
    case "^":
      return [row - 1, col];
    case "v":
      return [row + 1, col];
    case "<":
      return [row, col - 1];
    case ">":
      return [row, col + 1];
    default:
      return [row, col];
  }
};

const part1 = (rawInput: string) => {
  const [grid, movements] = parseInput(rawInput);

  const iterate = (grid: string[], direction: string) => {
    const robotRow = grid.findIndex((row) => row.includes("@"));
    const robotCol = grid[robotRow].indexOf("@");

    // lastRow, lastCol is the coord of the space that will get filled, either by the robot itself or a rock
    // nextRow, nextCol is just the immediate next space
    let [lastRow, lastCol] = getNextCoord(robotRow, robotCol, direction);
    const [nextRow, nextCol] = [lastRow, lastCol];

    let didPushBox = false;

    while (grid[lastRow][lastCol] === "O") {
      didPushBox = true;
      [lastRow, lastCol] = getNextCoord(lastRow, lastCol, direction);
    }

    if (grid[lastRow][lastCol] === "#") {
      return grid;
    }

    const newGrid = grid.map((row, rowIdx) => {
      const rowArr = row.split("");

      if (rowIdx === robotRow) {
        rowArr[robotCol] = ".";
      }

      if (rowIdx === lastRow) {
        rowArr[lastCol] = didPushBox ? "O" : "@";
      }

      if (didPushBox && rowIdx === nextRow) {
        rowArr[nextCol] = "@";
      }

      return rowArr.join("");
    });

    return newGrid;
  };

  const finalGrid = movements
    .split("")
    .reduce((acc, val) => iterate(acc, val), grid);

  let sum = 0;

  finalGrid.forEach((row, rowIdx) => {
    row.split("").forEach((char, colIdx) => {
      if (char === "O") {
        sum += rowIdx * 100 + colIdx;
      }
    });
  });

  return sum;
};

const part2 = (rawInput: string) => {
  const [oldGrid, movements] = parseInput(rawInput);

  const newGrid = oldGrid.map((row) =>
    row
      .split("")
      .map((char) => {
        switch (char) {
          case "#":
            return "##";
          case "O":
            return "[]";
          case ".":
            return "..";
          case "@":
            return "@.";
          default:
            return "";
        }
      })
      .join("")
  );

  let robotRow!: number, robotCol!: number;
  const walls: string[] = [];
  const boxes: [number, number][] = [];

  newGrid.forEach((row, rowIdx) => {
    row.split("").forEach((char, colIdx) => {
      if (char === "[") {
        boxes.push([rowIdx, colIdx]);
      }

      if (char === "#") {
        walls.push(`${rowIdx},${colIdx}`);
      }

      if (char === "@") {
        robotRow = rowIdx;
        robotCol = colIdx;
      }
    });
  });

  const iterate = (
    robotRow: number,
    robotCol: number,
    boxes: [number, number][],
    direction: string
  ): [number, number, [number, number][]] => {
    const boxIndicesToMove: number[] = [];
    let spacesToCheck = [getNextCoord(robotRow, robotCol, direction)];

    // lastRow, lastCol is the coord of the space that will get filled, either by the robot itself or a rock
    // nextRow, nextCol is just the immediate next space
    const [nextRow, nextCol] = spacesToCheck[0];

    // while the next spaces includes a box to push and no walls
    while (
      spacesToCheck.some(([row, col]) =>
        boxes.some(
          ([boxRow, boxCol]) =>
            boxRow === row && (boxCol === col || boxCol + 1 === col)
        )
      ) &&
      spacesToCheck.every(([row, col]) => !walls.includes(`${row},${col}`))
    ) {
      const boxesBeingPushed = boxes.filter(([boxRow, boxCol]) =>
        spacesToCheck.some(
          ([row, col]) =>
            boxRow === row && (boxCol === col || boxCol + 1 === col)
        )
      );

      boxes.forEach(([boxRow, boxCol], boxIdx) => {
        if (
          boxesBeingPushed.some(
            ([pushBoxRow, pushBoxCol]) =>
              pushBoxRow === boxRow && pushBoxCol === boxCol
          )
        ) {
          boxIndicesToMove.push(boxIdx);
        }
      });

      spacesToCheck = ["^", "v"].includes(direction)
        ? boxesBeingPushed.flatMap(([boxRow, boxCol]) => [
            getNextCoord(boxRow, boxCol, direction),
            getNextCoord(boxRow, boxCol + 1, direction),
          ])
        : direction === ">"
        ? boxesBeingPushed.map(([boxRow, boxCol]) => [boxRow, boxCol + 2])
        : boxesBeingPushed.map(([boxRow, boxCol]) => [boxRow, boxCol - 1]);
    }

    if (spacesToCheck.some(([row, col]) => walls.includes(`${row},${col}`))) {
      return [robotRow, robotCol, boxes];
    }

    return [
      nextRow,
      nextCol,
      boxes.map(([boxRow, boxCol], boxIdx) =>
        boxIndicesToMove.includes(boxIdx)
          ? getNextCoord(boxRow, boxCol, direction)
          : [boxRow, boxCol]
      ),
    ];
  };

  const [, , finalBoxes] = movements
    .split("")
    .reduce((acc, val) => iterate(...acc, val), [robotRow, robotCol, boxes] as [
      number,
      number,
      [number, number][]
    ]);

  return finalBoxes.reduce(
    (acc, [boxRow, boxCol]) => acc + boxRow * 100 + boxCol,
    0
  );
};

run({
  part1: {
    tests: [
      {
        input: `########
#..O.O.#
##@.O..#
#...O..#
#.#.O..#
#...O..#
#......#
########

<^^>>>vv<v>>v<<`,
        expected: 2028,
      },
      {
        input: `##########
#..O..O.O#
#......O.#
#.OO..O.O#
#..O@..O.#
#O#..O...#
#O..O..O.#
#.OO.O.OO#
#....O...#
##########

<vv>^<v^>v>^vv^v>v<>v^v<v<^vv<<<^><<><>>v<vvv<>^v^>^<<<><<v<<<v^vv^v>^
vvv<<^>^v^^><<>>><>^<<><^vv^^<>vvv<>><^^v>^>vv<>v<<<<v<^v>^<^^>>>^<v<v
><>vv>v^v^<>><>>>><^^>vv>v<^^^>>v^v^<^^>v^^>v^<^v>v<>>v^v^<v>v^^<^^vv<
<<v<^>>^^^^>>>v^<>vvv^><v<<<>^^^vv^<vvv>^>v<^^^^v<>^>vvvv><>>v^<<^^^^^
^><^><>>><>^^<<^^v>>><^<v>^<vv>>v>>>^v><>^v><<<<v>>v<v<v>vvv>^<><<>^><
^>><>^v<><^vvv<^^<><v<<<<<><^v<<<><<<^^<v<^^^><^>>^<v^><<<^>>^v<v^v<v^
>^>>^v>vv>^<<^v<>><<><<v<<v><>v<^vv<<<>^^v^>^^>>><<^v>>v^v><^^>>^<>vv^
<><^^>^^^<><vvvvv^v<v<<>^v<v>v<<^><<><<><<<^^<<<^<<>><<><^^^>^^<>^>v<>
^^>vv<^v^v<vv>^<><v<^v>^^^>>>^^vvv^>vvv<>>>^<^>>>>>^<<^v>^vvv<>^<><<v>
v^^>>><<^^<>>^v^<v^vv<>v^<<>^<^v^v><^<<<><<^<v><v<>vv>>v><v^<vv<>v^<<^`,
        expected: 10092,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `#######
#...#.#
#.....#
#..OO@#
#..O..#
#.....#
#######

<vv<<^^<<^^`,
        expected: 618,
      },
      {
        input: `##########
      #..O..O.O#
      #......O.#
      #.OO..O.O#
      #..O@..O.#
      #O#..O...#
      #O..O..O.#
      #.OO.O.OO#
      #....O...#
      ##########

      <vv>^<v^>v>^vv^v>v<>v^v<v<^vv<<<^><<><>>v<vvv<>^v^>^<<<><<v<<<v^vv^v>^
      vvv<<^>^v^^><<>>><>^<<><^vv^^<>vvv<>><^^v>^>vv<>v<<<<v<^v>^<^^>>>^<v<v
      ><>vv>v^v^<>><>>>><^^>vv>v<^^^>>v^v^<^^>v^^>v^<^v>v<>>v^v^<v>v^^<^^vv<
      <<v<^>>^^^^>>>v^<>vvv^><v<<<>^^^vv^<vvv>^>v<^^^^v<>^>vvvv><>>v^<<^^^^^
      ^><^><>>><>^^<<^^v>>><^<v>^<vv>>v>>>^v><>^v><<<<v>>v<v<v>vvv>^<><<>^><
      ^>><>^v<><^vvv<^^<><v<<<<<><^v<<<><<<^^<v<^^^><^>>^<v^><<<^>>^v<v^v<v^
      >^>>^v>vv>^<<^v<>><<><<v<<v><>v<^vv<<<>^^v^>^^>>><<^v>>v^v><^^>>^<>vv^
      <><^^>^^^<><vvvvv^v<v<<>^v<v>v<<^><<><<><<<^^<<<^<<>><<><^^^>^^<>^>v<>
      ^^>vv<^v^v<vv>^<><v<^v>^^^>>>^^vvv^>vvv<>>>^<^>>>>>^<<^v>^vvv<>^<><<v>
      v^^>>><<^^<>>^v^<v^vv<>v^<<>^<^v^v><^<<<><<^<v><v<>vv>>v><v^<vv<>v^<<^`,
        expected: 9021,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
