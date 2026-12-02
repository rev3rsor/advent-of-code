import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput
    .split("\n")
    .map((pair) => pair.split(",").map(Number) as [number, number]);

const part1 = (rawInput: string) => {
  const points = parseInput(rawInput);

  let maxArea = 0;

  points.forEach(([x1, y1], idx) => {
    points.slice(idx + 1).forEach(([x2, y2]) => {
      const area = (Math.abs(x2 - x1) + 1) * (Math.abs(y2 - y1) + 1);

      if (area > maxArea) {
        maxArea = area;
      }
    });
  });

  return maxArea;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
};

run({
  part1: {
    tests: [
      {
        input: `7,1
11,1
11,7
9,7
9,5
2,5
2,3
7,3`,
        expected: 50,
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
  onlyTests: false,
});
