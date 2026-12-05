import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const instructionTypes = [
  ...new Map([
    [
      /^\[(\d+)\]$/,
      (operand: number) => (prev: number) =>
        Number(`${String(prev)}${operand}`),
    ],
    [/^\[\*(\d+)\]$/, (operand: number) => (prev: number) => prev * operand],
    [
      /^\[\/(\d+)\]$/,
      (operand: number) => (prev: number) => Math.floor(prev / operand),
    ],
    [
      /^\[(\d+)->(\d+)\]$/,
      (operandA: number, operandB: number) => (prev: number) =>
        Number(
          String(prev).replace(
            new RegExp(String(operandA), "g"),
            String(operandB),
          ),
        ),
    ],
    [/^\[oct\]$/, () => (prev: number) => Number(prev.toString(8))],
    [/^\[bksp\]$/, () => (prev: number) => Math.floor(prev / 10)],
  ]).entries(),
];

const getFunc = (instruction: string) => {
  const entry = instructionTypes.find(([type]) => type.test(instruction));
  if (!entry) {
    return (prev: number) => prev;
  }

  const match = instruction.match(entry[0]);
  return entry[1](Number(match?.[1]), Number(match?.[2]));
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const instructions = input.split(" ");

  const functions = [
    ...instructions.map((instruction) => getFunc(instruction)),
    (prev: number) => prev,
  ];

  const possibleValues = new Set<number>();

  // starting instruction can only be number-only
  functions.forEach((func1) => {
    functions.forEach((func2) => {
      functions.forEach((func3) => {
        const result = func3(func2(func1(0)));
        possibleValues.add(result);
      });
    });
  });

  return [...possibleValues.values()].reduce((acc, val) => acc + val, 0);
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const instructions = input.split(" ");

  const functions = instructions.map((instruction) => getFunc(instruction));

  const possibleValues = new Set<number>([0]);
  let newValues = [0];

  while (true) {
    const tempNewValues: number[] = [];

    [...newValues].forEach((value) => {
      functions.forEach((func) => {
        const newValue = func(value);
        if (!possibleValues.has(newValue) && newValue < 10000) {
          possibleValues.add(newValue);
          tempNewValues.push(newValue);
        }
      });
    });

    if (tempNewValues.length === 0) break;

    newValues = tempNewValues;
  }

  return [...possibleValues.values()].reduce((acc, val) => acc + val, 0);
};

run({
  part1: {
    tests: [
      {
        input: `[9] [*9] [/2] [1->9] [oct] [bksp]`,
        expected: 4268,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `[9] [*9] [/2] [1->9] [oct] [bksp]`,
        expected: 35332647,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
