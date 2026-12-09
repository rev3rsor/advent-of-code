import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const costMap = {
  "|": 2,
  "-": 3,
  F: 5,
  7: 7,
  L: 11,
  J: 13,
};

const connectUp = ["F", "7", "|"];
const connectDown = ["L", "J", "|"];
const connectLeft = ["F", "L", "-"];
const connectRight = ["7", "J", "-"];
const notConnected = [undefined, "#"];
const notUp = ["F", "7", "-"];
const notDown = ["L", "J", "-"];
const notLeft = ["F", "L", "|"];
const notRight = ["7", "J", "|"];

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const grid = input.split("\n").map((row) => row.split(""));

  while (true) {
    const updatedTiles = [];

    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[0].length; x++) {
        if (grid[y][x] === ".") {
          const up = grid[y - 1]?.[x];
          const down = grid[y + 1]?.[x];
          const left = grid[y][x - 1];
          const right = grid[y][x + 1];

          if (
            (connectUp.includes(up) && connectDown.includes(down)) ||
            ([...notConnected, ...notRight].includes(left) &&
              [...notConnected, ...notLeft].includes(right))
          ) {
            grid[y][x] = "|";
            updatedTiles.push(`${x},${y}`);
            continue;
          }

          if (
            (connectLeft.includes(left) && connectRight.includes(right)) ||
            ([...notConnected, ...notDown].includes(up) &&
              [...notConnected, ...notUp].includes(down))
          ) {
            grid[y][x] = "-";
            updatedTiles.push(`${x},${y}`);
            continue;
          }

          if (
            (connectRight.includes(right) && connectDown.includes(down)) ||
            ([...notConnected, ...notDown].includes(up) &&
              [...notConnected, ...notRight].includes(left))
          ) {
            grid[y][x] = "F";
            updatedTiles.push(`${x},${y}`);
            continue;
          }

          if (
            (connectLeft.includes(left) && connectDown.includes(down)) ||
            ([...notConnected, ...notDown].includes(up) &&
              [...notConnected, ...notLeft].includes(right))
          ) {
            grid[y][x] = "7";
            updatedTiles.push(`${x},${y}`);
            continue;
          }

          if (
            (connectUp.includes(up) && connectRight.includes(right)) ||
            ([...notConnected, ...notUp].includes(down) &&
              [...notConnected, ...notRight].includes(left))
          ) {
            grid[y][x] = "L";
            updatedTiles.push(`${x},${y}`);
            continue;
          }

          if (
            (connectUp.includes(up) && connectLeft.includes(left)) ||
            ([...notConnected, ...notUp].includes(down) &&
              [...notConnected, ...notLeft].includes(right))
          ) {
            grid[y][x] = "J";
            updatedTiles.push(`${x},${y}`);
            continue;
          }
        }
      }
    }

    if (updatedTiles.length === 0) break;
  }

  const getCost = (x: number, y: number, tile: keyof typeof costMap) => {
    return (1 + x * 1000 + y) * costMap[tile];
  };

  return grid
    .map((row, rowIdx) =>
      row
        .map((char, idx) =>
          char in costMap
            ? getCost(idx, rowIdx, char as keyof typeof costMap)
            : 0,
        )
        .reduce((acc, val) => acc + val, 0),
    )
    .reduce((acc, val) => acc + val, 0);
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
};

run({
  part1: {
    tests: [
      {
        input: `...#..
......
F...F.
L..7..
......
...#..`,
        expected: 290521,
      },
      {
        input: `F-7
|#|
L-J`,
        expected: 50104,
      },
      {
        input: `..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`,
        expected: 1853455,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
