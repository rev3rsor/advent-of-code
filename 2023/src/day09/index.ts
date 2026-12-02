import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput.split("\n").map((line) => line.split(" ").map(Number));

const getDifferences = (arr: number[]) =>
  arr.slice(1).map((val, idx) => val - arr[idx]);

const part1 = (rawInput: string) => {
  const lines = parseInput(rawInput);

  const nextValues = lines.map((line) => {
    const differences = [line];

    while (!differences[differences.length - 1].every((val) => val === 0)) {
      differences.push(getDifferences(differences[differences.length - 1]));
    }

    return differences
      .map((arr) => arr[arr.length - 1])
      .reduce((acc, val) => acc + val, 0);
  });

  return nextValues.reduce((acc, val) => acc + val, 0);
};

const part2 = (rawInput: string) => {
  const lines = parseInput(rawInput);

  const prevValues = lines.map((line) => {
    const differences = [line];

    while (!differences[differences.length - 1].every((val) => val === 0)) {
      differences.push(getDifferences(differences[differences.length - 1]));
    }

    let prevValue = 0;

    for (const line of differences.reverse().slice(1)) {
      prevValue = line[0] - prevValue;
    }

    return prevValue;
  });

  return prevValues.reduce((acc, val) => acc + val, 0);
};

run({
  part1: {
    tests: [
      {
        input: `0 3 6 9 12 15
1 3 6 10 15 21
10 13 16 21 30 45`,
        expected: 114,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `0 3 6 9 12 15
1 3 6 10 15 21
10 13 16 21 30 45`,
        expected: 2,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
