import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split("\n");

const part1 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  let sum = 0;

  grid.forEach((row, rowIdx) => {
    const regex = /\d+/g;

    let match = regex.exec(row);
    while (match) {
      const surrounding = [];

      if (rowIdx - 1 >= 0) {
        surrounding.push(
          ...grid[rowIdx - 1]
            .slice(
              Math.max(match.index - 1, 0),
              Math.min(match.index + match[0].length + 1, row.length),
            )
            .split(""),
        );
      }

      if (rowIdx + 1 < grid.length) {
        surrounding.push(
          ...grid[rowIdx + 1]
            .slice(
              Math.max(match.index - 1, 0),
              Math.min(match.index + match[0].length + 1, row.length),
            )
            .split(""),
        );
      }

      if (match.index - 1 >= 0) {
        surrounding.push(grid[rowIdx][match.index - 1]);
      }

      if (match.index + match[0].length < grid.length) {
        surrounding.push(grid[rowIdx][match.index + match[0].length]);
      }

      if (surrounding.some((elm) => /[^\d.]/.test(elm))) {
        sum += Number(match[0]);
      }

      match = regex.exec(row);
    }
  });

  return sum;
};

const part2 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  const gears: { [key: string]: number[] } = {};

  grid.forEach((row, rowIdx) => {
    const regex = /\d+/g;

    let match = regex.exec(row);
    while (match) {
      const surrounding = [];

      if (rowIdx - 1 >= 0) {
        surrounding.push(
          ...grid[rowIdx - 1]
            .slice(
              Math.max(match.index - 1, 0),
              Math.min(match.index + match[0].length + 1, row.length),
            )
            .split("")
            .map((char, idx) => ({
              char,
              coord: [rowIdx - 1, Math.max(match!.index - 1, 0) + idx],
            })),
        );
      }

      if (rowIdx + 1 < grid.length) {
        surrounding.push(
          ...grid[rowIdx + 1]
            .slice(
              Math.max(match.index - 1, 0),
              Math.min(match.index + match[0].length + 1, row.length),
            )
            .split("")
            .map((char, idx) => ({
              char,
              coord: [rowIdx + 1, Math.max(match!.index - 1, 0) + idx],
            })),
        );
      }

      if (match.index - 1 >= 0) {
        surrounding.push({
          char: grid[rowIdx][match.index - 1],
          coord: [rowIdx, match.index - 1],
        });
      }

      if (match.index + match[0].length < grid.length) {
        surrounding.push({
          char: grid[rowIdx][match.index + match[0].length],
          coord: [rowIdx, match.index + match[0].length],
        });
      }

      surrounding.forEach(({ char, coord }) => {
        if (char === "*") {
          if (!gears[String(coord)]) {
            gears[String(coord)] = [];
          }

          gears[String(coord)].push(Number(match![0]));
        }
      });

      match = regex.exec(row);
    }
  });

  return Object.values(gears)
    .filter((parts) => parts.length === 2)
    .reduce((acc, val) => acc + val[0] * val[1], 0);
};

run({
  part1: {
    tests: [
      {
        input: `467..114..
...*......
..35..633.
......#...
617*......
.....+.58.
..592.....
......755.
...$.*....
.664.598..`,
        expected: 4361,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `467..114..
...*......
..35..633.
......#...
617*......
.....+.58.
..592.....
......755.
...$.*....
.664.598..`,
        expected: 467835,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
