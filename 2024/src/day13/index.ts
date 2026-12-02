import run from "aocrunner";

const parseInput = (rawInput: string, offset = 0) => {
  const lines = rawInput.split("\n\n");

  return lines.map((line) => {
    const [aRaw, bRaw, sumRaw] = line.split("\n");

    const buttonRegex = /X\+(\d+), Y\+(\d+)/;
    const [, axRaw, ayRaw] = aRaw.match(buttonRegex)!;
    const [, bxRaw, byRaw] = bRaw.match(buttonRegex)!;

    const [, sumXRaw, sumYRaw] = sumRaw.match(/X=(\d+), Y=(\d+)/)!;

    return {
      a: [Number(axRaw), Number(ayRaw)],
      b: [Number(bxRaw), Number(byRaw)],
      sum: [Number(sumXRaw), Number(sumYRaw)],
    };
  });
};

const part1 = (rawInput: string) => {
  const MAX_PRESSES = 100;
  const A_COST = 3;
  const B_COST = 1;

  const maps = parseInput(rawInput);

  const costs = maps.map(({ a: [ax, ay], b: [bx, by], sum: [sumX, sumY] }) => {
    let minCost = Infinity;

    for (let aPresses = 0; aPresses <= MAX_PRESSES; aPresses++) {
      const requiredX = sumX - ax * aPresses;
      const requiredY = sumY - ay * aPresses;

      if (
        requiredX % bx === 0 &&
        requiredY % by === 0 &&
        requiredX / bx === requiredY / by
      ) {
        const cost = aPresses * A_COST + (requiredX / bx) * B_COST;
        if (cost < minCost) {
          minCost = cost;
        }
      }
    }

    return minCost === Infinity ? 0 : minCost;
  });

  return costs.reduce((acc, val) => acc + val, 0);
};

const gcdMemo: { [key: string]: number } = {};

// Euclidean algorithm
const gcd = (a: number, b: number): number => {
  const [min, max] = [a, b].sort((a, b) => a - b);

  const key = [min, max].join(",");
  if (key in gcdMemo) {
    return gcdMemo[key];
  }

  if (max % min === 0) {
    gcdMemo[key] = min;
    return min;
  }

  const result = gcd(min, max % min);
  gcdMemo[key] = result;
  return result;
};

const lcm = (a: number, b: number) => (a * b) / gcd(a, b);

const part2 = (rawInput: string) => {
  const OFFSET = 10000000000000;
  const A_COST = 3;
  const B_COST = 1;

  const maps = parseInput(rawInput, OFFSET);

  const costs = maps.map(
    ({ a: [ax, ay], b: [bx, by], sum: [sumX, sumY] }) => {}
  );

  return;
};

run({
  part1: {
    tests: [
      {
        input: `Button A: X+94, Y+34
Button B: X+22, Y+67
Prize: X=8400, Y=5400

Button A: X+26, Y+66
Button B: X+67, Y+21
Prize: X=12748, Y=12176

Button A: X+17, Y+86
Button B: X+84, Y+37
Prize: X=7870, Y=6450

Button A: X+69, Y+23
Button B: X+27, Y+71
Prize: X=18641, Y=10279`,
        expected: 480,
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
