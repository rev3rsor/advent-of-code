import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput.split("\n").map((row) => row.split("").map(Number));

const part1 = (rawInput: string) => {
  const rows = parseInput(rawInput);

  const getMax = (row: number[]) => {
    const localMax = Math.max(...row);
    const indexOfMax = row.indexOf(localMax);

    if (indexOfMax === row.length - 1) {
      const secondMax = Math.max(...row.slice(0, row.length - 1));
      return secondMax * 10 + localMax;
    }

    return localMax * 10 + Math.max(...row.slice(indexOfMax + 1));
  };

  return rows.reduce((acc, val) => acc + getMax(val), 0);
};

const part2 = (rawInput: string) => {
  const rows = parseInput(rawInput);

  return rows.reduce((sum, row) => {
    const requiredDigits = 12;
    const digits: number[] = [];

    let cumulativeStartIndex = 0;
    let rowToCheck = row.slice(0, row.length - requiredDigits + 1);

    while (digits.length < requiredDigits) {
      const localMax = Math.max(...rowToCheck);
      const indexOfMax = rowToCheck.indexOf(localMax);
      digits.push(localMax);

      cumulativeStartIndex += indexOfMax + 1;
      rowToCheck = row.slice(
        cumulativeStartIndex,
        row.length - requiredDigits + digits.length + 1,
      );
    }

    const value = Number(digits.join(""));

    return sum + value;
  }, 0);
};

run({
  part1: {
    tests: [
      {
        input: `987654321111111
811111111111119
234234234234278
818181911112111`,
        expected: 357,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `987654321111111
811111111111119
234234234234278
818181911112111`,
        expected: 3121910778619,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
