import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput
    .split("\n")
    .map(
      (line) =>
        line
          .split(" ")
          .map((part) => part.replace(/\w=/, "").split(",").map(Number)) as [
          [number, number],
          [number, number]
        ]
    );

const positiveMod = (num: number, mod: number) => ((num % mod) + mod) % mod;

const part1 = (rawInput: string) => {
  const lines = parseInput(rawInput);

  const width = lines.length <= 12 ? 11 : 101;
  const height = lines.length <= 12 ? 7 : 103;

  const NUM_SECONDS = 100;

  const finalPositions = lines.map(([[startX, startY], [vX, vY]]) => [
    positiveMod(startX + NUM_SECONDS * vX, width),
    positiveMod(startY + NUM_SECONDS * vY, height),
  ]);

  const quadrants = [0, 1, 2, 3].map(
    (quadrant) =>
      finalPositions.filter(
        ([posX, posY]) =>
          (quadrant % 2 === 0
            ? posX < (width - 1) / 2
            : posX > (width - 1) / 2) &&
          (quadrant < 2 ? posY < (height - 1) / 2 : posY > (height - 1) / 2)
      ).length
  );

  return quadrants.reduce((acc, val) => acc * val, 1);
};

const part2 = (rawInput: string) => {
  const lines = parseInput(rawInput);

  const width = lines.length <= 12 ? 11 : 101;
  const height = lines.length <= 12 ? 7 : 103;

  let numSeconds = 0;

  while (true) {
    const finalPositions = lines.map(([[startX, startY], [vX, vY]]) => [
      positiveMod(startX + numSeconds * vX, width),
      positiveMod(startY + numSeconds * vY, height),
    ]);

    const finalPositionString = finalPositions
      .map(([x, y]) => `${x},${y}`)
      .join(" ");

    const outputGrid = () =>
      Array(height)
        .fill("")
        .map((unused, rowIdx) =>
          Array(width)
            .fill("")
            .map((unused2, colIdx) =>
              finalPositionString.includes(`${colIdx},${rowIdx}`) ? "*" : "."
            )
            .join("")
        );

    const quadrants = [0, 1, 2, 3].map(
      (quadrant) =>
        finalPositions.filter(
          ([posX, posY]) =>
            (quadrant % 2 === 0
              ? posX < (width - 1) / 2
              : posX > (width - 1) / 2) &&
            (quadrant < 2 ? posY < (height - 1) / 2 : posY > (height - 1) / 2)
        ).length
    );

    const gridStr = outputGrid();
    const trimmedGridStr = gridStr.slice(10).map((row) => row.slice(10));

    if (
      trimmedGridStr.filter(
        (row) =>
          row.slice(0, (row.length - 1) / 2) ===
          row
            .slice((row.length + 1) / 2)
            .split("")
            .reverse()
            .join("")
      ).length >
        trimmedGridStr.length / 4 ||
      trimmedGridStr.filter((row) => row[(row.length - 1) / 2] === "*").length >
        trimmedGridStr.length / 4
    ) {
      console.log(numSeconds);
      console.log(gridStr.join("\n"));
    }

    numSeconds++;
  }
};

run({
  part1: {
    tests: [
      {
        input: `p=0,4 v=3,-3
p=6,3 v=-1,-3
p=10,3 v=-1,2
p=2,0 v=2,-1
p=0,0 v=1,3
p=3,0 v=-2,-2
p=7,6 v=-1,-3
p=3,0 v=-1,-2
p=9,3 v=2,3
p=7,3 v=-1,2
p=2,4 v=2,-3
p=9,5 v=-3,-3`,
        expected: 12,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      //       {
      //         input: `p=0,4 v=3,-3
      // p=6,3 v=-1,-3
      // p=10,3 v=-1,2
      // p=2,0 v=2,-1
      // p=0,0 v=1,3
      // p=3,0 v=-2,-2
      // p=7,6 v=-1,-3
      // p=3,0 v=-1,-2
      // p=9,3 v=2,3
      // p=7,3 v=-1,2
      // p=2,4 v=2,-3
      // p=9,5 v=-3,-3`,
      //         expected: "",
      //       },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
