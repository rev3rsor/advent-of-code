const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

let minX = Infinity,
  minY = Infinity,
  maxX = -Infinity,
  maxY = -Infinity;

const getDistance = (x1, y1, x2, y2) => Math.abs(x2 - x1) + Math.abs(y2 - y1);

const beacons = [];

const sensors = contents.split("\n").map((str) => {
  const match = str.match(
    /Sensor at x=(?<sensorX>-?\d+), y=(?<sensorY>-?\d+): closest beacon is at x=(?<beaconX>-?\d+), y=(?<beaconY>-?\d+)/
  );

  const { sensorX, sensorY, beaconX, beaconY } = Object.fromEntries(
    Object.entries(match.groups).map(([key, value]) => [key, Number(value)])
  );

  beacons.push([beaconX, beaconY].join(","));

  const distance = getDistance(beaconX, beaconY, sensorX, sensorY);

  if (sensorX - distance < minX) {
    minX = sensorX - distance;
  }
  if (sensorY - distance < minY) {
    minY = sensorY - distance;
  }
  if (sensorX + distance > maxX) {
    maxX = sensorX + distance;
  }
  if (sensorY + distance > maxY) {
    maxY = sensorY + distance;
  }

  return [[sensorX, sensorY], distance];
});

let covered = 0;
const yCoord = 2000000;

for (let i = minX; i <= maxX; i++) {
  if (
    sensors.some(
      ([sensor, distance]) =>
        getDistance(i, yCoord, sensor[0], sensor[1]) <= distance
    ) &&
    !beacons.includes([i, yCoord].join(","))
  ) {
    covered++;
  }
}

console.log(covered);

// part 2

const addInterval = (intervals, x1, x2) => {
  const newIntervals = [];
  currentInterval = [x1, x2];

  intervals.forEach((interval) => {
    if (
      // overlap
      (interval[0] <= currentInterval[1] &&
        currentInterval[0] <= interval[1]) ||
      // adjacent
      interval[0] === currentInterval[1] + 1 ||
      interval[1] === currentInterval[0] - 1
    ) {
      currentInterval = [
        Math.min(interval[0], currentInterval[0]),
        Math.max(interval[1], currentInterval[1]),
      ];
    } else {
      newIntervals.push(interval);
    }
  });

  newIntervals.push(currentInterval);
  return newIntervals.sort((a, b) => a[0] - b[0]);
};

// const checkArea = 20;
const checkArea = 4000000;

// the diagonal where the coordinates add to i
diagonals: for (let i = 0; i < checkArea * 2; i++) {
  let intervals = [];

  sensors.forEach(([[sensorX, sensorY], distance]) => {
    const sensorDiagonal = sensorX + sensorY;
    const minDiagonal = sensorDiagonal - distance;
    const maxDiagonal = sensorDiagonal + distance;

    // diagonal is within range
    if (i >= minDiagonal && i <= maxDiagonal) {
      const endpoint1X = sensorX + Math.ceil((i - maxDiagonal) / 2);
      const endpoint2X = sensorX + Math.floor((i - minDiagonal) / 2);

      // endpoint1[0] < endpoint2[0]
      // each time we only check a diagonal, so safe to only check x-coordinates
      intervals = addInterval(intervals, endpoint1X, endpoint2X);
    }
  });

  if (intervals.length > 1) {
    console.log(intervals, i);
  } else if (i > checkArea) {
    if (
      intervals[0] === Math.max(i - checkArea, 0) + 1 ||
      intervals[1] === Math.min(i, checkArea) - 1
    ) {
      console.log(intervals, i);
    }
  }
}

// x = 3433501, y = 2908372

/*

const now = performance.now();

outer: for (let i = 0; i <= 4000000; i++) {
  for (let j = 0; j <= 4000000; j++) {
    if (
      sensors.some(
        ([sensor, distance]) =>
          getDistance(i, j, sensor[0], sensor[1]) <= distance
      ) ||
      beacons.includes([i, j].join(","))
    ) {
      continue;
    }

    console.log(i, j);
    break outer;
  }
  if (i % 10 === 0) console.log(i, performance.now() - now);
}

*/

/*
const area = [];

const addMark = (x, y) => {
  if (area[y]?.[x]) {
    return;
  }
  if (!area[y]) {
    area[y] = [];
  }

  area[y][x] = true;
};

sensors.forEach(([[sensorX, sensorY], distance]) => {
  for (
    let i = Math.min(sensorX - distance, 0);
    i <= Math.max(sensorX + distance, 4000000);
    i++
  ) {
    const yHeight = distance - i;
    for (
      let j = Math.min(sensorY - yHeight, 0);
      j <= Math.max(sensorY + yHeight, 4000000);
      j++
    ) {
      addMark(i, j);
    }
  }
});

const now = performnace.now();

outer: for (let i = 0; i <= 4000000; i++) {
  for (let j = 0; j <= 4000000; j++) {
    if (!area[j][i]) {
      console.log(i, j);
    }
  }
  if (i % 10 === 0) console.log(i, performance.now() - now);
}
*/
