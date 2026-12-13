import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const regions = input.split("\n\n");

  const regionSums = regions.map((region) => {
    const rows = region.split("\n");

    const dividers: number[] = [];

    rows[0].split("").forEach((char, idx) => {
      if (rows.every((row) => row[idx] === "#")) {
        dividers.push(idx);
      }
    });

    const areas = dividers.slice(0, -1).map((divIdx, idx) => {
      return rows.map((row) => row.slice(divIdx, dividers[idx + 1] + 1));
    });

    const counts = areas.map((area) => {
      const startY = area.findIndex((row) => row.includes("@"));
      const startX = area[startY].indexOf("@");

      const seenTiles = [`${startX},${startY}`];

      let count = 1;
      let toCheck: [number, number][] = [[startX, startY]];

      while (true) {
        const newToCheck: [number, number][] = [];
        let found = false;

        toCheck.forEach(([checkX, checkY]) => {
          [
            [checkX - 1, checkY],
            [checkX + 1, checkY],
            [checkX, checkY - 1],
            [checkX, checkY + 1],
          ].forEach(([newX, newY]) => {
            if (!seenTiles.includes(`${newX},${newY}`)) {
              if (area[newY][newX] === "S") {
                found = true;
                return;
              }

              if (area[newY][newX] === ".") {
                newToCheck.push([newX, newY]);
                seenTiles.push(`${newX},${newY}`);
              }
            }
          });
        });

        if (found) {
          break;
        }

        count += 1;
        toCheck = newToCheck;
      }

      return count;
    });

    return counts.reduce((acc, val) => acc + val, 0);
  });

  return regionSums.reduce((acc, val) => acc * val, 1);
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
};

run({
  part1: {
    tests: [
      {
        input: `###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`,
        expected: 48384,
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
