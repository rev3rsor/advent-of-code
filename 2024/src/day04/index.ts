import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split("\n");

const countOccurrences = (line: string, search: string) => {
  let count = 0;
  let idx = line.indexOf(search);

  while (idx !== -1) {
    count++;
    idx = line.indexOf(search, idx + 1);
  }

  return count;
};

const part1 = (rawInput: string) => {
  const rows = parseInput(rawInput);

  // columns
  const columns = Array(rows[0].length)
    .fill("")
    .map((unused, colIdx) =>
      Array(rows.length)
        .fill("")
        .map((unused2, rowIdx) => rows[rowIdx][colIdx])
        .join(""),
    );

  // down-right diagonals starting from the left column
  const diagsDownRightCol = rows.map((row, rowIdx) =>
    Array(rows.length - rowIdx)
      .fill("")
      .map((unused, diagIdx) => rows[diagIdx + rowIdx][diagIdx])
      .join(""),
  );

  // down-right diagonals starting from the top row
  const diagsDownRightRow = rows[0].split("").map((colChar, colIdx) => {
    // exclude the corner, already counted
    if (colIdx === 0) {
      return "";
    }

    return Array(rows[0].length - colIdx)
      .fill("")
      .map((unused, diagIdx) => rows[diagIdx][diagIdx + colIdx])
      .join("");
  });

  // up-right diagonals starting from the left column
  const diagsUpRightCol = rows.map((row, rowIdx) =>
    Array(rowIdx + 1)
      .fill("")
      .map((unused, diagIdx) => rows[rowIdx - diagIdx][diagIdx])
      .join(""),
  );

  // up-right diagonals starting from the bottom row
  const diagsUpRightRow = rows[rows.length - 1]
    .split("")
    .map((colChar, colIdx) => {
      // exclude the corner, already counted
      if (colIdx === 0) {
        return "";
      }

      return Array(rows.length - colIdx)
        .fill("")
        .map(
          (unused, diagIdx) =>
            rows[rows.length - 1 - diagIdx][colIdx + diagIdx],
        )
        .join("");
    });

  const sum = [
    ...rows,
    ...columns,
    ...diagsDownRightCol,
    ...diagsDownRightRow,
    ...diagsUpRightCol,
    ...diagsUpRightRow,
  ].reduce(
    (acc, val) =>
      acc + countOccurrences(val, "XMAS") + countOccurrences(val, "SAMX"),
    0,
  );

  return sum;
};

const part2 = (rawInput: string) => {
  const rows = parseInput(rawInput);

  let count = 0;

  rows.forEach((row, rowIdx) => {
    if (rowIdx === 0 || rowIdx === rows.length - 1) {
      return;
    }

    row.split("").forEach((colChar, colIdx) => {
      if (colChar === "A" && colIdx > 0 && colIdx < rows[0].length - 1) {
        if (
          // down-right
          ["MS", "SM"].includes(
            `${rows[rowIdx - 1][colIdx - 1]}${rows[rowIdx + 1][colIdx + 1]}`,
          ) &&
          // up-right
          ["MS", "SM"].includes(
            `${rows[rowIdx - 1][colIdx + 1]}${rows[rowIdx + 1][colIdx - 1]}`,
          )
        ) {
          count++;
        }
      }
    });
  });

  return count;
};

run({
  part1: {
    tests: [
      {
        input: `MMMSXXMASM
MSAMXMSMSA
AMXSXMAAMM
MSAMASMSMX
XMASAMXAMM
XXAMMXXAMA
SMSMSASXSS
SAXAMASAAA
MAMMMXMMMM
MXMXAXMASX`,
        expected: 18,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `MMMSXXMASM
MSAMXMSMSA
AMXSXMAAMM
MSAMASMSMX
XMASAMXAMM
XXAMMXXAMA
SMSMSASXSS
SAXAMASAAA
MAMMMXMMMM
MXMXAXMASX`,
        expected: 9,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
