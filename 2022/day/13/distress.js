const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const pairs = contents
  .split("\n\n")
  .map((lines) => lines.split("\n").map(JSON.parse));

const compareElements = (a, b) => {
  if (typeof a === "undefined") {
    return -1;
  }

  if (typeof b === "undefined") {
    return 1;
  }

  if (typeof a === "number" && typeof b === "number") {
    return a - b;
  }

  if (!Array.isArray(a)) {
    return compareElements([a], b);
  }

  if (!Array.isArray(b)) {
    return compareElements(a, [b]);
  }

  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const result = compareElements(a[i], b[i]);
    if (result) {
      return result;
    }
  }

  return 0;
};

console.log(
  pairs.reduce(
    (sum, pair, idx) => (compareElements(...pair) < 0 ? sum + idx + 1 : sum),
    0
  )
);

// part 2

const sortedPairs = [...pairs.flat(), [[2]], [[6]]].sort(compareElements);
const divider1 = sortedPairs.findIndex(
  (elm) => JSON.stringify(elm) === JSON.stringify([[2]])
);
const divider2 = sortedPairs.findIndex(
  (elm) => JSON.stringify(elm) === JSON.stringify([[6]])
);

console.log((divider1 + 1) * (divider2 + 1));
