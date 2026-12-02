import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split("\n").map(Number);

const part1 = (rawInput: string) => {
  const NUM_ITERATIONS = 2000;

  const numbers = parseInput(rawInput);

  const iterate = (num: number) => {
    const mult = (num ^ (num << 6)) & 16777215;
    const div = (mult ^ (mult >> 5)) & 16777215;
    return (div ^ (div << 11)) & 16777215;
  };

  const twoThousandthNumbers = numbers.map((num) =>
    Array(NUM_ITERATIONS)
      .fill("")
      .reduce((acc) => iterate(acc), num)
  );

  return twoThousandthNumbers.reduce((acc, val) => acc + val, 0);
};

const part2 = (rawInput: string) => {
  const NUM_ITERATIONS = 2000;

  const numbers = parseInput(rawInput);

  const iterate = (num: number) => {
    const mult = (num ^ (num << 6)) & 16777215;
    const div = (mult ^ (mult >> 5)) & 16777215;
    return (div ^ (div << 11)) & 16777215;
  };

  const endDigits = numbers.map((num) => {
    let prev = num;

    return [
      num,
      ...Array(NUM_ITERATIONS)
        .fill("")
        .map(() => (prev = iterate(prev))),
    ].map((num) => num % 10);
  });

  /*
  let max = 0;
  const testedSequences: string[] = [];

  for (let sellerIdx = 0; sellerIdx < endDigits.length; sellerIdx++) {
    for (let diffIdx = 4; diffIdx < NUM_ITERATIONS + 1; diffIdx++) {
      const sequence = [
        endDigits[sellerIdx][diffIdx] - endDigits[sellerIdx][diffIdx - 1],
        endDigits[sellerIdx][diffIdx - 1] - endDigits[sellerIdx][diffIdx - 2],
        endDigits[sellerIdx][diffIdx - 2] - endDigits[sellerIdx][diffIdx - 3],
        endDigits[sellerIdx][diffIdx - 3] - endDigits[sellerIdx][diffIdx - 4],
      ];

      if (!testedSequences.includes(sequence.join(","))) {
        testedSequences.push(sequence.join(","));

        const sums = endDigits
          .slice(sellerIdx)
          .map(
            (digits) =>
              digits.find(
                (elm, idx) =>
                  idx >= 4 &&
                  digits[idx] - digits[idx - 1] === sequence[0] &&
                  digits[idx - 1] - digits[idx - 2] === sequence[1] &&
                  digits[idx - 2] - digits[idx - 3] === sequence[2] &&
                  digits[idx - 3] - digits[idx - 4] === sequence[3]
              ) ?? 0
          );

        const newMax = sums.reduce((acc, val) => acc + val, 0);
        if (newMax > max) {
          max = newMax;
        }
      }
    }
  }

  return max;
  */

  const sequences: { [key: string]: number } = {};

  for (const digitString of endDigits) {
    const seenSequences: string[] = [];

    for (let diffIdx = 4; diffIdx < NUM_ITERATIONS + 1; diffIdx++) {
      const sequence = [
        digitString[diffIdx] - digitString[diffIdx - 1],
        digitString[diffIdx - 1] - digitString[diffIdx - 2],
        digitString[diffIdx - 2] - digitString[diffIdx - 3],
        digitString[diffIdx - 3] - digitString[diffIdx - 4],
      ];

      const sequenceStr = sequence.join(",");

      if (!seenSequences.includes(sequenceStr)) {
        seenSequences.push(sequenceStr);

        if (!(sequenceStr in sequences)) {
          sequences[sequenceStr] = 0;
        }

        sequences[sequenceStr] += digitString[diffIdx];
      }
    }
  }

  return Math.max(...Object.values(sequences));
};

run({
  part1: {
    tests: [
      {
        input: `1
10
100
2024`,
        expected: 37327623,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `1
2
3
2024`,
        expected: 23,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});

/*
before: 896384.560458ms
after: 46764.727ms
*/
