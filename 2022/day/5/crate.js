const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

const NUM_STACKS = 9;

// part 1

// assumptions:
// columns are 3 characters wide and separated by one space
const getInitialStacks = (stacksStr) => {
  const newStacks = [];

  stacksStr.split("\n").forEach((str) => {
    if (/\[\w\](?:\s\[\w\]|\s{4})*/.test(str)) {
      for (let i = 0; i < str.length; i += 4) {
        const index = i / 4;
        const [match, char] = str.slice(i, i + 3).match(/\[(\w)\]/) || [];
        if (char) {
          // newStacks are zero-indexed
          if (!newStacks[index]) {
            newStacks[index] = [];
          }

          newStacks[index].unshift(char);
        }
      }
    }
  });

  return newStacks;
};

// arguments are zero-indexed
const performMove = (amount, from, to) => {
  for (let i = 0; i < amount; i++) {
    to.push(from.pop());
  }
};

const [stacksStr, movesStr] = contents.split("\n\n");

const processStacks = (stacksStr, movesStr) => {
  const stacks = getInitialStacks(stacksStr);

  movesStr.split("\n").forEach((str) => {
    const match =
      str.match(/move (?<amount>\d+) from (?<from>\d+) to (?<to>\d+)/) || [];

    const amount = parseInt(match.groups.amount, 10);
    const from = parseInt(match.groups.from, 10);
    const to = parseInt(match.groups.to, 10);

    performMove(amount, stacks[from - 1], stacks[to - 1]); // zero-index
  });

  return stacks;
};

console.log(
  processStacks(stacksStr, movesStr).reduce(
    (result, stack) => (result += stack[stack.length - 1]),
    ""
  )
);

// part 2

const performMove2 = (amount, from, to) => {
  to.push(...from.splice(from.length - amount, amount));
};

const processStacks2 = (stacksStr, movesStr) => {
  const stacks = getInitialStacks(stacksStr);

  movesStr.split("\n").forEach((str) => {
    const match =
      str.match(/move (?<amount>\d+) from (?<from>\d+) to (?<to>\d+)/) || [];

    const amount = parseInt(match.groups.amount, 10);
    const from = parseInt(match.groups.from, 10);
    const to = parseInt(match.groups.to, 10);

    performMove2(amount, stacks[from - 1], stacks[to - 1]); // zero-index
  });

  return stacks;
};

console.log(
  processStacks2(stacksStr, movesStr).reduce(
    (result, stack) => (result += stack[stack.length - 1]),
    ""
  )
);
