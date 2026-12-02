const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

for (let i = 4; i < contents.length; i++) {
  if ([...new Set(contents.slice(i - 4, i).split(""))].length === 4) {
    console.log(i);
    break;
  }
}

// part 2

for (let i = 14; i < contents.length; i++) {
  if ([...new Set(contents.slice(i - 14, i).split(""))].length === 14) {
    console.log(i);
    break;
  }
}
