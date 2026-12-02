const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

console.log(
  contents
    .split("\n")
    .map((val) => parseInt(val, 10))
    .filter((val, idx, arr) => idx > 0 && arr[idx] > arr[idx - 1]).length
);

// part 2

console.log(
  contents
    .split("\n")
    .map((val) => parseInt(val, 10))
    .filter((val, idx, arr) => idx > 2 && arr[idx] > arr[idx - 3]).length
);
