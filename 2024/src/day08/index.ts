import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split("\n");

const getAntinodes = (r1: number, r2: number, c1: number, c2: number) => {
  return [
    [r1 - (r2 - r1), c1 - (c2 - c1)],
    [r2 + (r2 - r1), c2 + (c2 - c1)],
  ];
};

const part1 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  const antennas: { [key: string]: [number, number][] } = {};

  grid.forEach((row, rowIdx) =>
    row.split("").forEach((char, colIdx) => {
      if (char !== ".") {
        if (!(char in antennas)) {
          antennas[char] = [];
        }

        antennas[char].push([rowIdx, colIdx]);
      }
    })
  );

  const antinodes: string[] = [];

  const isInsideGrid = (row: number, col: number) =>
    row >= 0 && col >= 0 && row < grid.length && col < grid[0].length;

  Object.entries(antennas).forEach(([, antennasOfFreq]) => {
    for (let i = 0; i < antennasOfFreq.length; i++) {
      for (let j = i + 1; j < antennasOfFreq.length; j++) {
        const [r1, c1] = antennasOfFreq[i];
        const [r2, c2] = antennasOfFreq[j];

        const [[antinode1Row, antinode1Col], [antinode2Row, antinode2Col]] =
          getAntinodes(r1, r2, c1, c2);

        if (
          isInsideGrid(antinode1Row, antinode1Col) &&
          !antinodes.includes(`${antinode1Row},${antinode1Col}`)
        ) {
          antinodes.push(`${antinode1Row},${antinode1Col}`);
        }

        if (
          isInsideGrid(antinode2Row, antinode2Col) &&
          !antinodes.includes(`${antinode2Row},${antinode2Col}`)
        ) {
          antinodes.push(`${antinode2Row},${antinode2Col}`);
        }
      }
    }
  });

  return antinodes.length;
};

const getNextAntinode = (
  r1: number,
  r2: number,
  c1: number,
  c2: number,
  idx: number
) => {
  return [r2 + (r2 - r1) * idx, c2 + (c2 - c1) * idx];
};

const part2 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  const antennas: { [key: string]: [number, number][] } = {};

  grid.forEach((row, rowIdx) =>
    row.split("").forEach((char, colIdx) => {
      if (char !== ".") {
        if (!(char in antennas)) {
          antennas[char] = [];
        }

        antennas[char].push([rowIdx, colIdx]);
      }
    })
  );

  const antinodes: string[] = [];

  const isInsideGrid = (row: number, col: number) =>
    row >= 0 && col >= 0 && row < grid.length && col < grid[0].length;

  Object.entries(antennas).forEach(([, antennasOfFreq]) => {
    for (let i = 0; i < antennasOfFreq.length; i++) {
      for (let j = i + 1; j < antennasOfFreq.length; j++) {
        const [r1, c1] = antennasOfFreq[i];
        const [r2, c2] = antennasOfFreq[j];

        // start at index 0 to include antenna location
        let idx = 0;
        let [antinodeRow, antinodeCol] = getNextAntinode(r1, r2, c1, c2, idx);

        while (isInsideGrid(antinodeRow, antinodeCol)) {
          if (!antinodes.includes(`${antinodeRow},${antinodeCol}`)) {
            antinodes.push(`${antinodeRow},${antinodeCol}`);
          }

          idx++;

          [antinodeRow, antinodeCol] = getNextAntinode(r1, r2, c1, c2, idx);
        }

        // reset and get antinodes in the other direction
        idx = 0;
        [antinodeRow, antinodeCol] = getNextAntinode(r2, r1, c2, c1, idx);

        while (isInsideGrid(antinodeRow, antinodeCol)) {
          if (!antinodes.includes(`${antinodeRow},${antinodeCol}`)) {
            antinodes.push(`${antinodeRow},${antinodeCol}`);
          }

          idx++;

          [antinodeRow, antinodeCol] = getNextAntinode(r2, r1, c2, c1, idx);
        }
      }
    }
  });

  return antinodes.length;
};

run({
  part1: {
    tests: [
      {
        input: `............
........0...
.....0......
.......0....
....0.......
......A.....
............
............
........A...
.........A..
............
............`,
        expected: 14,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `............
........0...
.....0......
.......0....
....0.......
......A.....
............
............
........A...
.........A..
............
............`,
        expected: 34,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
