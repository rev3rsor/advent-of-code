const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

let head = [0, 0],
  tail = [0, 0];
const tailVisitedPositions = [tail.join(",")];

const processStep = (direction) => {
  switch (direction) {
    case "U": {
      head[1]++;
      break;
    }
    case "D": {
      head[1]--;
      break;
    }
    case "L": {
      head[0]--;
      break;
    }
    case "R": {
      head[0]++;
      break;
    }
  }
};

const processTail = () => {
  if (Math.abs(head[0] - tail[0]) > 1) {
    tail[0] = tail[0] < head[0] ? head[0] - 1 : head[0] + 1;
    tail[1] = head[1];
  } else if (Math.abs(head[1] - tail[1]) > 1) {
    tail[1] = tail[1] < head[1] ? head[1] - 1 : head[1] + 1;
    tail[0] = head[0];
  }

  if (!tailVisitedPositions.includes(tail.join(","))) {
    tailVisitedPositions.push(tail.join(","));
  }
};

contents.split("\n").forEach((instruction) => {
  const [direction, amountStr] = instruction.split(" ");
  for (let i = 0; i < parseInt(amountStr, 10); i++) {
    processStep(direction);
    processTail();
  }
});

console.log(tailVisitedPositions.length);

// part 2

const NUM_KNOTS = 10;
const positions = new Array(NUM_KNOTS).fill(null).map(() => [0, 0]);
const tailVisitedPositions2 = ["0,0"];

const processStep2 = (direction) => {
  switch (direction) {
    case "U": {
      positions[0][1]++;
      break;
    }
    case "D": {
      positions[0][1]--;
      break;
    }
    case "L": {
      positions[0][0]--;
      break;
    }
    case "R": {
      positions[0][0]++;
      break;
    }
  }
};

const processKnot = (knot1, knot2) => {
  if (Math.abs(knot1[0] - knot2[0]) > 1) {
    knot2[0] = knot2[0] < knot1[0] ? knot1[0] - 1 : knot1[0] + 1;
    if (Math.abs(knot1[1] - knot2[1]) > 0) {
      knot2[1] < knot1[1] ? knot2[1]++ : knot2[1]--;
    }
  } else if (Math.abs(knot1[1] - knot2[1]) > 1) {
    knot2[1] = knot2[1] < knot1[1] ? knot1[1] - 1 : knot1[1] + 1;
    if (Math.abs(knot1[0] - knot2[0]) > 0) {
      knot2[0] < knot1[0] ? knot2[0]++ : knot2[0]--;
    }
  }
};

const outputGrid = (positions) => {
  const xPos = positions.map(([x]) => x);
  const yPos = positions.map(([, y]) => y);

  const posString = positions.map((pos) => pos.join(","));

  let grid = "";

  for (let y = Math.max(...yPos); y >= Math.min(...yPos); y--) {
    for (let x = Math.min(...xPos); x <= Math.max(...xPos); x++) {
      const index = posString.findIndex((pos) => pos === [x, y].join(","));
      grid += index > -1 ? index : ".";
    }
    grid += "\n";
  }

  return grid;
};

contents.split("\n").forEach((instruction, idx) => {
  const [direction, amountStr] = instruction.split(" ");
  for (let i = 0; i < parseInt(amountStr, 10); i++) {
    processStep2(direction);

    for (let j = 1; j < NUM_KNOTS; j++) {
      processKnot(positions[j - 1], positions[j]);
    }

    if (
      !tailVisitedPositions2.includes(positions[positions.length - 1].join(","))
    ) {
      tailVisitedPositions2.push(positions[positions.length - 1].join(","));
    }
  }
});

console.log(tailVisitedPositions2.length);
