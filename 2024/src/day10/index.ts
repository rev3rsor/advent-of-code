import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput.split("\n").map((row) => row.split("").map(Number));

const getAdjacentTiles = (
  grid: number[][],
  row: number,
  col: number
): [number, number][] => {
  return (
    [
      [row - 1, col],
      [row, col - 1],
      [row + 1, col],
      [row, col + 1],
    ] as [number, number][]
  ).filter(
    ([_row, _col]) =>
      _row >= 0 && _col >= 0 && _row < grid.length && _col < grid[0].length
  );
};

const part1 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  let sum = 0;

  for (let checkRow = 0; checkRow < grid.length; checkRow++) {
    for (let checkCol = 0; checkCol < grid[checkRow].length; checkCol++) {
      const possibilities: [number, number][][] = [[[checkRow, checkCol]]];

      if (grid[checkRow][checkCol] === 0) {
        for (let height = 1; height <= 9; height++) {
          possibilities[height] = [];
          possibilities[height - 1].forEach(([pRow, pCol]) =>
            possibilities[height].push(
              ...getAdjacentTiles(grid, pRow, pCol).filter(
                ([tileRow, tileCol]) =>
                  grid[tileRow][tileCol] === height &&
                  !possibilities[height].some(
                    ([nextRow, nextCol]) =>
                      nextRow === tileRow && nextCol === tileCol
                  )
              )
            )
          );
        }
      }

      sum += possibilities[9]?.length || 0;
    }
  }

  return sum;
};

const part2 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  let sum = 0;

  for (let checkRow = 0; checkRow < grid.length; checkRow++) {
    for (let checkCol = 0; checkCol < grid[checkRow].length; checkCol++) {
      if (grid[checkRow][checkCol] === 0) {
        let positions: [number, number][] = [[checkRow, checkCol]];
        for (let height = 1; height <= 9; height++) {
          positions = positions.flatMap(([positionRow, positionCol]) =>
            getAdjacentTiles(grid, positionRow, positionCol).filter(
              ([tileRow, tileCol]) => grid[tileRow][tileCol] === height
            )
          );
        }

        sum += positions.length;
      }
    }
  }

  return sum;
};

run({
  part1: {
    tests: [
      {
        input: `...0...
...1...
...2...
6543456
7.....7
8.....8
9.....9`,
        expected: 2,
      },
      {
        input: `..90..9
...1.98
...2..7
6543456
765.987
876....
987....`,
        expected: 4,
      },
      {
        input: `10..9..
2...8..
3...7..
4567654
...8..3
...9..2
.....01`,
        expected: 3,
      },
      {
        input: `89010123
78121874
87430965
96549874
45678903
32019012
01329801
10456732`,
        expected: 36,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `.....0.
..4321.
..5..2.
..6543.
..7..4.
..8765.
..9....`,
        expected: 3,
      },
      {
        input: `..90..9
...1.98
...2..7
6543456
765.987
876....
987....`,
        expected: 13,
      },
      {
        input: `012345
123456
234567
345678
4.6789
56789.`,
        expected: 227,
      },
      {
        input: `89010123
78121874
87430965
96549874
45678903
32019012
01329801
10456732`,
        expected: 81,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
