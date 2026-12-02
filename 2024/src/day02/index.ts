import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput.split("\n").map((row) => row.split(" ").map(Number));

const isSafe = (row: number[]) => {
  let direction = row[1] - row[0];

  for (let idx = 1; idx < row.length; idx++) {
    // direction parity comparison
    if ((row[idx] - row[idx - 1]) * direction <= 0) {
      return false;
    }

    if (Math.abs(row[idx] - row[idx - 1]) > 3) {
      return false;
    }
  }

  return true;
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const count = input.reduce((acc, val) => (isSafe(val) ? acc + 1 : acc), 0);

  return count;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const count = input.reduce(
    (acc, val) =>
      [
        val,
        ...new Array(val.length)
          .fill(0)
          .map((unused, idx) => [...val.slice(0, idx), ...val.slice(idx + 1)]),
      ].some((arr) => isSafe(arr))
        ? acc + 1
        : acc,
    0,
  );

  return count;
};

run({
  part1: {
    tests: [
      {
        input: `7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9`,
        expected: 2,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9`,
        expected: 4,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
