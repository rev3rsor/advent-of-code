const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const monkeysRaw = contents.split("\n\n");

const monkeys = monkeysRaw.map((str) => {
  const [, items, operation, test, ifTrue, ifFalse] = str.split("\n");

  return {
    items: JSON.parse(`[${items.trim().replace("Starting items: ", "")}]`),
    operation: new Function(
      "old",
      `return ${operation.trim().replace("Operation: new = ", "")}`
    ),
    divisor: Number(test.match(/\d+/)),
    ifTrue: Number(ifTrue.match(/\d+/)),
    ifFalse: Number(ifFalse.match(/\d+/)),
    inspected: 0,
  };
});

// assume all prime
const lowestCommonMultiple = Object.values(monkeys)
  .map((monkey) => monkey.divisor)
  .reduce((acc, val) => acc * val, 1);

const runRound = () => {
  monkeys.forEach((monkey) => {
    monkey.items.forEach((item) => {
      // const newLevel = Math.floor(monkey.operation(item) / 3);
      const newLevel = monkey.operation(item) % lowestCommonMultiple;
      if (newLevel % monkey.divisor === 0) {
        monkeys[monkey.ifTrue].items.push(newLevel);
      } else {
        monkeys[monkey.ifFalse].items.push(newLevel);
      }
      monkey.inspected++;
    });

    monkey.items = [];
  });
};

// const NUM_ROUNDS = 20;
const NUM_ROUNDS = 10000;

for (let i = 0; i < NUM_ROUNDS; i++) {
  runRound();
}

console.log(
  Object.values(monkeys)
    .map((monkey) => monkey.inspected)
    .sort((a, b) => b - a)
    .slice(0, 2)
    .reduce((acc, val) => acc * val, 1)
);
