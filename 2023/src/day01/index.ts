import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split("\n");

const part1 = (rawInput: string) => {
  const lines = parseInput(rawInput);

  return lines
    .map((line) => {
      const matches = line.match(/\d/g)!;
      return 10 * Number(matches[0]) + Number(matches[matches.length - 1]);
    })
    .reduce((acc, val) => acc + val, 0);
};

const numberMap = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
};

const part2 = (rawInput: string) => {
  const lines = parseInput(rawInput);

  return lines
    .map((line) => {
      const matches: (keyof typeof numberMap)[] = [];
      const regex = new RegExp(`\\d|${Object.keys(numberMap).join("|")}`, "g");

      let match = regex.exec(line);
      while (match) {
        matches.push(match[0] as keyof typeof numberMap);
        regex.lastIndex = match.index + 1;
        match = regex.exec(line);
      }

      const strToNum = (str: keyof typeof numberMap) =>
        str in numberMap ? numberMap[str] : Number(str);
      return 10 * strToNum(matches[0]) + strToNum(matches[matches.length - 1]);
    })
    .reduce((acc, val) => acc + val, 0);
};

run({
  part1: {
    tests: [
      {
        input: `1abc2
pqr3stu8vwx
a1b2c3d4e5f
treb7uchet`,
        expected: 142,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `two1nine
eightwothree
abcone2threexyz
xtwone3four
4nineeightseven2
zoneight234
7pqrstsixteen`,
        expected: 281,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
