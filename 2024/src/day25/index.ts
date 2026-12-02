import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput.split("\n\n").map((obj) => obj.split("\n"));

const WIDTH = 5;
const MAX_HEIGHT = 5;

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const keys: number[][] = [];
  const locks: number[][] = [];

  input.forEach((obj) => {
    const [first, ...rest] = obj;

    if (first === ".".repeat(WIDTH)) {
      const lock = Array(WIDTH).fill(0);

      rest.forEach((line) => {
        line.split("").forEach((char, idx) => {
          if (char === "#") {
            lock[idx]++;
          }
        });
      });

      locks.push(lock);
    } else {
      const key = Array(WIDTH).fill(MAX_HEIGHT);

      rest.forEach((line) => {
        line.split("").forEach((char, idx) => {
          if (char === ".") {
            key[idx]--;
          }
        });
      });

      keys.push(key);
    }
  });

  let sum = 0;

  locks.forEach((lock) => {
    keys.forEach((key) => {
      if (lock.every((elm, idx) => elm + key[idx] <= MAX_HEIGHT)) {
        sum++;
      }
    });
  });

  return sum;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
};

run({
  part1: {
    tests: [
      {
        input: `#####
.####
.####
.####
.#.#.
.#...
.....

#####
##.##
.#.##
...##
...#.
...#.
.....

.....
#....
#....
#...#
#.#.#
#.###
#####

.....
.....
#.#..
###..
###.#
###.#
#####

.....
.....
.....
#....
#.#..
#.#.#
#####`,
        expected: 3,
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
  // onlyTests: true,
});
