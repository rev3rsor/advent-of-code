import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput.split("\n").map((line) => line.split(/:? /).map(Number));

const part1 = (rawInput: string) => {
  const lines = parseInput(rawInput);

  const matchingLines = lines.filter(([target, ...numbers]) =>
    Array(2 ** (numbers.length - 1))
      .fill("")
      .map((unused, possibilityIdx) =>
        // binary of index
        possibilityIdx.toString(2).padStart(numbers.length - 1, "0")
      )
      .some((binaryOfIdx) => {
        const result = numbers
          .slice(1)
          .reduce(
            (acc, val, idx) =>
              binaryOfIdx[idx] === "0" ? acc + val : acc * val,
            numbers[0]
          );

        return result === target;
      })
  );

  return matchingLines.reduce((acc, [target]) => acc + target, 0);
};

const part2 = (rawInput: string) => {
  const lines = parseInput(rawInput);

  const matchingLines = lines.filter(([target, ...numbers]) =>
    Array(3 ** (numbers.length - 1))
      .fill("")
      .map((unused, possibilityIdx) =>
        // ternary of index
        possibilityIdx.toString(3).padStart(numbers.length - 1, "0")
      )
      .some((ternaryOfIdx) => {
        const result = numbers
          .slice(1)
          .reduce(
            (acc, val, idx) =>
              ternaryOfIdx[idx] === "0"
                ? acc + val
                : ternaryOfIdx[idx] === "1"
                ? acc * val
                : Number(`${acc}${val}`),
            numbers[0]
          );

        return result === target;
      })
  );

  return matchingLines.reduce((acc, [target]) => acc + target, 0);
};

run({
  part1: {
    tests: [
      {
        input: `190: 10 19
3267: 81 40 27
83: 17 5
156: 15 6
7290: 6 8 6 15
161011: 16 10 13
192: 17 8 14
21037: 9 7 18 13
292: 11 6 16 20`,
        expected: 3749,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `190: 10 19
3267: 81 40 27
83: 17 5
156: 15 6
7290: 6 8 6 15
161011: 16 10 13
192: 17 8 14
21037: 9 7 18 13
292: 11 6 16 20`,
        expected: 11387,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
