const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

const lines = contents.split("\n");

const sum = lines
  .map((line) => {
    const matches = line.match(/\d/g);
    return 10 * Number(matches[0]) + Number(matches[matches.length - 1]);
  })
  .reduce((acc, val) => acc + val, 0);

console.log(sum);

//

const numberMap = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
};

const sum2 = lines
  .map((line) => {
    const matches = [];
    const regex = new RegExp(`\\d|${Object.keys(numberMap).join("|")}`, "g");

    let match = regex.exec(line);
    while (match) {
      matches.push(match[0]);
      regex.lastIndex = match.index + 1;
      match = regex.exec(line);
    }

    const strToNum = (str) => (str in numberMap ? numberMap[str] : Number(str));
    return 10 * strToNum(matches[0]) + strToNum(matches[matches.length - 1]);
  })
  .reduce((acc, val) => acc + val, 0);

console.log(sum2);
