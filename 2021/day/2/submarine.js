const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

let vertical = 0;
let horizontal = 0;

const parseCommand = (str) => {
  const [direction, distanceStr] = str.split(" ");
  const distance = parseInt(distanceStr, 10);
  switch (direction) {
    case "down": {
      vertical += distance;
      break;
    }
    case "up": {
      vertical -= distance;
      break;
    }
    case "forward": {
      horizontal += distance;
      break;
    }
    default:
      break;
  }
};

contents.split("\n").forEach(parseCommand);
console.log(vertical * horizontal);

// part 2

vertical = 0;
horizontal = 0;
aim = 0;

const parseCommand2 = (str) => {
  const [direction, distanceStr] = str.split(" ");
  const distance = parseInt(distanceStr, 10);
  switch (direction) {
    case "down": {
      aim += distance;
      break;
    }
    case "up": {
      aim -= distance;
      break;
    }
    case "forward": {
      horizontal += distance;
      vertical += distance * aim;
      break;
    }
    default:
      break;
  }
};

contents.split("\n").forEach(parseCommand2);
console.log(vertical * horizontal);
