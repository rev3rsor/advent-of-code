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
  const instructions = input.split("\n");

  const checkedInstructions: string[] = [];

  const coefficients: { [key: string]: number } = { X: 1 };
  let offset = [0, 0];

  const iterate = (
    loc: string,
  ): { coefficients: [string, number][]; offset: [number, number] } | null => {
    const instruction = instructions.find(
      (instruction) =>
        new RegExp(`\\b${loc}\\b`).test(instruction) &&
        !checkedInstructions.includes(instruction),
    )!;

    checkedInstructions.push(instruction);

    if (!instruction) {
      console.log(checkedInstructions);
      return null;
    }

    const match1 = instruction.match(/^([A-Z]+) is at (\d+),(\d+)$/);
    if (match1) {
      const x = Number(match1[2]);
      const y = Number(match1[3]);
      return { coefficients: [], offset: [x, y] };
    }

    const match2 = instruction.match(
      /^([A-Z]+) is ([+-]\d+),([+-]\d+) from ([A-Z]+)$/,
    );
    if (match2) {
      const [newLocation, sign] =
        match2[1] === loc ? [match2[4], -1] : [match2[1], 1];

      return {
        coefficients: [[newLocation, 1]],
        offset: [Number(match2[2]) * sign, Number(match2[3]) * sign],
      };
    }

    const match3 = instruction.match(
      /^([A-Z]+) is between ([A-Z]+) and ([A-Z]+)$/,
    );
    if (match3) {
      if (match3[1] === loc) {
        return {
          coefficients: [
            [match3[2], 0.5],
            [match3[3], 0.5],
          ],
          offset: [0, 0],
        };
      }

      const newLocation = match3[2] === loc ? match3[3] : match3[2];

      return {
        coefficients: [
          [match3[1], 2],
          [newLocation, -1],
        ],
        offset: [0, 0],
      };
    }

    return {
      coefficients: [],
      offset: [0, 0],
    };
  };

  while (
    !Object.values(coefficients).every((coefficient) => coefficient === 0)
  ) {
    const before = String(coefficients);

    Object.entries(coefficients).forEach(([location, coefficient]) => {
      const result = iterate(location);

      if (!result) {
        return;
      }

      const { coefficients: newCoefficients, offset: newOffset } = result;

      newCoefficients.forEach(([newLocation, newCoefficient]) => {
        if (!(newLocation in coefficients)) {
          coefficients[newLocation] = 0;
        }
        coefficients[newLocation] += newCoefficient * coefficient;
        if (coefficients[newLocation] === 0) {
          delete coefficients[newLocation];
        }
      });

      delete coefficients[location];

      offset = [
        offset[0] + coefficient * newOffset[0],
        offset[1] + coefficient * newOffset[1],
      ];
    });
  }

  return String(offset);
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
