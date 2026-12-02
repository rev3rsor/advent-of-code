import run from "aocrunner";

const DEFAULT_NUM_PAIRS = 1000;

const parseInput = (rawInput: string) => {
  const rows = rawInput.split("\n");
  let numPairs = DEFAULT_NUM_PAIRS;

  if (/^\d+$/.test(rows[0])) {
    numPairs = Number(rows.shift());
  }

  return {
    boxes: rows.map(
      (row) => row.split(",").map(Number) as [number, number, number],
    ),
    numPairs,
  };
};

const part1 = (rawInput: string) => {
  const { boxes, numPairs } = parseInput(rawInput);

  const distances: { boxes: [string, string]; distance: number }[] = [];

  boxes.forEach(([x1, y1, z1], idx) => {
    boxes.slice(idx + 1).forEach(([x2, y2, z2]) => {
      const distance = Math.sqrt(
        (x2 - x1) ** 2 + (y2 - y1) ** 2 + (z2 - z1) ** 2,
      );

      distances.push({
        boxes: [`${x1},${y1},${z1}`, `${x2},${y2},${z2}`],
        distance,
      });
    });
  });

  distances.sort(({ distance: d1 }, { distance: d2 }) => d1 - d2);

  const circuits: string[][] = [];

  distances.slice(0, numPairs).forEach(({ boxes: [box1, box2] }) => {
    const indexOfBox1 = circuits.findIndex((circuit) => circuit.includes(box1));
    const indexOfBox2 = circuits.findIndex((circuit) => circuit.includes(box2));

    if (indexOfBox1 === -1 && indexOfBox2 === -1) {
      circuits.push([box1, box2]);
    } else if (indexOfBox1 === -1) {
      circuits[indexOfBox2].push(box1);
    } else if (indexOfBox2 === -1) {
      circuits[indexOfBox1].push(box2);
    } else if (indexOfBox1 !== indexOfBox2) {
      circuits[indexOfBox1].push(...circuits[indexOfBox2]);
      circuits.splice(indexOfBox2, 1);
    }
  });

  circuits.sort((a, b) => b.length - a.length);

  return circuits[0].length * circuits[1].length * circuits[2].length;
};

const part2 = (rawInput: string) => {
  const { boxes } = parseInput(rawInput);

  const distances: { boxes: [string, string]; distance: number }[] = [];

  boxes.forEach(([x1, y1, z1], idx) => {
    boxes.slice(idx + 1).forEach(([x2, y2, z2]) => {
      const distance = Math.sqrt(
        (x2 - x1) ** 2 + (y2 - y1) ** 2 + (z2 - z1) ** 2,
      );

      distances.push({
        boxes: [`${x1},${y1},${z1}`, `${x2},${y2},${z2}`],
        distance,
      });
    });
  });

  distances.sort(({ distance: d1 }, { distance: d2 }) => d1 - d2);

  const circuits: string[][] = [];

  let lastPairX: [number, number] = [0, 0];
  let distanceIdx = 0;

  while (circuits.length !== 1 || circuits[0]?.length !== boxes.length) {
    const [box1, box2] = distances[distanceIdx].boxes;

    const indexOfBox1 = circuits.findIndex((circuit) => circuit.includes(box1));
    const indexOfBox2 = circuits.findIndex((circuit) => circuit.includes(box2));

    let logPair = true;

    if (indexOfBox1 === -1 && indexOfBox2 === -1) {
      circuits.push([box1, box2]);
    } else if (indexOfBox1 === -1) {
      circuits[indexOfBox2].push(box1);
    } else if (indexOfBox2 === -1) {
      circuits[indexOfBox1].push(box2);
    } else if (indexOfBox1 !== indexOfBox2) {
      circuits[indexOfBox1].push(...circuits[indexOfBox2]);
      circuits.splice(indexOfBox2, 1);
    } else {
      logPair = false;
    }

    if (logPair) {
      lastPairX = [Number(box1.split(",")[0]), Number(box2.split(",")[0])];
    }

    distanceIdx += 1;
  }

  return lastPairX[0] * lastPairX[1];
};

run({
  part1: {
    tests: [
      {
        input: `10
162,817,812
57,618,57
906,360,560
592,479,940
352,342,300
466,668,158
542,29,236
431,825,988
739,650,466
52,470,668
216,146,977
819,987,18
117,168,530
805,96,715
346,949,466
970,615,88
941,993,340
862,61,35
984,92,344
425,690,689`,
        expected: 40,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `10
162,817,812
57,618,57
906,360,560
592,479,940
352,342,300
466,668,158
542,29,236
431,825,988
739,650,466
52,470,668
216,146,977
819,987,18
117,168,530
805,96,715
346,949,466
970,615,88
941,993,340
862,61,35
984,92,344
425,690,689`,
        expected: 25272,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
