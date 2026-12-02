const fs = require("fs");

const jetSequence = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const CHAMBER_WIDTH = 7;

// points in format row, column
const shapes = [
  [
    [0, 2],
    [0, 3],
    [0, 4],
    [0, 5],
  ],
  [
    [0, 3],
    [1, 2],
    [1, 3],
    [1, 4],
    [2, 3],
  ],
  [
    [0, 2],
    [0, 3],
    [0, 4],
    [1, 4],
    [2, 4],
  ],
  [
    [0, 2],
    [1, 2],
    [2, 2],
    [3, 2],
  ],
  [
    [0, 2],
    [0, 3],
    [1, 2],
    [1, 3],
  ],
];

let rocks = [];

let numberOfTrimmedRows = 0;

const addRock = (row, col) => {
  if (!rocks[row]) {
    rocks[row] = new Array(CHAMBER_WIDTH).fill(".");
  }

  rocks[row][col] = "#";
};

let shapeIndex = 0;
let numBlocks = 0;
let jetIndex = 0;

while (numBlocks < 1000000000000) {
  if (jetIndex % jetSequence.length === 0) {
    console.log(numBlocks);
  }

  let topRow = [...rocks].reverse().findIndex((row) => row.includes("#"));
  topRow = topRow === -1 ? 0 : rocks.length - topRow;

  let newShape = shapes[shapeIndex].map(([blockRow, blockCol]) => [
    blockRow + topRow + 3,
    blockCol,
  ]);

  while (true) {
    // move horizontal
    const direction = jetSequence[jetIndex] === "<" ? -1 : 1;
    const movedHorizontal = newShape.map(([blockRow, blockCol]) => [
      blockRow,
      blockCol + direction,
    ]);

    if (
      movedHorizontal.every(
        ([blockRow, blockCol]) =>
          blockCol >= 0 &&
          blockCol < CHAMBER_WIDTH &&
          rocks[blockRow]?.[blockCol] !== "#"
      )
    ) {
      newShape = movedHorizontal;
    }

    jetIndex = (jetIndex + 1) % jetSequence.length;

    // fall
    const movedDown = newShape.map(([blockRow, blockCol]) => [
      blockRow - 1,
      blockCol,
    ]);

    if (
      movedDown.some(
        ([blockRow, blockCol]) =>
          blockRow < 0 || rocks[blockRow]?.[blockCol] === "#"
      )
    ) {
      newShape.forEach(([blockRow, blockCol]) => {
        addRock(blockRow, blockCol);
      });

      // // trim filled rows
      // const filledRowIndex = [
      //   ...new Set(newShape.map(([blockRow]) => blockRow)),
      // ].findIndex((row) => rocks[row].join("") === "#".repeat(CHAMBER_WIDTH));

      // if (filledRowIndex > -1) {
      //   rocks = rocks.slice(filledRowIndex);
      //   numberOfTrimmedRows += filledRowIndex + 1;
      // }

      numBlocks++;
      shapeIndex = (shapeIndex + 1) % shapes.length;
      break;
    } else {
      newShape = movedDown;
    }
  }
}

console.log(
  rocks.length - [...rocks].reverse().findIndex((row) => row.includes("#"))
);
