const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const positions = contents.split(",").map((val) => parseInt(val, 10));

console.log(
  Math.min(
    ...new Array(Math.max(...positions) + 1)
      .fill(0)
      .map((elm, idx) =>
        positions.reduce((sum, val) => (sum += Math.abs(val - idx)), 0)
      )
  )
);

// part 2

console.log(
  Math.min(
    ...new Array(Math.max(...positions) + 1)
      .fill(0)
      .map((elm, idx) =>
        positions.reduce(
          (sum, val) =>
            (sum += (Math.abs(val - idx) * (Math.abs(val - idx) + 1)) / 2),
          0
        )
      )
  )
);
