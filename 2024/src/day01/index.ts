import run from "aocrunner";

const parseInput = (rawInput: string) => {
  const entries = rawInput.split("\n").map((row) => row.split(/\s+/));

  return [
    entries.map((entry) => Number(entry[0])),
    entries.map((entry) => Number(entry[1])),
  ];
};

const part1 = (rawInput: string) => {
  const [arr1, arr2] = parseInput(rawInput);

  arr2.sort();

  const sum = arr1
    .sort()
    .reduce((acc, val, idx) => (acc += Math.abs(arr2[idx] - val)), 0);

  return sum;
};

const part2 = (rawInput: string) => {
  const [arr1, arr2] = parseInput(rawInput);

  // const findNumberOfOccurrences = (arr: number[], num: number) =>
  //   arr.reduce((acc, val) => (num === val ? acc + 1 : acc), 0);

  // const sum = arr1.reduce(
  //   (acc, val) => (acc += val * findNumberOfOccurrences(arr2, val)),
  //   0,
  // );

  const arr2OccurrenceMap = arr2.reduce((acc, val) => {
    acc.has(val) ? acc.set(val, acc.get(val)! + 1) : acc.set(val, 1);
    return acc;
  }, new Map<number, number>());

  const sum = arr1.reduce(
    (acc, val) => (acc += val * (arr2OccurrenceMap.get(val) || 0)),
    0,
  );

  return sum;
};

run({
  part1: {
    tests: [
      {
        input: `3   4
4   3
2   5
1   3
3   9
3   3`,
        expected: 11,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `3   4
4   3
2   5
1   3
3   9
3   3`,
        expected: 31,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
