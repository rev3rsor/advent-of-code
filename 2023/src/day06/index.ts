import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split("\n");

const part1 = (rawInput: string) => {
  const [timeLine, distanceLine] = parseInput(rawInput);

  const times = timeLine
    .replace(/Time:\s+/, "")
    .split(/\s+/)
    .map(Number);
  const distances = distanceLine
    .replace(/Distance:\s+/, "")
    .split(/\s+/)
    .map(Number);

  const ways = times.map((time, idx) => {
    const requiredDistance = distances[idx];
    let minTime = 0;
    for (let i = 0; i <= time / 2; i++) {
      if (i * (time - i) > requiredDistance) {
        minTime = i;
        break;
      }
    }

    return time + 1 - 2 * minTime;
  });

  return ways.reduce((acc, val) => acc * val, 1);
};

const part2 = (rawInput: string) => {
  const [timeLine, distanceLine] = parseInput(rawInput);

  const time2 = Number(timeLine.replace(/Time:/, "").replace(/\s/g, ""));
  const distance2 = Number(
    distanceLine.replace(/Distance:/, "").replace(/\s/g, ""),
  );

  let minTime = 0;
  for (let i = 0; i <= time2 / 2; i++) {
    if (i * (time2 - i) >= distance2) {
      minTime = i;
      break;
    }
  }

  return time2 + 1 - 2 * minTime;
};

run({
  part1: {
    tests: [
      {
        input: `Time:      7  15   30
Distance:  9  40  200`,
        expected: 288,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `Time:      7  15   30
Distance:  9  40  200`,
        expected: 71503,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
