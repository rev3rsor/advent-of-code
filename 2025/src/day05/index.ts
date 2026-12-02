import run from "aocrunner";

const parseInput = (rawInput: string) => {
  const [rangesRaw, ingredientsRaw] = rawInput.split("\n\n");
  return {
    ranges: rangesRaw
      .split("\n")
      .map((str) => str.split("-").map(Number) as [number, number]),
    ingredients: ingredientsRaw.split("\n").map(Number),
  };
};

const part1 = (rawInput: string) => {
  const { ranges, ingredients } = parseInput(rawInput);

  let total = 0;

  ingredients.forEach((ingredient) => {
    if (
      ranges.some(
        ([rangeStart, rangeEnd]) =>
          ingredient >= rangeStart && ingredient <= rangeEnd,
      )
    ) {
      total += 1;
    }
  });

  return total;
};

const part2 = (rawInput: string) => {
  const { ranges } = parseInput(rawInput);

  const finalRanges: [number, number][] = [];

  ranges.forEach(([rangeStart, rangeEnd]) => {
    const flatFinalRanges = finalRanges.flat();
    const startIndex = flatFinalRanges.findIndex(
      (finalRangeBreakpoint) => finalRangeBreakpoint >= rangeStart,
    );

    // none of the breakpoints are greater than the current range start
    // i.e. creates a new range at the end
    if (startIndex === -1) {
      finalRanges.push([rangeStart, rangeEnd]);
      return;
    }

    const startMatchesStartPoint = startIndex % 2 === 0;

    const endIndex = flatFinalRanges.findIndex(
      (finalRangeBreakpoint, idx) =>
        (idx % 2 === 0 && finalRangeBreakpoint > rangeEnd) ||
        (idx % 2 === 1 && finalRangeBreakpoint >= rangeEnd),
    );

    const endMatchesEndPoint = endIndex % 2 === 0;

    if (endIndex === startIndex) {
      if (startMatchesStartPoint) {
        finalRanges.splice(startIndex / 2, 0, [rangeStart, rangeEnd]);
      }

      return;
    }

    // const indexOfStartRange = finalRanges.findIndex(
    //   ([finalRangeStart]) => rangeStart <= finalRangeStart,
    // );
    // const indexOfEndRange = finalRanges.findIndex(
    //   ([finalRangeStart]) => rangeEnd <= finalRangeStart,
    // );

    // if (indexOfStartRange === -1) {
    //   if (indexOfEndRange === -1) {
    //     // creates a new range at the start
    //     finalRanges.unshift([rangeStart, rangeEnd]);
    //     return;
    //   }
    // }
  });

  return;
};

run({
  part1: {
    tests: [
      {
        input: `3-5
10-14
16-20
12-18

1
5
8
11
17
32`,
        expected: 3,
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
