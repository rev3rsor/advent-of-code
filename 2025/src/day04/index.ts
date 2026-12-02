import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput.split("\n").map((row) => row.split(""));

const part1 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  let total = 0;

  grid.forEach((row, rowIdx) => {
    row.forEach((char, colIdx) => {
      if (char !== "@") return;

      const numAdjacent = [
        grid[rowIdx - 1]?.[colIdx - 1],
        grid[rowIdx - 1]?.[colIdx],
        grid[rowIdx - 1]?.[colIdx + 1],
        grid[rowIdx][colIdx - 1],
        grid[rowIdx][colIdx + 1],
        grid[rowIdx + 1]?.[colIdx - 1],
        grid[rowIdx + 1]?.[colIdx],
        grid[rowIdx + 1]?.[colIdx + 1],
      ].reduce((acc, val) => (val === "@" ? acc + 1 : acc), 0);

      if (numAdjacent < 4) total += 1;
    });
  });

  return total;
};

const part2 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  let total = 0;
  let noneRemoved = false;

  while (!noneRemoved) {
    noneRemoved = true;

    grid.forEach((row, rowIdx) => {
      row.forEach((char, colIdx) => {
        if (char !== "@") return;

        const numAdjacent = [
          grid[rowIdx - 1]?.[colIdx - 1],
          grid[rowIdx - 1]?.[colIdx],
          grid[rowIdx - 1]?.[colIdx + 1],
          grid[rowIdx][colIdx - 1],
          grid[rowIdx][colIdx + 1],
          grid[rowIdx + 1]?.[colIdx - 1],
          grid[rowIdx + 1]?.[colIdx],
          grid[rowIdx + 1]?.[colIdx + 1],
        ].reduce((acc, val) => (val === "@" ? acc + 1 : acc), 0);

        if (numAdjacent < 4) {
          total += 1;
          noneRemoved = false;
          grid[rowIdx][colIdx] = ".";
        }
      });
    });
  }

  return total;
};

run({
  part1: {
    tests: [
      {
        input: `..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.`,
        expected: 13,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.`,
        expected: 43,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
