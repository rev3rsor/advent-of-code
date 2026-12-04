import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const rows = input.split("\n");

  const instructions = rows.map((row) => {
    const rowStr = row.split("");

    outer: for (let count = 1; count <= row.length; count++) {
      // e.g. num = 3: count 3 at a time, starting at idx = 0, then idx = 1, ...
      for (let startIdx = 0; startIdx <= count; startIdx++) {
        if (
          [
            ...new Set(
              rowStr.flatMap((char, idx) =>
                idx % count === startIdx && char !== "?" ? [char] : [],
              ),
            ),
          ].length <= 1
        ) {
        } else {
          continue outer;
        }
      }

      return count;
    }

    return row.length;
  });

  return instructions.reduce((acc, val) => acc + val, 0);
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const row = input.split("\n").join("");
  const rowStr = row.split("");

  outer: for (let count = 1; count <= row.length; count++) {
    // e.g. num = 3: count 3 at a time, starting at idx = 0, then idx = 1, ...
    for (let startIdx = 0; startIdx <= count; startIdx++) {
      if (
        [
          ...new Set(
            rowStr.flatMap((char, idx) =>
              idx % count === startIdx && char !== "?" ? [char] : [],
            ),
          ),
        ].length <= 1
      ) {
      } else {
        continue outer;
      }
    }

    return count;
  }
};

run({
  part1: {
    tests: [
      {
        input: `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`,
        expected: 16,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`,
        expected: 16,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
