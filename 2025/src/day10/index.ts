import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput.split("\n").map((row) => {
    const items = row.split(" ");
    const pattern = items.shift()!.replace(/\[|\]/g, "");
    const joltage = items.pop()!.replace(/\{|\}/g, "");
    const buttons = items.map((button) =>
      button.replace(/\(|\)/g, "").split(",").map(Number),
    );

    return { pattern, buttons, joltage };
  });

const part1 = (rawInput: string) => {
  const rows = parseInput(rawInput);

  const minMoves = rows.map(({ pattern, buttons }) => {
    let moves = 1;
    let possiblePatterns = [".".repeat(pattern.length)];

    while (true) {
      const newPossiblePatterns: string[] = [];

      buttons.forEach((button) => {
        newPossiblePatterns.push(
          ...possiblePatterns.map((existingPattern) => {
            let newPattern = existingPattern.split("");
            button.forEach((idx) => {
              if (newPattern[idx] === ".") {
                newPattern[idx] = "#";
              } else {
                newPattern[idx] = ".";
              }
            });

            return newPattern.join("");
          }),
        );
      });

      if (newPossiblePatterns.includes(pattern)) break;

      possiblePatterns = [...new Set(newPossiblePatterns)];

      moves += 1;
    }

    return moves;
  });

  return minMoves.reduce((acc, val) => acc + val, 0);
};

const part2 = (rawInput: string) => {
  const rows = parseInput(rawInput);

  const minMoves = rows.map(({ joltage, buttons }) => {
    let moves = 1;
    let possiblePatterns = [Array(joltage.length).fill(0).join(",")];

    const totalJoltage = joltage
      .split(",")
      .map(Number)
      .reduce((acc, val) => acc + val, 0);

    while (true) {
      const newPossiblePatterns: string[] = [];

      const possiblePatternsAsNumbers = possiblePatterns.map((pattern) =>
        pattern.split(",").map(Number),
      );

      buttons.forEach((button) => {
        try {
          newPossiblePatterns.push(
            ...possiblePatternsAsNumbers.map((existingPattern) => {
              let newPattern = [...existingPattern];
              button.forEach((idx) => {
                newPattern[idx] += 1;
              });

              return newPattern.join(",");
            }),
          );
        } catch {
          console.log(moves);
        }
      });

      if (newPossiblePatterns.includes(joltage)) break;

      possiblePatterns = [...new Set(newPossiblePatterns)];

      moves += 1;

      if (moves > totalJoltage) break;
    }

    return moves;
  });

  return minMoves.reduce((acc, val) => acc + val, 0);
};

run({
  part1: {
    tests: [
      {
        input: `[.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}
[...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}
[.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}`,
        expected: 7,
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
