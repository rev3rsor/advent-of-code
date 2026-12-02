import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split(" ").map(Number);

const part1 = (rawInput: string) => {
  const NUM_ITERATIONS = 25;

  const numbers = parseInput(rawInput);

  const iterate = (arr: number[]) =>
    arr.flatMap((num) => {
      if (num === 0) {
        return [1];
      }

      const numStr = String(num);
      if (numStr.length % 2 === 0) {
        return [
          Number(numStr.slice(0, numStr.length / 2)),
          Number(numStr.slice(numStr.length / 2)),
        ];
      }

      return [num * 2024];
    });

  let numArr = numbers;
  for (let i = 0; i < NUM_ITERATIONS; i++) {
    numArr = iterate(numArr);
  }

  return numArr.length;
};

const part2 = (rawInput: string) => {
  const NUM_ITERATIONS = 75;

  const numbers = parseInput(rawInput);

  const memo: { [key: string]: number } = {};

  const getLengthAfterNTimes = (num: number, times: number): number => {
    if (memo[`${num},${times}`]) {
      return memo[`${num},${times}`];
    }

    if (times === 0) {
      memo[`${num},${times}`] = 1;
      return 1;
    }

    const nextNumbers = (() => {
      if (num === 0) {
        return [1];
      }

      const numStr = String(num);
      if (numStr.length % 2 === 0) {
        return [
          Number(numStr.slice(0, numStr.length / 2)),
          Number(numStr.slice(numStr.length / 2)),
        ];
      }

      return [num * 2024];
    })();

    const length = nextNumbers.reduce(
      (acc, val) => acc + getLengthAfterNTimes(val, times - 1),
      0
    );

    memo[`${num},${times}`] = length;

    return length;
  };

  return numbers
    .map((num) => getLengthAfterNTimes(num, NUM_ITERATIONS))
    .reduce((acc, val) => acc + val, 0);
};

run({
  part1: {
    tests: [
      {
        input: `125 17`,
        expected: 55312,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
