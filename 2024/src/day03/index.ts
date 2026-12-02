import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput.matchAll(/mul\((\d+),(\d+)\)/g);

const part1 = (rawInput: string) => {
  const pairs = parseInput(rawInput);

  return [...pairs].reduce(
    (acc, val) => acc + Number(val[1]) * Number(val[2]),
    0,
  );
};

const parseInput2 = (rawInput: string) =>
  rawInput.matchAll(/(?:(mul)\((\d+),(\d+)\))|(do(?:n't)?\(\))/g);

const part2 = (rawInput: string) => {
  const sequence = parseInput2(rawInput);

  let isDoing = true;
  let sum = 0;

  for (const match of sequence) {
    if (match[0] === "don't()") {
      isDoing = false;
      continue;
    }

    if (match[0] === "do()") {
      isDoing = true;
      continue;
    }

    if (match[1] === "mul" && isDoing) {
      sum += Number(match[2]) * Number(match[3]);
    }
  }

  return sum;
};

run({
  part1: {
    tests: [
      {
        input: `xmul(2,4)%&mul[3,7]!@^do_not_mul(5,5)+mul(32,64]then(mul(11,8)mul(8,5))`,
        expected: 161,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `xmul(2,4)&mul[3,7]!^don't()_mul(5,5)+mul(32,64](mul(11,8)undo()?mul(8,5))`,
        expected: 48,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
