const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

const BOARD_WIDTH = 5;

// part 1

const [sequenceRaw, ...boardsRaw] = contents.split("\n\n");

const sequence = sequenceRaw.split(",").map((val) => parseInt(val, 10));

const array5 = new Array(BOARD_WIDTH).fill(0).map((elm, idx) => idx);

const hasBingo = (board) => {
  // row
  if (board.some((row) => row.every((entry) => entry.called))) {
    return true;
  }

  // column
  if (
    array5.some((colIdx) =>
      board.map((row) => row[colIdx]).every((entry) => entry.called)
    )
  ) {
    return true;
  }

  // // diagonal
  // if (array5.map((idx) => board[idx][idx]).every((entry) => entry.called)) {
  //   return true;
  // }

  // // other diagonal
  // if (
  //   array5
  //     .map((idx) => board[idx][BOARD_WIDTH - idx - 1])
  //     .every((entry) => entry.called)
  // ) {
  //   return true;
  // }

  return false;
};

const getUnmarkedSum = (board) =>
  board.reduce(
    (sum, row) =>
      (sum += row.reduce(
        (rowSum, entry) => rowSum + (entry.called ? 0 : entry.value),
        0
      )),
    0
  );

const processBoards = (boardsStr) => {
  const boards = boardsStr.map((str) =>
    str.split("\n").map((line) =>
      line
        .trim()
        .split(/\s+/)
        .map((val) => ({
          value: parseInt(val, 10),
          called: false,
        }))
    )
  );

  for (let i = 0; i < sequence.length; i++) {
    boards.forEach((board) => {
      board.forEach((row) => {
        const matchingEntry = row.find(({ value }) => value === sequence[i]);
        if (matchingEntry) {
          matchingEntry.called = true;
        }
      });
    });

    const winningBoard = boards.find(hasBingo);
    if (winningBoard) {
      const unmarkedSum = getUnmarkedSum(winningBoard);

      return unmarkedSum * sequence[i];
    }
  }
};

console.log(processBoards(boardsRaw));

// part 2

const processBoards2 = (boardsStr) => {
  const boards = boardsStr.map((str) =>
    str.split("\n").map((line) =>
      line
        .trim()
        .split(/\s+/)
        .map((val) => ({
          value: parseInt(val, 10),
          called: false,
        }))
    )
  );

  for (let i = 0; i < sequence.length; i++) {
    for (let j = 0; j < boards.length; j++) {
      boards[j].forEach((row) => {
        const matchingEntry = row.find(({ value }) => value === sequence[i]);
        if (matchingEntry) {
          matchingEntry.called = true;
        }
      });

      if (!boards[j].hasBingo && hasBingo(boards[j])) {
        boards[j].hasBingo = true;
      }

      if (boards.every((board) => board.hasBingo)) {
        return getUnmarkedSum(boards[j]) * sequence[i];
      }
    }
  }
};

console.log(processBoards2(boardsRaw));
