import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split("\n");

const part1 = (rawInput: string) => {
  const lines = parseInput(rawInput);

  let positions: number[] = [];
  let score = 0;

  lines.forEach((line) => {
    if (line === ".".repeat(line.length)) return;

    const indexOfS = line.indexOf("S");
    if (indexOfS !== -1) {
      positions = [indexOfS];
      return;
    }

    line.split("").forEach((char, idx) => {
      const indexOfIdx = positions.indexOf(idx);
      if (char === "^" && indexOfIdx !== -1) {
        positions.splice(indexOfIdx, 1, idx - 1, idx + 1);
        score += 1;
      }
    });

    positions = [...new Set(positions)];
  });

  return score;
};

const part2 = (rawInput: string) => {
  const lines = parseInput(rawInput);

  let positionMap: number[] = Array(lines[0].length).fill(0);

  lines.forEach((line) => {
    if (line === ".".repeat(line.length)) return;

    const indexOfS = line.indexOf("S");
    if (indexOfS !== -1) {
      positionMap[indexOfS] += 1;
      return;
    }

    line.split("").forEach((char, idx) => {
      const indexOfIdx = positionMap[idx];
      if (char === "^" && indexOfIdx > 0) {
        positionMap[idx - 1] += positionMap[idx];
        positionMap[idx + 1] += positionMap[idx];
        positionMap[idx] = 0;
      }
    });
  });

  return positionMap.reduce((acc, val) => acc + val, 0);
};

run({
  part1: {
    tests: [
      {
        input: `.......S.......
...............
.......^.......
...............
......^.^......
...............
.....^.^.^.....
...............
....^.^...^....
...............
...^.^...^.^...
...............
..^...^.....^..
...............
.^.^.^.^.^...^.
...............`,
        expected: 21,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `.......S.......
...............
.......^.......
...............
......^.^......
...............
.....^.^.^.....
...............
....^.^...^....
...............
...^.^...^.^...
...............
..^...^.....^..
...............
.^.^.^.^.^...^.
...............`,
        expected: 40,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
