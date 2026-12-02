const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const height = contents.split("\n").length;
const width = contents.split("\n")[0].length;

let blizzards = contents
  .split("\n")
  .flatMap((line, row) =>
    line.split("").map((char, col) => `${row},${col},${char}`)
  )
  .filter((str) => ["<", ">", "v", "^"].includes(str[str.length - 1]));

let startPoints = ["0,1"];
let goal = `${height - 1},${width - 2}`;

let stepsTaken = 0;

const getPossiblePoints = (steps) => {
  blizzards = blizzards.map((blizzard) => {
    const [blizzardRowStr, blizzardColStr, direction] = blizzard.split(",");
    const [blizzardRow, blizzardCol] = [blizzardRowStr, blizzardColStr].map(
      Number
    );

    const newPosition = (() => {
      switch (direction) {
        case "<":
          return [blizzardRow, blizzardCol <= 1 ? width - 2 : blizzardCol - 1];
        case ">":
          return [blizzardRow, blizzardCol >= width - 2 ? 1 : blizzardCol + 1];
        case "^":
          return [blizzardRow <= 1 ? height - 2 : blizzardRow - 1, blizzardCol];
        case "v":
          return [blizzardRow >= height - 2 ? 1 : blizzardRow + 1, blizzardCol];
      }
    })();

    return [...newPosition, direction].join(",");
  });

  const newStartPoints = [
    ...new Set(
      startPoints.flatMap((startPoint) => {
        const [startRow, startCol] = startPoint.split(",").map(Number);

        return [
          [startRow, startCol],
          [startRow - 1, startCol],
          [startRow + 1, startCol],
          [startRow, startCol - 1],
          [startRow, startCol + 1],
        ].map(([row, col]) => [row, col].join(","));
      })
    ),
  ].filter((startPoint) => {
    const [startRow, startCol] = startPoint.split(",").map(Number);

    return (
      ((startRow === 0 && startCol === 1) ||
        (startRow === height - 1 && startCol === width - 2) ||
        (startRow > 0 &&
          startRow < height - 1 &&
          startCol > 0 &&
          startCol < width - 1)) &&
      !blizzards.some((blizzard) => blizzard.startsWith(`${startPoint},`))
    );
  });

  if (newStartPoints.includes(goal)) {
    stepsTaken += steps + 1;
    return;
  } else {
    startPoints = newStartPoints;
    getPossiblePoints(steps + 1);
  }
};

getPossiblePoints(0);

console.log(stepsTaken);

startPoints = [`${height - 1},${width - 2}`];
goal = "0,1";

getPossiblePoints(0);

startPoints = ["0,1"];
goal = `${height - 1},${width - 2}`;

getPossiblePoints(0);

console.log(stepsTaken);
