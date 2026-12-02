const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const initialMap = contents.split("\n").map((row) => row.split(""));

const run = (map) => {
  let numMoves = 0;

  const mapAfterEast = map.map((row) => {
    return row.map((char, idx) => {
      const nextIndex = idx + 1 === row.length ? 0 : idx + 1;
      if (char === ">" && row[nextIndex] === ".") {
        numMoves += 1;
        return ".";
      }

      const previousIndex = idx - 1 < 0 ? row.length - 1 : idx - 1;
      if (char === "." && row[previousIndex] === ">") {
        return ">";
      }

      return char;
    });
  });

  const mapAfterSouth = mapAfterEast.map((row, rowIdx) => {
    return row.map((char, idx) => {
      const nextRowIndex = rowIdx + 1 === map.length ? 0 : rowIdx + 1;
      if (char === "v" && mapAfterEast[nextRowIndex][idx] === ".") {
        numMoves += 1;
        return ".";
      }

      const previousRowIndex = rowIdx - 1 < 0 ? map.length - 1 : rowIdx - 1;
      if (char === "." && mapAfterEast[previousRowIndex][idx] === "v") {
        return "v";
      }

      return char;
    });
  });

  return { newMap: mapAfterSouth, numMoves };
};

let numRounds = 1;
let { newMap, numMoves } = run(initialMap);

while (numMoves !== 0) {
  ({ newMap, numMoves } = run(newMap));

  numRounds += 1;
}

console.log(numRounds);
