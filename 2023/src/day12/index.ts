import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput.split("\n").map((line) => {
    const [springsRaw, numbersRaw] = line.split(" ");

    return {
      springs: springsRaw.split(/[.]+/),
      numbers: numbersRaw.split(",").map(Number),
    };
  });

const part1 = (rawInput: string) => {
  const lines = parseInput(rawInput);

  const getNumberOfCombinations = ({
    springs,
    numbers,
  }: {
    springs: string;
    numbers: number[];
  }) => {};

  return;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
};

run({
  part1: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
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
  onlyTests: false,
});
