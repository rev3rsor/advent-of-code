const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

const elves = contents
  .split("\n\n")
  .map((str) =>
    str.split("\n").reduce((acc, val) => acc + parseInt(val, 10), 0)
  );

// part 1
console.log(Math.max(...elves));

// part 2
console.log(
  [...elves]
    .sort((a, b) => b - a)
    .slice(0, 3)
    .reduce((acc, val) => acc + val, 0)
);
