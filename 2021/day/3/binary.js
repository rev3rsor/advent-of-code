const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const lines = contents.split("\n");

const getNumberOfOnesInPosition = (strings, position) =>
  strings
    .map((str) => parseInt(str[position], 10))
    .reduce((acc, val) => acc + val, 0);

const numberOfOnes = new Array(lines[0].length)
  .fill(0)
  .map((elm, idx) => getNumberOfOnesInPosition(lines, idx));

const greaterBinaryString = numberOfOnes.reduce(
  (acc, val) => (acc += Math.round(val / lines.length)),
  ""
);

const greaterBinaryNumber = parseInt(greaterBinaryString, 2);
const lesserBinaryNumber = greaterBinaryNumber ^ (2 ** lines[0].length - 1);

console.log(greaterBinaryNumber * lesserBinaryNumber);

// part 2

let position = 0;
let greaterLines = lines;

while (position < lines[0].length && greaterLines.length > 1) {
  greaterLines = greaterLines.filter(
    (elm) =>
      elm[position] ===
      String(
        Math.round(
          getNumberOfOnesInPosition(greaterLines, position) /
            greaterLines.length
        )
      )
  );

  position++;
}

position = 0;
let lesserLines = lines;

while (position < lines[0].length && lesserLines.length > 1) {
  lesserLines = lesserLines.filter(
    (elm) =>
      elm[position] !==
      String(
        Math.round(
          getNumberOfOnesInPosition(lesserLines, position) / lesserLines.length
        )
      )
  );

  position++;
}

console.log(parseInt(greaterLines[0], 2) * parseInt(lesserLines[0], 2));
