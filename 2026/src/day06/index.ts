import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const rows = input.split("\n");

  const connections: { [key: string]: Set<string> } = {};
  rows.forEach((row) => {
    const [start, destinationsStr] = row.split("-");
    const destinations = destinationsStr.split(",");

    if (!(start in connections)) {
      connections[start] = new Set();
    }

    destinations.forEach((destination) => {
      connections[start].add(destination);
    });

    destinations.forEach((destination) => {
      if (!(destination in connections)) {
        connections[destination] = new Set();
      }

      connections[destination].add(start);
    });
  });

  const firstCorner = Object.entries(connections).find(
    ([, destinations]) => destinations.size === 2,
  )![0];

  const nodesByDistance = [[firstCorner]];

  const seen = new Set([firstCorner]);

  let nextCorner = "";

  while (true) {
    const seenThisTime = new Set<string>();

    [...nodesByDistance[nodesByDistance.length - 1]].forEach((node) => {
      const connectedNodes = connections[node];
      connectedNodes.forEach((_node) => {
        if (!seen.has(_node)) {
          seen.add(_node);
          seenThisTime.add(_node);
        }
      });

      if (connectedNodes.size === 2 && node !== firstCorner) {
        nextCorner = node;
      }
    });

    if (nextCorner) break;

    nodesByDistance.push([...seenThisTime]);
  }

  const sideLength = nodesByDistance.length - 1;

  const nodesByDistance2 = [[nextCorner]];

  const seen2 = new Set([nextCorner]);

  // count nodes by distance from a different corner, and the intersection at half the side length is the middle
  // assuming the grid is square
  for (let d = 0; d <= sideLength; d++) {
    const seenThisTime = new Set<string>();

    [...nodesByDistance2[nodesByDistance2.length - 1]].forEach((node) => {
      const connectedNodes = connections[node];
      connectedNodes.forEach((_node) => {
        if (!seen2.has(_node)) {
          seen2.add(_node);
          seenThisTime.add(_node);
        }
      });
    });

    nodesByDistance2.push([...seenThisTime]);
  }

  const overlap = nodesByDistance2[sideLength].find((node) =>
    nodesByDistance[sideLength].includes(node),
  );

  return overlap;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
};

run({
  part1: {
    tests: [
      {
        input: `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`,
        expected: "6",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
