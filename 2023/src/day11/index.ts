import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split("\n");

const part1 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  const galaxies: [number, number][] = [];
  const rowsWithoutGalaxies: number[] = [];
  const columnsWithoutGalaxies: number[] = [];

  grid.forEach((row, rowIdx) => {
    row.split("").forEach((char, colIdx) => {
      if (char === "#") {
        galaxies.push([rowIdx, colIdx]);
      }
    });

    if (!row.includes("#")) {
      rowsWithoutGalaxies.push(rowIdx);
    }
  });

  grid[0].split("").forEach((unused, colIdx) => {
    if (grid.every((row) => row[colIdx] !== "#")) {
      columnsWithoutGalaxies.push(colIdx);
    }
  });

  let sum = 0;

  for (let idx1 = 0; idx1 < galaxies.length; idx1++) {
    for (let idx2 = idx1 + 1; idx2 < galaxies.length; idx2++) {
      const [row1, col1] = galaxies[idx1];
      const [row2, col2] = galaxies[idx2];

      const changeNotFoundToLargest = (num: number, largest: number) =>
        num === -1 ? largest : num;

      const numRowsWithoutGalaxiesBetween =
        changeNotFoundToLargest(
          rowsWithoutGalaxies.findIndex((row) => row > Math.max(row1, row2)),
          rowsWithoutGalaxies.length,
        ) -
        changeNotFoundToLargest(
          rowsWithoutGalaxies.findIndex((row) => row > Math.min(row1, row2)),
          rowsWithoutGalaxies.length,
        );

      const numColumnsWithoutGalaxiesBetween =
        changeNotFoundToLargest(
          columnsWithoutGalaxies.findIndex((col) => col > Math.max(col1, col2)),
          columnsWithoutGalaxies.length,
        ) -
        changeNotFoundToLargest(
          columnsWithoutGalaxies.findIndex((col) => col > Math.min(col1, col2)),
          columnsWithoutGalaxies.length,
        );

      sum +=
        Math.abs(row2 - row1) +
        Math.abs(col2 - col1) +
        numRowsWithoutGalaxiesBetween +
        numColumnsWithoutGalaxiesBetween;
    }
  }

  return sum;
};

const part2 = (rawInput: string) => {
  let grid = parseInput(rawInput);
  let space = 1000000 - 1;

  if (/\d+/.test(grid[0])) {
    space = Number(grid[0]) - 1;
    grid = grid.slice(1);
  }

  const galaxies: [number, number][] = [];
  const rowsWithoutGalaxies: number[] = [];
  const columnsWithoutGalaxies: number[] = [];

  grid.forEach((row, rowIdx) => {
    row.split("").forEach((char, colIdx) => {
      if (char === "#") {
        galaxies.push([rowIdx, colIdx]);
      }
    });

    if (!row.includes("#")) {
      rowsWithoutGalaxies.push(rowIdx);
    }
  });

  grid[0].split("").forEach((unused, colIdx) => {
    if (grid.every((row) => row[colIdx] !== "#")) {
      columnsWithoutGalaxies.push(colIdx);
    }
  });

  let sum = 0;

  for (let idx1 = 0; idx1 < galaxies.length; idx1++) {
    for (let idx2 = idx1 + 1; idx2 < galaxies.length; idx2++) {
      const [row1, col1] = galaxies[idx1];
      const [row2, col2] = galaxies[idx2];

      const changeNotFoundToLargest = (num: number, largest: number) =>
        num === -1 ? largest : num;

      const numRowsWithoutGalaxiesBetween =
        changeNotFoundToLargest(
          rowsWithoutGalaxies.findIndex((row) => row > Math.max(row1, row2)),
          rowsWithoutGalaxies.length,
        ) -
        changeNotFoundToLargest(
          rowsWithoutGalaxies.findIndex((row) => row > Math.min(row1, row2)),
          rowsWithoutGalaxies.length,
        );

      const numColumnsWithoutGalaxiesBetween =
        changeNotFoundToLargest(
          columnsWithoutGalaxies.findIndex((col) => col > Math.max(col1, col2)),
          columnsWithoutGalaxies.length,
        ) -
        changeNotFoundToLargest(
          columnsWithoutGalaxies.findIndex((col) => col > Math.min(col1, col2)),
          columnsWithoutGalaxies.length,
        );

      sum +=
        Math.abs(row2 - row1) +
        Math.abs(col2 - col1) +
        (numRowsWithoutGalaxiesBetween + numColumnsWithoutGalaxiesBetween) *
          space;
    }
  }

  return sum;
};

run({
  part1: {
    tests: [
      {
        input: `...#......
.......#..
#.........
..........
......#...
.#........
.........#
..........
.......#..
#...#.....`,
        expected: 374,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `10
...#......
.......#..
#.........
..........
......#...
.#........
.........#
..........
.......#..
#...#.....`,
        expected: 1030,
      },
      {
        input: `100
...#......
.......#..
#.........
..........
......#...
.#........
.........#
..........
.......#..
#...#.....`,
        expected: 8410,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
