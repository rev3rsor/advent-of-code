import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput
    .split("\n")
    .reverse()
    .map((row) => row.trim().split(/\s+/));

const part1 = (rawInput: string) => {
  const [operators, ...numberRowsRaw] = parseInput(rawInput);
  const numberRows = numberRowsRaw.map((row) => row.map(Number));

  return operators
    .map((operator, idx) =>
      operator === "*"
        ? numberRows.map((row) => row[idx]).reduce((acc, val) => acc * val, 1)
        : operator === "+"
        ? numberRows.map((row) => row[idx]).reduce((acc, val) => acc + val, 0)
        : 0,
    )
    .reduce((acc, val) => acc + val, 0);
};

const part2 = (rawInput: string) => {
  const lines = rawInput.split("\n");
  const newData: { numbers: number[]; operator: string }[] = [];

  let currentObj: { numbers: number[]; operator: string } = {
    numbers: [],
    operator: "",
  };

  for (let i = 0; i < lines[0].length; i++) {
    let column = lines.map((line) => line[i]).join("");

    if (column.trim() === "") {
      newData.push(currentObj);

      currentObj = {
        numbers: [],
        operator: "",
      };

      continue;
    }

    if (column.includes("+")) {
      currentObj.operator = "+";
      column = column.replace("+", "");
    }
    if (column.includes("*")) {
      currentObj.operator = "*";
      column = column.replace("*", "");
    }

    currentObj.numbers.push(Number(column));
  }

  newData.push(currentObj);

  return newData
    .map(({ numbers, operator }) =>
      operator === "*"
        ? numbers.reduce((acc, val) => acc * val, 1)
        : operator === "+"
        ? numbers.reduce((acc, val) => acc + val, 0)
        : 0,
    )
    .reduce((acc, val) => acc + val, 0);
};

run({
  part1: {
    tests: [
      {
        input: `123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  `,
        expected: 4277556,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  `,
        expected: 3263827,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
