import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const nums = input.split("\n").map(Number);

  const countMap = nums.reduce((acc, val) => {
    if (val in acc) {
      acc[val] += 1;
    } else {
      acc[val] = 0;
    }

    return acc;
  }, {} as { [key: number]: number });

  const sortedEntries = Object.entries(countMap).sort(
    ([, countA], [, countB]) => countB - countA,
  );

  return sortedEntries[0][0] * sortedEntries[1][0] * sortedEntries[2][0];
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const nums = input.split("\n").map(Number);

  const countMap = nums.reduce((acc, val) => {
    if (val in acc) {
      acc[val] += 1;
    } else {
      acc[val] = 0;
    }

    return acc;
  }, {} as { [key: number]: number });

  const sortedEntries = Object.entries(countMap).sort(
    ([, countA], [, countB]) => countA - countB,
  );

  return sortedEntries[0][0] * sortedEntries[1][0] * sortedEntries[2][0];
};

run({
  part1: {
    tests: [
      {
        input: `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`,
        expected: 186276,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`,
        expected: 193050,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
