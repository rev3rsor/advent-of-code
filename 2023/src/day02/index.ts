import run from "aocrunner";

const parseInput = (rawInput: string) => {
  const lines = rawInput.split("\n");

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

  return games;
};

const part1 = (rawInput: string) => {
  const MAX_RED = 12;
  const MAX_GREEN = 13;
  const MAX_BLUE = 14;

  const games = parseInput(rawInput);

  return games.reduce(
    (sum, handful, idx) =>
      handful.every(
        (combination) =>
          combination.red <= MAX_RED &&
          combination.green <= MAX_GREEN &&
          combination.blue <= MAX_BLUE,
      )
        ? sum + (idx + 1)
        : sum,
    0,
  );
};

const part2 = (rawInput: string) => {
  const games = parseInput(rawInput);

  return games
    .map(
      (game) =>
        Math.max(...game.map(({ red }) => red)) *
        Math.max(...game.map(({ green }) => green)) *
        Math.max(...game.map(({ blue }) => blue)),
    )
    .reduce((acc, val) => acc + val, 0);
};

run({
  part1: {
    tests: [
      {
        input: `Game 1: 3 blue, 4 red; 1 red, 2 green, 6 blue; 2 green
Game 2: 1 blue, 2 green; 3 green, 4 blue, 1 red; 1 green, 1 blue
Game 3: 8 green, 6 blue, 20 red; 5 blue, 4 red, 13 green; 5 green, 1 red
Game 4: 1 green, 3 red, 6 blue; 3 green, 6 red; 3 green, 15 blue, 14 red
Game 5: 6 red, 1 blue, 3 green; 2 blue, 1 red, 2 green`,
        expected: 8,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `Game 1: 3 blue, 4 red; 1 red, 2 green, 6 blue; 2 green
Game 2: 1 blue, 2 green; 3 green, 4 blue, 1 red; 1 green, 1 blue
Game 3: 8 green, 6 blue, 20 red; 5 blue, 4 red, 13 green; 5 green, 1 red
Game 4: 1 green, 3 red, 6 blue; 3 green, 6 red; 3 green, 15 blue, 14 red
Game 5: 6 red, 1 blue, 3 green; 2 blue, 1 red, 2 green`,
        expected: 2286,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
