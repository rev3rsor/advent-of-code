import run from "aocrunner";
import { WeightedGraph } from "../utils/dijikstra.js";

const parseInput = (rawInput: string) => rawInput.split("\n");

const getNextCoord = (row: number, col: number, direction: string) => {
  switch (direction) {
    case "north":
      return [row - 1, col];
    case "south":
      return [row + 1, col];
    case "east":
      return [row, col + 1];
    case "west":
      return [row, col - 1];
    default:
      return [row, col];
  }
};

const isIntersectionOrCorner = (grid: string[], row: number, col: number) => {
  const neighbourSpaces = {
    north: grid[row - 1][col] === ".",
    south: grid[row + 1][col] === ".",
    east: grid[row][col + 1] === ".",
    west: grid[row][col - 1] === ".",
  };

  return (
    Object.values(neighbourSpaces).filter(Boolean).length > 2 ||
    ((neighbourSpaces.north || neighbourSpaces.south) &&
      (neighbourSpaces.east || neighbourSpaces.west))
  );
};

const part1 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  const graph = new WeightedGraph();
  let start!: string;
  let end!: string;

  grid.forEach((row, rowIdx) => {
    row.split("").forEach((char, colIdx) => {
      if (
        char === "#" ||
        (char !== "S" && !isIntersectionOrCorner(grid, rowIdx, colIdx))
      ) {
        return;
      }

      if (char === "E") {
        end = `${rowIdx},${colIdx}`;
        graph.addVertex(end); // no vertex created for end otherwise
      }

      if (char === "S") {
        start = `${rowIdx},${colIdx}`;
      }

      ["north", "south", "east", "west"].forEach((direction) => {
        let distance = 1;
        let [checkRow, checkCol] = getNextCoord(rowIdx, colIdx, direction);

        while (grid[checkRow][checkCol] !== "#") {
          if (isIntersectionOrCorner(grid, checkRow, checkCol)) {
            graph.addEdge(
              `${rowIdx},${colIdx}`,
              `${checkRow},${checkCol}`,
              distance +
                (char === "S" && direction !== "east"
                  ? 2000
                  : grid[checkRow][checkCol] === "E"
                  ? 0
                  : 1000)
            );
          }

          [checkRow, checkCol] = getNextCoord(checkRow, checkCol, direction);
          distance++;
        }
      });
    });
  });

  return graph.Dijkstra(start, end).reduce((acc, val, idx, arr) => {
    if (val === end) {
      return acc;
    }

    return (
      acc +
      graph.adjacencyList[val].find(({ node }) => node === arr[idx + 1])!.weight
    );
  }, 0);
};

