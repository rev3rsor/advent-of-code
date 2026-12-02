import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput.split("\n").map((instruction) => {
    const direction = instruction[0] === "L" ? -1 : 1;
    const amount = Number(instruction.replace(/L|R/, ""));
    return direction * amount;
  });

const positiveMod = (num: number, mod: number) => ((num % mod) + mod) % mod;

const part1 = (rawInput: string) => {
  const START_POSITION = 50;
  const SIZE = 100;

  let score = 0;
  let prev = START_POSITION;

  const input = parseInput(rawInput);

  for (const instruction of input) {
    prev = positiveMod(prev + instruction, SIZE);
    if (prev === 0) {
      score += 1;
    }
  }

  return score;
};

const part2 = (rawInput: string) => {
  const START_POSITION = 50;
  const SIZE = 100;

  let score = 0;
  let prev = START_POSITION;

  const input = parseInput(rawInput);

  for (const instruction of input) {
    const wasZero = prev === 0;

    prev = prev + instruction;
    if (prev >= SIZE) {
      score += Math.floor(prev / SIZE);
    } else if (prev <= 0) {
      score += Math.floor(-prev / SIZE) + (wasZero ? 0 : 1);
    }
    prev = positiveMod(prev, SIZE);
  }

  return score;
};

run({
  part1: {
    tests: [
      {
        input: `L68
L30
R48
L5
R60
L55
L1
L99
R14
L82`,
        expected: 3,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `L68
L30
R48
L5
R60
L55
L1
L99
R14
L82`,
        expected: 6,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
