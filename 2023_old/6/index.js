const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

const [timeLine, distanceLine] = contents.split("\n");

const times = timeLine
  .replace(/Time:\s+/, "")
  .split(/\s+/)
  .map(Number);
const distances = distanceLine
  .replace(/Distance:\s+/, "")
  .split(/\s+/)
  .map(Number);

const ways = times.map((time, idx) => {
  const requiredDistance = distances[idx];
  let minTime = 0;
  for (let i = 0; i <= time / 2; i++) {
    if (i * (time - i) >= requiredDistance) {
      minTime = i;
      break;
    }
  }

  return time + 1 - 2 * minTime;
});

console.log(ways.reduce((acc, val) => acc * val, 1));

const time2 = Number(timeLine.replace(/Time:/, "").replace(/\s/g, ""));
const distance2 = Number(
  distanceLine.replace(/Distance:/, "").replace(/\s/g, "")
);

console.log(
  (() => {
    let minTime = 0;
    for (let i = 0; i <= time2 / 2; i++) {
      if (i * (time2 - i) >= distance2) {
        minTime = i;
        break;
      }
    }

    return time2 + 1 - 2 * minTime;
  })()
);
