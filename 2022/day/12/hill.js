const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const getElevation = (char) => {
  switch (char) {
    case "S":
      return "a".charCodeAt();
    case "E":
      return "z".charCodeAt();
    default:
      return char.charCodeAt();
  }
};

let start, end;
const elevationA = [];

const createGraph = (lines) =>
  Object.fromEntries(
    lines.flatMap((line, rowIdx) =>
      line.split("").map((char, colIdx) => {
        if (char === "S") {
          start = [rowIdx, colIdx].join(",");
        } else if (char === "E") {
          end = [rowIdx, colIdx].join(",");
        }

        if (["S", "a"].includes(char)) {
          elevationA.push([rowIdx, colIdx].join(","));
        }

        const reachable = [
          [rowIdx - 1, colIdx],
          [rowIdx + 1, colIdx],
          [rowIdx, colIdx - 1],
          [rowIdx, colIdx + 1],
        ].filter(
          ([row, col]) =>
            row >= 0 &&
            row <= lines.length - 1 &&
            col >= 0 &&
            col <= line.length - 1 &&
            getElevation(lines[row][col]) - getElevation(char) <= 1
        );

        return [
          [rowIdx, colIdx].join(","),
          { reachable: reachable.map((point) => point.join(",")) },
        ];
      })
    )
  );

const graph = createGraph(contents.split("\n"));

const resetGraph = () => {
  Object.values(graph).forEach((node) => {
    delete node.visited;
  });
};

const getNumberOfSteps = (graph, start) => {
  let steps = 0;
  let valid = false;

  let startingPoints = [graph[start]];

  loop: while (true) {
    steps++;
    for (let i = 0; i < startingPoints.length; i++) {
      if (startingPoints[i].reachable.includes(end)) {
        valid = true;
        break loop;
      }
      startingPoints[i].visited = true;
    }

    startingPoints = [
      ...new Set(startingPoints.flatMap((point) => point.reachable)),
    ]
      .map((point) => graph[point])
      .filter((point) => !point.visited);

    if (startingPoints.length === 0) {
      break loop;
    }
  }

  return { steps, valid };
};

console.log(getNumberOfSteps(graph, start).steps);

resetGraph();

// part 2

let minSteps = Infinity;

for (let i = 0; i < elevationA.length; i++) {
  const { steps, valid } = getNumberOfSteps(graph, elevationA[i]);
  if (valid && steps < minSteps) {
    minSteps = steps;
  }

  resetGraph();
}

console.log(minSteps);
