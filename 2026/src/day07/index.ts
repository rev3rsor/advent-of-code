import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const rows = input.split("\n");

  const locations: { [key: string]: [number, number] } = {};

  const getLocation = (loc: string): [number, number] => {
    if (loc in locations) {
      return locations[loc];
    }

    const instruction = rows.find((row) => row.startsWith(`${loc} `))!;

    const match1 = instruction.match(/^([A-Z]+) is at (\d+),(\d+)$/);
    if (match1) {
      const x = Number(match1[2]);
      const y = Number(match1[3]);
      locations[loc] = [x, y];
      return [x, y];
    }

    const match2 = instruction.match(
      /^([A-Z]+) is ([+-]\d+),([+-]\d+) from ([A-Z]+)$/,
    );
    if (match2) {
      const x = Number(match2[2]);
      const y = Number(match2[3]);
      const origin = match2[4];

      const [originX, originY] = getLocation(origin);
      const answer: [number, number] = [originX + x, originY + y];

      locations[loc] = answer;
      return answer;
    }

    const match3 = instruction.match(
      /^([A-Z]+) is between ([A-Z]+) and ([A-Z]+)$/,
    );
    if (match3) {
      const originA = match3[2];
      const originB = match3[3];

      const [originAX, originAY] = getLocation(originA);
      const [originBX, originBY] = getLocation(originB);
      const answer: [number, number] = [
        (originAX + originBX) / 2,
        (originAY + originBY) / 2,
      ];

      locations[loc] = answer;
      return answer;
    }

    return [0, 0];
  };

  return String(getLocation("SHOVEL"));
};

// naive implementation works for part 1
// slightly more robust implementation of the same method involves
// checking the required variable in any position in the instruction, not just the first
const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
};

run({
  part1: {
    tests: [
      {
        input: `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`,
        expected: "10185,13797",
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
