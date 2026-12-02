const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const lines = contents.split("\n");
const outputs = lines.map((str) => str.split(" | ")[1]);

console.log(
  outputs.reduce(
    (sum, val) =>
      sum +
      val.split(" ").filter((str) => [2, 3, 4, 7].includes(str.length)).length,
    0
  )
);

// part 2

/*
 tttt
u    v
u    v
 wwww
x    y
x    y
 zzzz

- 2 characters (1) must be vy
- 3 characters (7) must be tvy
- 4 characters (4) must be uvwy
- 5 characters (2, 3, 5) must be tvwxz, tvwyz, tuwyz
- 6 characters (0, 6, 9) must be tuvxyz, tuwxyz, tuvwyz (excluding w, v, x respectively)

logic order:

- 3 must be the one that includes v, y
- 9 must be the one that includes <all of 3> -> determines x
- 6 must be the other length 6 that does not contain both v, y -> determines v
- v determines y (from length 2)

- to differentiate 2, 3, 5:
    - 3 must be the one that includes v, y
    - 2 must be the one that includes x
    - 5 is remaining
- to differentiate 0, 6, 9:
    - 6 must be the one that excludes v
    - 9 must be the one that excludes x
    - 0 is remaining
*/

const letters = ["a", "b", "c", "d", "e", "f", "g"];

const parsePatterns = (patterns) => {
  const map = {};

  const length2 = patterns.find((str) => str.length === 2);
  const length5 = patterns.filter((str) => str.length === 5);
  const length6 = patterns.filter((str) => str.length === 6);

  const patternThree = length5.find((str) =>
    length2.split("").every((char) => str.includes(char))
  );

  const patternNine = length6.find((str) =>
    patternThree.split("").every((char) => str.includes(char))
  );

  map.x = letters.find((letter) => !patternNine.includes(letter));

  const patternSix = length6.find(
    (str) =>
      str !== patternNine &&
      !length2.split("").every((char) => str.includes(char))
  );

  map.v = letters.find((letter) => !patternSix.includes(letter));

  map.y = length2.replace(map.v, "");

  return map;
};

const getOutputFromPatternMap = (outputStr, map) => {
  switch (outputStr.length) {
    case 2:
      return 1;
    case 3:
      return 7;
    case 4:
      return 4;
    case 5: {
      if (outputStr.includes(map.x)) {
        return 2;
      }
      if (outputStr.includes(map.v) && outputStr.includes(map.y)) {
        return 3;
      }
      return 5;
    }
    case 6: {
      if (!outputStr.includes(map.v)) {
        return 6;
      }

      if (!outputStr.includes(map.x)) {
        return 9;
      }

      return 0;
    }
    case 7:
      return 8;
  }
};

console.log(
  lines
    .map((line) => {
      const [pattern, output] = line.split(" | ");
      const map = parsePatterns(pattern.split(" "));

      const outputNumber = parseInt(
        output
          .split(" ")
          .map((outputStr) => getOutputFromPatternMap(outputStr, map))
          .join(""),
        0
      );

      return outputNumber;
    })
    .reduce((sum, val) => sum + val, 0)
);
