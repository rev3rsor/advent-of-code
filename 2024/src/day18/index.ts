import run from "aocrunner";
import { WeightedGraph } from "../utils/dijikstra.js";

const parseInput = (rawInput: string) => rawInput.split("\n");

const part1 = (rawInput: string) => {
  const points = parseInput(rawInput);

  let gridSize = 70;
  let numberOfBytes = 1024;

  if (/\d+ \d+/.test(points[0])) {
    [gridSize, numberOfBytes] = points[0].split(" ").map(Number);
    points.shift();
  }

  const slicedBytes = points.slice(0, numberOfBytes);

  const graph = new WeightedGraph();

  for (let row = 0; row <= gridSize; row++) {
    for (let col = 0; col <= gridSize; col++) {
      if (slicedBytes.includes(`${col},${row}`)) {
        continue;
      }

      [
        [col, row - 1],
        [col, row + 1],
        [col - 1, row],
        [col + 1, row],
      ]
        .filter(
          ([nextCol, nextRow]) =>
            nextCol >= 0 &&
            nextRow >= 0 &&
            nextCol <= gridSize &&
            nextRow <= gridSize &&
            !slicedBytes.includes(`${nextCol},${nextRow}`)
        )
        .forEach(([nextCol, nextRow]) => {
          graph.addEdge(`${col},${row}`, `${nextCol},${nextRow}`, 1);
        });
    }
  }

  const path = graph.Dijkstra("0,0", `${gridSize},${gridSize}`);

  return path.length - 1;
};

const part2 = (rawInput: string) => {
  const points = parseInput(rawInput);

  let gridSize = 70;
  let numberOfBytes = 1024;

  if (/\d+ \d+/.test(points[0])) {
    [gridSize, numberOfBytes] = points[0].split(" ").map(Number);
    points.shift();
  }

  const slicedBytes = points.slice(0, numberOfBytes);

  const graph = new WeightedGraph();

  for (let row = 0; row <= gridSize; row++) {
    for (let col = 0; col <= gridSize; col++) {
      if (slicedBytes.includes(`${col},${row}`)) {
        continue;
      }

      [
        [col, row - 1],
        [col, row + 1],
        [col - 1, row],
        [col + 1, row],
      ]
        .filter(
          ([nextCol, nextRow]) =>
            nextCol >= 0 &&
            nextRow >= 0 &&
            nextCol <= gridSize &&
            nextRow <= gridSize &&
            !slicedBytes.includes(`${nextCol},${nextRow}`)
        )
        .forEach(([nextCol, nextRow]) => {
          graph.addEdge(`${col},${row}`, `${nextCol},${nextRow}`, 1);
        });
    }
  }

  let byteIndex = numberOfBytes;

  const removeVertex = (vertex: string) => {
    delete graph.adjacencyList[vertex];

    Object.entries(graph.adjacencyList).forEach(([key, value]) => {
      const nodeIndex = value.findIndex(({ node }) => node === vertex);

      if (nodeIndex !== -1) {
        graph.adjacencyList[key].splice(nodeIndex, 1);
      }
    });
  };

  while (byteIndex < points.length) {
    removeVertex(points[byteIndex]);

    const path = graph.Dijkstra("0,0", `${gridSize},${gridSize}`);

    if (path.length < 10) {
      return points[byteIndex];
    }

    byteIndex++;
  }

  return;
};

run({
  part1: {
    tests: [
      {
        input: `6 12
5,4
4,2
4,5
3,0
2,1
6,3
2,4
1,5
0,6
3,3
2,6
5,1
1,2
5,5
2,5
6,5
1,4
0,4
6,4
1,1
6,1
1,0
0,5
1,6
2,0`,
        expected: 22,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `6 12
5,4
4,2
4,5
3,0
2,1
6,3
2,4
1,5
0,6
3,3
2,6
5,1
1,2
5,5
2,5
6,5
1,4
0,4
6,4
1,1
6,1
1,0
0,5
1,6
2,0`,
        expected: "6,1",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