const part2 = (rawInput: string) => {
  const grid = parseInput(rawInput);

  const graph = new WeightedGraph();
  let start!: string;
  let end!: string;

  grid.forEach((row, rowIdx) => {
    row.split("").forEach((char, colIdx) => {
      if (
        char === "#" ||
        (char !== "S" && !isIntersectionOrCorner(grid, rowIdx, colIdx))
      ) {
        return;
      }

      if (char === "E") {
        end = `${rowIdx},${colIdx}`;
        graph.addVertex(end); // no vertex created for end otherwise
      }

      if (char === "S") {
        start = `${rowIdx},${colIdx}`;
      }

      ["north", "south", "east", "west"].forEach((direction) => {
        let distance = 1;
        let [checkRow, checkCol] = getNextCoord(rowIdx, colIdx, direction);

        while (grid[checkRow][checkCol] !== "#") {
          if (isIntersectionOrCorner(grid, checkRow, checkCol)) {
            graph.addEdge(
              `${rowIdx},${colIdx}`,
              `${checkRow},${checkCol}`,
              distance +
                (char === "S" && direction !== "east"
                  ? 2000
                  : grid[checkRow][checkCol] === "E"
                  ? 0
                  : 1000)
            );
          }

          [checkRow, checkCol] = getNextCoord(checkRow, checkCol, direction);
          distance++;
        }
      });
    });
  });

  const getLengthOfPath = (path: string[], start: string, end: string) =>
    path.reduce((acc, val, idx, arr) => {
      if (val === end) {
        return acc;
      }

      return (
        acc +
        graph.adjacencyList[val].find(({ node }) => node === arr[idx + 1])!
          .weight
      );
    }, 0);

  const getShortestPath = (start: string, end: string) => {
    const shortestPath = graph.Dijkstra(start, end);

    const shortestPathLength = getLengthOfPath(shortestPath, start, end);

    return { path: shortestPath, length: shortestPathLength };
  };

  const visitedSquares: string[] = [];

  const { path: shortestPath, length: shortestPathLength } = getShortestPath(
    start,
    end
  );

  const logVisitedSquaresOnPath = (path: string[]) => {
    path.forEach((vertex, idx, arr) => {
      if (!visitedSquares.includes(vertex)) {
        visitedSquares.push(vertex);
      }

      if (idx < arr.length - 1) {
        const [row1, col1] = vertex.split(",").map(Number);
        const [row2, col2] = arr[idx + 1].split(",").map(Number);

        for (
          let r = row1, c = col1;
          r !== row2 || c !== col2;
          row1 < row2 ? r++ : row1 > row2 ? r-- : r,
            col1 < col2 ? c++ : col1 > col2 ? c-- : c
        ) {
          const coordStr = `${r},${c}`;
          if (!visitedSquares.includes(coordStr)) {
            visitedSquares.push(coordStr);
          }
        }
      }
    });
  };

  logVisitedSquaresOnPath(shortestPath);

  // for all vertices not on the initial shortest path
  // check if start -> V -> end has the same shortest path length

  const vertices = Object.keys(graph.adjacencyList);
  vertices.forEach((vertex) => {
    if (!shortestPath.includes(vertex)) {
      const { path: path1, length: length1 } = getShortestPath(start, vertex);
      const { path: path2, length: length2 } = getShortestPath(vertex, end);

      if (length1 + length2 === shortestPathLength) {
        logVisitedSquaresOnPath(path1);
        logVisitedSquaresOnPath(path2);
      }
    }
  });

  return visitedSquares.length;
};

run({
  part1: {
    tests: [
      {
        input: `###############
#.......#....E#
#.#.###.#.###.#
#.....#.#...#.#
#.###.#####.#.#
#.#.#.......#.#
#.#.#####.###.#
#...........#.#
###.#.#####.#.#
#...#.....#.#.#
#.#.#.###.#.#.#
#.....#...#.#.#
#.###.#.#.#.#.#
#S..#.....#...#
###############`,
        expected: 7036,
      },
      {
        input: `#################
#...#...#...#..E#
#.#.#.#.#.#.#.#.#
#.#.#.#...#...#.#
#.#.#.#.###.#.#.#
#...#.#.#.....#.#
#.#.#.#.#.#####.#
#.#...#.#.#.....#
#.#.#####.#.###.#
#.#.#.......#...#
#.#.###.#####.###
#.#.#...#.....#.#
#.#.#.#####.###.#
#.#.#.........#.#
#.#.#.#########.#
#S#.............#
#################`,
        expected: 11048,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `###############
#.......#....E#
#.#.###.#.###.#
#.....#.#...#.#
#.###.#####.#.#
#.#.#.......#.#
#.#.#####.###.#
#...........#.#
###.#.#####.#.#
#...#.....#.#.#
#.#.#.###.#.#.#
#.....#...#.#.#
#.###.#.#.#.#.#
#S..#.....#...#
###############`,
        expected: 45,
      },
      {
        input: `#################
#...#...#...#..E#
#.#.#.#.#.#.#.#.#
#.#.#.#...#...#.#
#.#.#.#.###.#.#.#
#...#.#.#.....#.#
#.#.#.#.#.#####.#
#.#...#.#.#.....#
#.#.#####.#.###.#
#.#.#.......#...#
#.#.###.#####.###
#.#.#...#.....#.#
#.#.#.#####.###.#
#.#.#.........#.#
#.#.#.#########.#
#S#.............#
#################`,
        expected: 64,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
