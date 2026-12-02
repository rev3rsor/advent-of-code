import run from "aocrunner";

const parseInput = (rawInput: string) => {
  const [steps, mapRaw] = rawInput.split("\n\n");

  const map = Object.fromEntries(
    mapRaw.split("\n").map((str) => {
      const [source, left, right] = str
        .replace(" = (", " ")
        .replace(", ", " ")
        .replace(")", "")
        .split(" ");
      return [source, [left, right]];
    }),
  );

  return { steps, map };
};

const part1 = (rawInput: string) => {
  const { steps, map } = parseInput(rawInput);

  let position = "AAA";
  let numSteps = 0;
  let idx = 0;

  while (true) {
    numSteps += 1;
    position = map[position][steps[idx] === "L" ? 0 : 1];
    if (position === "ZZZ") {
      break;
    }

    idx += 1;
    idx = idx % steps.length;
  }

  return numSteps;
};

const part2 = (rawInput: string) => {
  const { steps, map } = parseInput(rawInput);

  const startPositions = Object.keys(map).filter((position) =>
    position.endsWith("A"),
  );

  const zPositions: number[][] = [];

  startPositions.forEach((position, idx) => {
    let newPosition = position;
    let numSteps = 0;
    while (true) {
      newPosition =
        map[newPosition][steps[numSteps % steps.length] === "L" ? 0 : 1];

      numSteps += 1;

      if (newPosition.endsWith("Z")) {
        if (!zPositions[idx]) {
          zPositions[idx] = [];
        }

        zPositions[idx].push(numSteps);

        if (
          zPositions[idx].length > 2 &&
          zPositions[idx][zPositions[idx].length - 1] -
            zPositions[idx][zPositions[idx].length - 2] ===
            zPositions[idx][zPositions[idx].length - 2] -
              zPositions[idx][zPositions[idx].length - 3]
        ) {
          break;
        }
      }
    }
  });

  // slow lcm - 114873.983ms
  let test = zPositions[0][0];

  while (
    !zPositions.every(
      (positionList) =>
        (test - positionList[0]) % (positionList[1] - positionList[0]) === 0,
    )
  ) {
    test += zPositions[0][1] - zPositions[0][0];
  }

  return test;
};

run({
  part1: {
    tests: [
      {
        input: `RL

AAA = (BBB, CCC)
BBB = (DDD, EEE)
CCC = (ZZZ, GGG)
DDD = (DDD, DDD)
EEE = (EEE, EEE)
GGG = (GGG, GGG)
ZZZ = (ZZZ, ZZZ)`,
        expected: 2,
      },
      {
        input: `LLR

AAA = (BBB, BBB)
BBB = (AAA, ZZZ)
ZZZ = (ZZZ, ZZZ)`,
        expected: 6,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `LR

11A = (11B, XXX)
11B = (XXX, 11Z)
11Z = (11B, XXX)
22A = (22B, XXX)
22B = (22C, 22C)
22C = (22Z, 22Z)
22Z = (22B, 22B)
XXX = (XXX, XXX)`,
        expected: 6,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
