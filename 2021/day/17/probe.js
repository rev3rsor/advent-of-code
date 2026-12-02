const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const [xBound, yBound] = contents
  .replace("target area: ", "")
  .split(", ")
  .map((str) =>
    str
      .replace(/\w=/, "")
      .split("..")
      .map((val) => parseInt(val, 10))
      .sort((a, b) => a - b)
  );

let maxHeight = 0;

for (let i = 1; i <= xBound[1]; i++) {
  for (let j = 1; j <= Math.abs(yBound[0]); j++) {
    let maxHeightAtVelocity = 0;

    let posX = 0,
      posY = 0,
      velX = i,
      velY = j,
      hitTarget = false;

    while (!(posX > xBound[1] || posY < yBound[0])) {
      posX += velX;
      posY += velY;

      if (posY > maxHeightAtVelocity) {
        maxHeightAtVelocity = posY;
      }

      if (velX > 0) {
        velX--;
      }

      velY--;

      if (
        posX >= xBound[0] &&
        posX <= xBound[1] &&
        posY >= yBound[0] &&
        posY <= yBound[1]
      ) {
        hitTarget = true;
        break;
      }
    }

    if (hitTarget && maxHeightAtVelocity > maxHeight) {
      maxHeight = maxHeightAtVelocity;
    }
  }
}

console.log(maxHeight);

// part 2

let possibleVelocities = 0;

for (let i = 1; i <= xBound[1]; i++) {
  for (let j = yBound[0]; j <= Math.abs(yBound[0]); j++) {
    let maxHeightAtVelocity = 0;

    let posX = 0,
      posY = 0,
      velX = i,
      velY = j,
      hitTarget = false;

    while (!(posX > xBound[1] || posY < yBound[0])) {
      posX += velX;
      posY += velY;

      if (posY > maxHeightAtVelocity) {
        maxHeightAtVelocity = posY;
      }

      if (velX > 0) {
        velX--;
      }

      velY--;

      if (
        posX >= xBound[0] &&
        posX <= xBound[1] &&
        posY >= yBound[0] &&
        posY <= yBound[1]
      ) {
        hitTarget = true;
        possibleVelocities++;
        break;
      }
    }

    if (hitTarget && maxHeightAtVelocity > maxHeight) {
      maxHeight = maxHeightAtVelocity;
    }
  }
}

console.log(possibleVelocities);
