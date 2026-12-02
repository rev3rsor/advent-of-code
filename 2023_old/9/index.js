const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

const lines = contents.split("\n").map((line) => line.split(" ").map(Number));

const getDifferences = (arr) => arr.slice(1).map((val, idx) => val - arr[idx]);

const nextValues = lines.map((line) => {
  const differences = [line];

  while (!differences[differences.length - 1].every((val) => val === 0)) {
    differences.push(getDifferences(differences[differences.length - 1]));
  }

  return differences
    .map((arr) => arr[arr.length - 1])
    .reduce((acc, val) => acc + val, 0);
});

console.log(nextValues.reduce((acc, val) => acc + val, 0));

const prevValues = lines.map((line) => {
  const differences = [line];

  while (!differences[differences.length - 1].every((val) => val === 0)) {
    differences.push(getDifferences(differences[differences.length - 1]));
  }

  let prevValue = 0;

  for (const line of differences.reverse().slice(1)) {
    prevValue = line[0] - prevValue;
  }

  return prevValue;
});

console.log(prevValues.reduce((acc, val) => acc + val, 0));
