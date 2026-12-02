import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split("\n");

const part1 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  const seen: number[][] = [];

  const checkCoord = (
    row: number,
    col: number
  ): { area: number; perimeter: number } => {
    if (
      row < 0 ||
      col < 0 ||
      row >= grid.length ||
      col >= grid[0].length ||
      seen[row]?.[col]
    ) {
      return { area: 0, perimeter: 0 };
    }

    if (!seen[row]) {
      seen[row] = [];
    }

    seen[row][col] = 1;

    let currentPerimeter = 0;

    if (grid[row]?.[col - 1] !== grid[row][col]) {
      currentPerimeter++;
    }

    if (grid[row]?.[col + 1] !== grid[row][col]) {
      currentPerimeter++;
    }

    if (grid[row - 1]?.[col] !== grid[row][col]) {
      currentPerimeter++;
    }

    if (grid[row + 1]?.[col] !== grid[row][col]) {
      currentPerimeter++;
    }

    const surroundingCoords = [
      [row - 1, col],
      [row + 1, col],
      [row, col - 1],
      [row, col + 1],
    ].filter(([_row, _col]) => grid[_row]?.[_col] === grid[row][col]);

    const surroundingCoordsResults = surroundingCoords.map(([_row, _col]) =>
      checkCoord(_row, _col)
    );

    return {
      area: surroundingCoordsResults.reduce((acc, { area }) => acc + area, 1),
      perimeter: surroundingCoordsResults.reduce(
        (acc, { perimeter }) => acc + perimeter,
        currentPerimeter
      ),
    };
  };

  let sum = 0;

  for (let rowIdx = 0; rowIdx < grid.length; rowIdx++) {
    for (let colIdx = 0; colIdx < grid[rowIdx].length; colIdx++) {
      if (seen[rowIdx]?.[colIdx]) {
        continue;
      }

      const { area, perimeter } = checkCoord(rowIdx, colIdx);
      sum += area * perimeter;
    }
  }

  // grid.forEach((row, rowIdx) => {
  //   row.split("").forEach((char, colIdx) => {
  //     if (!(char in regions)) {
  //       regions[char] = { area: 0, perimeter: 0 };
  //     }

  //     regions[char].area++;

  //     if (row[colIdx - 1] !== char) {
  //       regions[char].perimeter++;
  //     }

  //     if (row[colIdx + 1] !== char) {
  //       regions[char].perimeter++;
  //     }

  //     if (grid[rowIdx - 1]?.[colIdx] !== char) {
  //       regions[char].perimeter++;
  //     }

  //     if (grid[rowIdx + 1]?.[colIdx] !== char) {
  //       regions[char].perimeter++;
  //     }
  //   });
  // });

  return sum;
};

const part2 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  const seen: number[][] = [];

  const checkCoord = (
    row: number,
    col: number
  ): { area: number; vertices: number } => {
    if (
      row < 0 ||
      col < 0 ||
      row >= grid.length ||
      col >= grid[0].length ||
      seen[row]?.[col]
    ) {
      return { area: 0, vertices: 0 };
    }

    if (!seen[row]) {
      seen[row] = [];
    }

    seen[row][col] = 1;

    let currentVertices = 0;

    const verticalSpaces = [
      [row - 1, col],
      [row + 1, col],
    ].filter(([_row, _col]) => grid[row][col] !== grid[_row]?.[_col]);

    const horizontalSpaces = [
      [row, col - 1],
      [row, col + 1],
    ].filter(([_row, _col]) => grid[row][col] !== grid[_row]?.[_col]);

    const spaces = [...verticalSpaces, ...horizontalSpaces];

    if (spaces.length === 4) {
      currentVertices += 4;
    } else if (spaces.length === 3) {
      currentVertices += 2;
    } else if (
      spaces.length === 2 &&
      verticalSpaces.length &&
      horizontalSpaces.length
    ) {
      currentVertices += 1;
    }

    currentVertices += [
      [-1, -1],
      [-1, 1],
      [1, -1],
      [1, 1],
    ].filter(
      ([offsetRow, offsetCol]) =>
        grid[row + offsetRow]?.[col] === grid[row][col] &&
        grid[row][col + offsetCol] === grid[row][col] &&
        grid[row + offsetRow]?.[col + offsetCol] !== grid[row][col]
    ).length;

    const surroundingCoords = [
      [row - 1, col],
      [row + 1, col],
      [row, col - 1],
      [row, col + 1],
    ].filter(([_row, _col]) => grid[_row]?.[_col] === grid[row][col]);

    const surroundingCoordsResults = surroundingCoords.map(([_row, _col]) =>
      checkCoord(_row, _col)
    );

    return {
      area: surroundingCoordsResults.reduce((acc, { area }) => acc + area, 1),
      vertices: surroundingCoordsResults.reduce(
        (acc, { vertices }) => acc + vertices,
        currentVertices
      ),
    };
  };

  let sum = 0;

  for (let rowIdx = 0; rowIdx < grid.length; rowIdx++) {
    for (let colIdx = 0; colIdx < grid[rowIdx].length; colIdx++) {
      if (seen[rowIdx]?.[colIdx]) {
        continue;
      }

      const { area, vertices } = checkCoord(rowIdx, colIdx);
      sum += area * vertices;
    }
  }

  // grid.forEach((row, rowIdx) => {
  //   row.split("").forEach((char, colIdx) => {
  //     if (!(char in regions)) {
  //       regions[char] = { area: 0, perimeter: 0 };
  //     }

  //     regions[char].area++;

  //     if (row[colIdx - 1] !== char) {
  //       regions[char].perimeter++;
  //     }

  //     if (row[colIdx + 1] !== char) {
  //       regions[char].perimeter++;
  //     }

  //     if (grid[rowIdx - 1]?.[colIdx] !== char) {
  //       regions[char].perimeter++;
  //     }

  //     if (grid[rowIdx + 1]?.[colIdx] !== char) {
  //       regions[char].perimeter++;
  //     }
  //   });
  // });

  return sum;
};

run({
  part1: {
    tests: [
      {
        input: `AAAA
BBCD
BBCC
EEEC`,
        expected: 140,
      },
      {
        input: `OOOOO
OXOXO
OOOOO
OXOXO
OOOOO`,
        expected: 772,
      },
      {
        input: `RRRRIICCFF
RRRRIICCCF
VVRRRCCFFF
VVRCCCJFFF
VVVVCJJCFE
VVIVCCJJEE
VVIIICJJEE
MIIIIIJJEE
MIIISIJEEE
MMMISSJEEE`,
        expected: 1930,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `AAAA
BBCD
BBCC
EEEC`,
        expected: 80,
      },
      {
        input: `EEEEE
EXXXX
EEEEE
EXXXX
EEEEE`,
        expected: 236,
      },
      {
        input: `AAAAAA
AAABBA
AAABBA
ABBAAA
ABBAAA
AAAAAA`,
        expected: 368,
      },
      {
        input: `RRRRIICCFF
RRRRIICCCF
VVRRRCCFFF
VVRCCCJFFF
VVVVCJJCFE
VVIVCCJJEE
VVIIICJJEE
MIIIIIJJEE
MIIISIJEEE
MMMISSJEEE`,
        expected: 1206,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
