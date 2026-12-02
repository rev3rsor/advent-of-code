const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

const [steps, mapRaw] = contents.split("\n\n");
const map = Object.fromEntries(
  mapRaw.split("\n").map((str) => {
    const [source, left, right] = str
      .replace(" = (", " ")
      .replace(", ", " ")
      .replace(")", "")
      .split(" ");
    return [source, [left, right]];
  })
);

// part 1

let position = "AAA";
let numSteps = 0;
let idx = 0;

while (true) {
  numSteps += 1;
  position = map[position][steps[idx] === "L" ? 0 : 1];
  if (position === "ZZZ") {
    break;
  }

  idx += 1;
  idx = idx % steps.length;
}

console.log(numSteps);

// part 2

const startPositions = Object.keys(map).filter((position) =>
  position.endsWith("A")
);

const zPositions = [];

startPositions.forEach((position, idx) => {
  let newPosition = position;
  let numSteps = 0;
  while (true) {
    newPosition =
      map[newPosition][steps[numSteps % steps.length] === "L" ? 0 : 1];

    numSteps += 1;

    if (newPosition.endsWith("Z")) {
      if (!zPositions[idx]) {
        zPositions[idx] = [];
      }

      zPositions[idx].push(numSteps);

      if (
        zPositions[idx].length > 2 &&
        zPositions[idx][zPositions[idx].length - 1] -
          zPositions[idx][zPositions[idx].length - 2] ===
          zPositions[idx][zPositions[idx].length - 2] -
            zPositions[idx][zPositions[idx].length - 3]
      ) {
        break;
      }
    }
  }
});

console.log(zPositions);

let test = zPositions[0][0];

while (
  !zPositions.every(
    (positionList) =>
      (test - positionList[0]) % (positionList[1] - positionList[0]) === 0
  )
) {
  test += zPositions[0][1] - zPositions[0][0];
}

console.log(test);

// naive

/*
let positions = Object.keys(map).filter((position) => position.endsWith("A"));
let numSteps2 = 0;
let idx2 = 0;

while (true) {
  numSteps += 1;
  positions = positions.map(
    (position) => map[position][steps[idx2] === "L" ? 0 : 1]
  );
  if (positions.every((position) => position.endsWith("Z"))) {
    break;
  }

  idx2 += 1;
  idx2 = idx2 % steps.length;
}

console.log(numSteps2);
*/
