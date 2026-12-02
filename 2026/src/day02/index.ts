import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const part1 = (rawInput: string) => {
  const colorOrder = ["r", "o", "y", "g", "b", "v"];

  const input = parseInput(rawInput);

  let distance = 0;
  let currentIndex = 0;

  for (const char of input.split("")) {
    const newIndex = colorOrder.indexOf(char);
    let newDistance = newIndex - currentIndex;
    if (newDistance <= 0) {
      newDistance += colorOrder.length;
    }

    distance += newDistance;
    currentIndex = newIndex;
  }

  return distance;
};

const part2 = (rawInput: string) => {
  const colorOrder = ["r", "o", "y", "g", "b", "v"];

  const sortColorOrder = ["r", "v", "b", "g", "y", "o"];

  const input = parseInput(rawInput);

  const sortedInput = input
    .split("")
    .sort((a, b) => sortColorOrder.indexOf(a) - sortColorOrder.indexOf(b));

  let distance = 0;
  let currentIndex = 0;

  for (const char of sortedInput) {
    const newIndex = colorOrder.indexOf(char);
    let newDistance = newIndex - currentIndex;
    if (newDistance <= 0) {
      newDistance += colorOrder.length;
    }

    distance += newDistance;
    currentIndex = newIndex;
  }

  return distance;
};

run({
  part1: {
    tests: [
      {
        input: `obbvb`,
        expected: 16,
      },
      {
        input: `roygbv`,
        expected: 11,
      },
      {
        input: `vbgyor`,
        expected: 30,
      },
      {
        input: `vvvvvv`,
        expected: 35,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `rybryb`,
        expected: 32,
      },
      {
        input: `vrvbvg`,
        expected: 33,
      },
      {
        input: `groovyyoyo`,
        expected: 55,
      },
      {
        input: `roygbvroygbvroygbv`,
        expected: 103,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
