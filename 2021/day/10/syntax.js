const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const openBrackets = ["(", "[", "{", "<"];
const closeBrackets = [")", "]", "}", ">"];

const parseBracketString = (str) => {
  const brackets = [];

  for (let i = 0; i < str.length; i++) {
    if (openBrackets.includes(str[i])) {
      brackets.push(str[i]);
    } else if (closeBrackets.includes(str[i])) {
      const bracketIndex = closeBrackets.indexOf(str[i]);

      if (brackets[brackets.length - 1] === openBrackets[bracketIndex]) {
        brackets.pop();
      } else {
        // invalid
        return str[i];
      }
    }
  }

  if (brackets.length) {
    return brackets
      .map((bracket) => closeBrackets[openBrackets.indexOf(bracket)])
      .reverse();
  }

  return true;
};

const scoreMap = {
  ")": 3,
  "]": 57,
  "}": 1197,
  ">": 25137,
};

console.log(
  contents
    .split("\n")
    .map(parseBracketString)
    .filter((val) => typeof val === "string")
    .reduce((sum, val) => (sum += scoreMap[val]), 0)
);

// part 2

const scoreMap2 = {
  ")": 1,
  "]": 2,
  "}": 3,
  ">": 4,
};

const scores = contents
  .split("\n")
  .map(parseBracketString)
  .filter((val) => Array.isArray(val))
  .map((arr) => arr.reduce((score, char) => score * 5 + scoreMap2[char], 0));

console.log(scores.sort((a, b) => b - a)[Math.floor(scores.length / 2)]);
