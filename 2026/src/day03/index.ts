import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const rows = input.split("\n");

  let squares = 0;

  for (let rowIdx = 0; rowIdx < rows.length; rowIdx++) {
    for (let colIdx = 0; colIdx < rows[0].length; colIdx++) {
      if (rows[rowIdx][colIdx] === "#") {
        const sizesToCheck = Math.min(
          rows.length - rowIdx - 1,
          rows[0].length - colIdx - 1,
        );
        for (let size = 1; size <= sizesToCheck; size++) {
          if (
            rows[rowIdx + size][colIdx] === "#" &&
            rows[rowIdx][colIdx + size] === "#" &&
            rows[rowIdx + size][colIdx + size] === "#"
          ) {
            squares += 1;
          }
        }
      }
    }
  }

  return squares;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const rows = input.split("\n");

  let squares = 0;

  for (let rowIdx = 0; rowIdx < rows.length; rowIdx++) {
    for (let colIdx = 0; colIdx < rows[0].length; colIdx++) {
      if (rows[rowIdx][colIdx] === "#") {
        const acrossToCheck = Math.min(
          rows.length - rowIdx - 1,
          rows[0].length - colIdx - 1,
        );

        const downToCheck = Math.min(colIdx, rows.length - rowIdx - 1);

        for (let rowSize = 1; rowSize <= acrossToCheck; rowSize++) {
          for (let colSize = 0; colSize <= downToCheck; colSize++) {
            if (
              rows[rowIdx + colSize]?.[colIdx + rowSize] === "#" &&
              rows[rowIdx + colSize + rowSize]?.[colIdx + rowSize - colSize] ===
                "#" &&
              rows[rowIdx + rowSize]?.[colIdx - colSize] === "#"
            )
              squares += 1;
          }
        }
      }
    }
  }

  return squares;
};

run({
  part1: {
    tests: [
      {
        input: `#.###
.##.#
##.##
.#.#.
.##.#`,
        expected: 1,
      },
      {
        input: `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
        expected: 2,
      },
      {
        input: `#.#.#
.....
#.#.#
.....
#.#.#`,
        expected: 5,
      },
      {
        input: `#####
#####
#####
#####
#####`,
        expected: 30,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `.#...
....#
.....
#....
...#.`,
        expected: 1,
      },
      {
        input: `..#..
.....
#...#
.....
..#..`,
        expected: 1,
      },
      {
        input: `....#..
.......
#......
.......
......#
.......
..#....`,
        expected: 1,
      },
      {
        input: `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`,
        expected: 6,
      },
      {
        input: `#.###
.##.#
##.##
.#.#.
.##.#`,
        expected: 5,
      },
      {
        input: `#######
#######
#######
#######
#######
#######
#######`,
        expected: 196,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
