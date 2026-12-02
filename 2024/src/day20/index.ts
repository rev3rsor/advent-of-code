import run from "aocrunner";
import { WeightedGraph } from "../utils/dijikstra.js";

const parseInput = (rawInput: string) =>
  rawInput.split("\n").map((line) => line.split(""));

const part1 = (rawInput: string) => {
  const THRESHOLD = 100;

  const grid = parseInput(rawInput);

  let start!: string, end!: string;

  const graph = new WeightedGraph();

  grid.forEach((row, rowIdx) => {
    row.forEach((char, colIdx) => {
      if (char === "S") {
        start = `${rowIdx},${colIdx}`;
      }

      if (char === "E") {
        end = `${rowIdx},${colIdx}`;
      }

      if (char !== "#") {
        [
          [rowIdx - 1, colIdx],
          [rowIdx + 1, colIdx],
          [rowIdx, colIdx - 1],
          [rowIdx, colIdx + 1],
        ]
          .filter(([row, col]) => grid[row][col] !== "#")
          .forEach(([row, col]) => {
            graph.addEdge(`${rowIdx},${colIdx}`, `${row},${col}`, 1);
          });
      }
    });
  });

  const shortestPath = graph.Dijkstra(start, end).length - 1;

  let numCheats = 0;
  const cheats: number[] = [];

  grid.forEach((row, rowIdx) => {
    row.forEach((char, colIdx) => {
      if (
        rowIdx > 0 &&
        colIdx > 0 &&
        rowIdx < grid.length - 1 &&
        colIdx < row.length - 1 &&
        char === "#"
      ) {
        const adjacentSquares = [];

        if (
          grid[rowIdx - 1][colIdx] !== "#" &&
          grid[rowIdx + 1][colIdx] !== "#"
        ) {
          adjacentSquares.push([rowIdx - 1, colIdx], [rowIdx + 1, colIdx]);
        } else if (
          grid[rowIdx][colIdx - 1] !== "#" &&
          grid[rowIdx][colIdx + 1] !== "#"
        ) {
          adjacentSquares.push([rowIdx, colIdx - 1], [rowIdx, colIdx + 1]);
        }

        const newGraph = new WeightedGraph(
          JSON.parse(JSON.stringify(graph.adjacencyList))
        );
        adjacentSquares.forEach(([newRow, newCol]) => {
          newGraph.addEdge(`${rowIdx},${colIdx}`, `${newRow},${newCol}`, 1);
          newGraph.addEdge(`${newRow},${newCol}`, `${rowIdx},${colIdx}`, 1);
        });

        const newShortestPath = newGraph.Dijkstra(start, end).length - 1;
        const difference = shortestPath - newShortestPath;

        if (difference > 0) {
          cheats.push(difference);
        }

        if (difference >= THRESHOLD) {
          numCheats++;
        }
      }
    });
  });

  console.log(cheats.sort((a, b) => a - b));

  return numCheats;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
};

run({
  part1: {
    tests: [
      {
        input: `###############
#...#...#.....#
#.#.#.#.#.###.#
#S#...#.#.#...#
#######.#.#.###
#######.#.#...#
#######.#.###.#
###..E#...#...#
###.#######.###
#...###...#...#
#.#####.#.###.#
#.#...#.#.#...#
#.#.#.#.#.#.###
#...#...#...###
###############`,
        expected: 0,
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
  // onlyTests: true,
});
