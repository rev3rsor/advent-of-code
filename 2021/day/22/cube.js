const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const cubes = [];

contents.split("\n").forEach((command) => {
  const match = command.match(
    /(on|off) x=(-?\d+)\.\.(-?\d+),y=(-?\d+)\.\.(-?\d+),z=(-?\d+)\.\.(-?\d+)/
  );
  const onOff = match[1];
  const xStart = Number(match[2]);
  const xEnd = Number(match[3]);
  const yStart = Number(match[4]);
  const yEnd = Number(match[5]);
  const zStart = Number(match[6]);
  const zEnd = Number(match[7]);

  if (
    [xStart, xEnd, yStart, yEnd, zStart, zEnd].some(
      (val) => val > 50 || val < -50
    )
  ) {
    return;
  }

  for (let i = xStart; i <= xEnd; i++) {
    for (let j = yStart; j <= yEnd; j++) {
      for (let k = zStart; k <= zEnd; k++) {
        const cubeStr = [i, j, k].join(",");
        if (onOff === "on" && !cubes.includes(cubeStr)) {
          cubes.push(cubeStr);
        } else if (onOff === "off") {
          const matchingIndex = cubes.indexOf(cubeStr);
          if (matchingIndex > -1) {
            cubes.splice(matchingIndex, 1);
          }
        }
      }
    }
  }
});

const getIntersection = (start1, end1, start2, end2) => {};

console.log(cubes.length);
