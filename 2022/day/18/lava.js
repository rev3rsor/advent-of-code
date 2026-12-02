const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const points = contents.split("\n");
const parsedPoints = points.map((str) => str.split(",").map(Number));

console.log(
  points.reduce((sum, point) => {
    const [x, y, z] = point.split(",").map(Number);
    const exposedFaces = [
      [x - 1, y, z],
      [x + 1, y, z],
      [x, y - 1, z],
      [x, y + 1, z],
      [x, y, z - 1],
      [x, y, z + 1],
    ]
      .map((pt) => pt.join(","))
      .filter((pt) => !points.includes(pt));

    return sum + exposedFaces.length;
  }, 0)
);

// part 2

let checkedFaces = [];

const isExposed = ([x, y, z]) => {
  checkedFaces.push([x, y, z].join(","));

  if (
    [
      !parsedPoints.some(([_x, _y, _z]) => x > _x && y === _y && z === _z),
      !parsedPoints.some(([_x, _y, _z]) => x < _x && y === _y && z === _z),
      !parsedPoints.some(([_x, _y, _z]) => x === _x && y < _y && z === _z),
      !parsedPoints.some(([_x, _y, _z]) => x === _x && y > _y && z === _z),
      !parsedPoints.some(([_x, _y, _z]) => x === _x && y === _y && z < _z),
      !parsedPoints.some(([_x, _y, _z]) => x === _x && y === _y && z > _z),
    ].some((val) => val)
  ) {
    return true;
  }

  const pointsToCheck = [
    [x - 1, y, z],
    [x + 1, y, z],
    [x, y - 1, z],
    [x, y + 1, z],
    [x, y, z - 1],
    [x, y, z + 1],
  ].filter(
    (point) =>
      !points.includes(point.join(",")) &&
      !checkedFaces.includes(point.join(","))
  );

  if (pointsToCheck.length === 0) {
    return false;
  }

  return pointsToCheck.every(isExposed);
};

console.log(
  points.reduce((sum, point) => {
    const [x, y, z] = point.split(",").map(Number);
    const exposedExternalFaces = [
      [x - 1, y, z],
      [x + 1, y, z],
      [x, y - 1, z],
      [x, y + 1, z],
      [x, y, z - 1],
      [x, y, z + 1],
    ]
      .filter((pt) => !points.includes(pt.join(",")))
      .filter((pt) => {
        checkedFaces = [];
        return isExposed(pt);
      });

    return sum + exposedExternalFaces.length;
  }, 0)
);
