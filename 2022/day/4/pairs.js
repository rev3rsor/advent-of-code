const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const containsEntireRange = (start1, end1, start2, end2) =>
  (start1 >= start2 && end1 <= end2) || (start2 >= start1 && end2 <= end1);

console.log(
  contents.split("\n").filter((str) => {
    const [start1, end1, start2, end2] = str
      .split(",")
      .flatMap((pair) => pair.split("-").map((val) => parseInt(val, 10)));
    return containsEntireRange(start1, end1, start2, end2);
  }).length
);

// part 2

const hasOverlap = (start1, end1, start2, end2) =>
  !(start2 > end1 || end2 < start1);

console.log(
  contents.split("\n").filter((str) => {
    const [start1, end1, start2, end2] = str
      .split(",")
      .flatMap((pair) => pair.split("-").map((val) => parseInt(val, 10)));
    return hasOverlap(start1, end1, start2, end2);
  }).length
);
