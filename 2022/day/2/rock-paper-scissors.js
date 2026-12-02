const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const shapeScore = {
  X: 1,
  Y: 2,
  Z: 3,
};

const opponentShapes = ["A", "B", "C"];
const ownShapes = ["X", "Y", "Z"];

const getMatchResult = (opponent, shape) => {
  // 0 for draw
  // 1 for win
  // 2 for loss
  switch (
    (ownShapes.indexOf(shape) - opponentShapes.indexOf(opponent) + 3) %
    3
  ) {
    case 0:
      return 3;
    case 1:
      return 6;
    case 2:
      return 0;
  }
};

const getScore = (opponent, shape) =>
  getMatchResult(opponent, shape) + shapeScore[shape];

console.log(
  contents
    .split("\n")
    .map((str) => getScore(...str.split(" ")))
    .reduce((acc, val) => acc + val, 0)
);

// part 2

const resultScore = {
  X: 0,
  Y: 3,
  Z: 6,
};

const requiredOffset = { X: 2, Y: 0, Z: 1 };

const getRequiredShapeScore = (opponent, result) => {
  const requiredIndex =
    (opponentShapes.indexOf(opponent) + requiredOffset[result]) % 3;

  return shapeScore[ownShapes[requiredIndex]];
};

const getScore2 = (opponent, result) =>
  getRequiredShapeScore(opponent, result) + resultScore[result];

console.log(
  contents
    .split("\n")
    .map((str) => getScore2(...str.split(" ")))
    .reduce((acc, val) => acc + val, 0)
);
