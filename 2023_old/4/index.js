const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

const lines = contents.split("\n");

const games = lines.map((line) => {
  const [winning, selected] = line
    .replace(/Card +\d+: /, "")
    .split(" | ")
    .map((part) =>
      part
        .split(" ")
        .filter((val) => val)
        .map(Number)
    );

  return { winning, selected };
});

const scores = games.map(({ winning, selected }) =>
  Math.floor(
    2 **
      (selected.filter((selectedVal) => winning.includes(selectedVal)).length -
        1)
  )
);

console.log(scores.reduce((acc, val) => acc + val, 0));

const copies = Array(lines.length).fill(1);

games.forEach(({ winning, selected }, idx) => {
  const matching = selected.filter((selectedVal) =>
    winning.includes(selectedVal)
  ).length;

  for (let i = 0; i < matching; i += 1) {
    copies[i + idx + 1] += copies[idx];
  }
});

console.log(copies.reduce((acc, val) => acc + val, 0));
