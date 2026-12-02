const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

const MAX_RED = 12;
const MAX_GREEN = 13;
const MAX_BLUE = 14;

const lines = contents.split("\n");

const games = lines.map((line) => {
  const combinations = line.replace(/Game \d+: /, "").split("; ");
  return combinations.map((combination) => {
    return {
      red: Number(combination.match(/(\d+) red/)?.[1] || 0),
      green: Number(combination.match(/(\d+) green/)?.[1] || 0),
      blue: Number(combination.match(/(\d+) blue/)?.[1] || 0),
    };
  });
});

const sum = games.reduce(
  (sum, handful, idx) =>
    handful.every(
      (combination) =>
        combination.red <= MAX_RED &&
        combination.green <= MAX_GREEN &&
        combination.blue <= MAX_BLUE
    )
      ? sum + (idx + 1)
      : sum,
  0
);

console.log(sum);

const powers = games.map(
  (game) =>
    Math.max(...game.map(({ red }) => red)) *
    Math.max(...game.map(({ green }) => green)) *
    Math.max(...game.map(({ blue }) => blue))
);

console.log(powers.reduce((acc, val) => acc + val, 0));
