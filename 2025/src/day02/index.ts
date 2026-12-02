import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput
    .split(",")
    .map((pair) => pair.split("-").map(Number) as [number, number]);

const part1 = (rawInput: string) => {
  const ranges = parseInput(rawInput);

  let score = 0;

  ranges.forEach(([rangeStart, rangeEnd]) => {
    const firstInvalidIndexIncluded = (() => {
      const stringRangeStart = String(rangeStart);
      const numDigits = stringRangeStart.length;

      if (numDigits % 2 === 1) {
        return `1${"0".repeat((numDigits - 1) / 2)}`;
      }

      const firstHalf = stringRangeStart.slice(0, stringRangeStart.length / 2);
      return Number(firstHalf.repeat(2)) >= rangeStart
        ? firstHalf
        : String(Number(firstHalf) + 1);
    })();

    let idxToTest = firstInvalidIndexIncluded;

    while (Number(idxToTest.repeat(2)) <= rangeEnd) {
      score += Number(idxToTest.repeat(2));
      idxToTest = String(Number(idxToTest) + 1);
    }
  });

  return score;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
};

run({
  part1: {
    tests: [
      {
        input: `11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124`,
        expected: 1227775554,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124`,
        expected: 4174379265,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
