const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

const scanners = contents.split("\n\n").map((block) =>
  block
    .split("\n")
    .filter((line) => !/scanner/.test(line))
    .map((line) => line.split(",").map(Number))
);

const scannerCoords = new Array(scanners.length).fill(null);
scannerCoords[0] = [0, 0, 0];
const beaconCoords = scanners[0].map((coords) => coords.join(","));

// const generateDirections = ([x, y, z]) => [
//   [x, y, z],
//   [x, z, -y],
//   [x, -y, -z],
//   [x, -z, y],
// ];
// const generateAxes = ([x, y, z]) => [
//   [x, y, z],
//   [-x, -y, z],
//   [y, -x, z],
//   [-y, x, z],
//   [z, -x, -y],
//   [-z, -x, y],
// ];

// const generatePerspectives = (coord) =>
//   generateAxes(coord).flatMap(generateDirections);

const axisGenerators = [
  ([x, y, z]) => [x, y, z],
  ([x, y, z]) => [-x, -y, z],
  ([x, y, z]) => [y, -x, z],
  ([x, y, z]) => [-y, x, z],
  ([x, y, z]) => [z, -x, -y],
  ([x, y, z]) => [-z, -x, y],
];

const directionGenerators = [
  ([x, y, z]) => [x, y, z],
  ([x, y, z]) => [x, z, -y],
  ([x, y, z]) => [x, -y, -z],
  ([x, y, z]) => [x, -z, y],
];

const perspectiveGenerators = axisGenerators.flatMap((axisGenerator) =>
  directionGenerators.map(
    (directionGenerator) => (coord) => directionGenerator(axisGenerator(coord))
  )
);

const getOffset = ([x1, y1, z1], [x2, y2, z2]) => [x2 - x1, y2 - y1, z2 - z1];

const checkedScanners = [];

const start = performance.now();

while (scannerCoords.filter((coord) => coord).length < scanners.length) {
  // take each known scanner and check against unknown scanners
  const firstKnownScannerIndex = scannerCoords.findIndex(
    (coord, idx) => coord && !checkedScanners.includes(idx)
  );

  if (firstKnownScannerIndex === -1) {
    break;
  }

  const scannerToCheckAgainst = scanners[firstKnownScannerIndex];

  scanners.forEach((scanner, idx) => {
    // skip known scanners
    if (scannerCoords[idx]) {
      return;
    }

    const possibilities = perspectiveGenerators.map((generator) =>
      scanner.map(generator)
    );

    let matchingPossibility, offset;

    for (let i = 0; i < possibilities.length; i++) {
      const offsets = scannerToCheckAgainst.flatMap((coord) =>
        possibilities[i].map((possibility) => getOffset(possibility, coord))
      );

      const offsetOfMatchingPossibility = offsets.find(([x0, y0, z0]) => {
        const stringifiedOffsetPossibility = possibilities[i].map(([x, y, z]) =>
          [x + x0, y + y0, z + z0].join(",")
        );

        const numberOfSamePoints = scannerToCheckAgainst.filter((coord) =>
          stringifiedOffsetPossibility.includes(coord.join(","))
        ).length;

        return numberOfSamePoints >= 12;
      });

      if (offsetOfMatchingPossibility) {
        matchingPossibility = possibilities[i];
        offset = offsetOfMatchingPossibility;
        break;
      }
    }

    if (matchingPossibility) {
      scannerCoords[idx] = offset;
      const discoveredBeacons = matchingPossibility.map(([x, y, z]) => [
        x + offset[0],
        y + offset[1],
        z + offset[2],
      ]);

      discoveredBeacons
        .map((coord) => coord.join(","))
        .forEach((strCoord) => {
          if (!beaconCoords.includes(strCoord)) {
            beaconCoords.push(strCoord);
          }
        });

      scanners[idx] = discoveredBeacons;
    }
  });

  checkedScanners.push(firstKnownScannerIndex);
}

console.log(beaconCoords.length);
console.log(performance.now() - start);

// part 2

let maxDistance = 0;

const getManhattanDistance = ([x1, y1, z1], [x2, y2, z2]) =>
  Math.abs(x1 - x2) + Math.abs(y1 - y2) + Math.abs(z1 - z2);

for (let i = 0; i < scannerCoords.length - 1; i++) {
  for (let j = i + 1; j < scannerCoords.length; j++) {
    const distance = getManhattanDistance(scannerCoords[i], scannerCoords[j]);
    if (distance > maxDistance) {
      maxDistance = distance;
    }
  }
}

console.log(maxDistance);
