const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const instructions = contents.split("\n").sort((a, b) => {
  if (/\d$/.test(a)) {
    return -1;
  }

  return 1;
});

instructions.push(
  ...instructions.splice(
    instructions.findIndex((str) => str.startsWith("root")),
    1
  )
);

const sortedInstructions = [];
let remainingInstructions = [...instructions];

while (sortedInstructions.length < instructions.length) {
  [...remainingInstructions].forEach((instruction) => {
    if (/\d$/.test(instruction)) {
      remainingInstructions.splice(
        remainingInstructions.indexOf(instruction),
        1
      );
      sortedInstructions.push(instruction);
    } else {
      const [, monkey1, sign, monkey2] = instruction.match(
        /([a-z]{4}) ([+\-*/]) ([a-z]{4})/
      );

      if (
        sortedInstructions.some((str) => str.startsWith(monkey1)) &&
        sortedInstructions.some((str) => str.startsWith(monkey2))
      ) {
        remainingInstructions.splice(
          remainingInstructions.indexOf(instruction),
          1
        );
        sortedInstructions.push(instruction);
      }
    }
  });
}

const monkeys = {};

sortedInstructions.forEach((instruction) => {
  const [monkey, value] = instruction.split(": ");
  if (/\d+/.test(value)) {
    monkeys[monkey] = Number(value);
  } else {
    const [, monkey1, sign, monkey2] = instruction.match(
      /([a-z]{4}) ([+\-*/]) ([a-z]{4})/
    );

    monkeys[monkey] = new Function("a", "b", `return a ${sign} b`)(
      monkeys[monkey1],
      monkeys[monkey2]
    );
  }
});

console.log(monkeys.root);

// part 2

const newInstructions = instructions.filter((str) => !str.startsWith("humn"));

const newSortedInstructions = [];
let remainingInstructions2 = [...newInstructions];

let previousLength = remainingInstructions2.length;

// first do instructions that are fully defined
checkInstructions: while (true) {
  const clonedInstructions = [...remainingInstructions2];

  for (let i = 0; i < clonedInstructions.length; i++) {
    if (clonedInstructions[i].includes("root")) {
      continue;
    }

    if (/\d$/.test(clonedInstructions[i])) {
      remainingInstructions2.splice(
        remainingInstructions2.indexOf(clonedInstructions[i]),
        1
      );
      newSortedInstructions.push(clonedInstructions[i]);
    } else {
      const [, monkey1, sign, monkey2] = clonedInstructions[i].match(
        /([a-z]{4}) ([+\-*/]) ([a-z]{4})/
      );

      if (
        newSortedInstructions.some((str) => str.startsWith(monkey1)) &&
        newSortedInstructions.some((str) => str.startsWith(monkey2))
      ) {
        remainingInstructions2.splice(
          remainingInstructions2.indexOf(clonedInstructions[i]),
          1
        );
        newSortedInstructions.push(clonedInstructions[i]);
      }
    }
  }

  if (remainingInstructions2.length === previousLength) {
    newSortedInstructions.push(
      ...remainingInstructions2.splice(
        remainingInstructions2.findIndex((str) => str.startsWith("root"))
      )
    );

    break checkInstructions;
  }

  previousLength = remainingInstructions2.length;
}

const newMonkeys = {};

let rootInstruction;

newSortedInstructions.forEach((instruction) => {
  const [monkey, value] = instruction.split(": ");
  if (monkey === "root") {
    rootInstruction = instruction;
    return;
  }

  if (/\d+/.test(value)) {
    newMonkeys[monkey] = Number(value);
  } else {
    const [, monkey1, sign, monkey2] = instruction.match(
      /([a-z]{4}) ([+\-*/]) ([a-z]{4})/
    );

    newMonkeys[monkey] = new Function("a", "b", `return a ${sign} b`)(
      newMonkeys[monkey1],
      newMonkeys[monkey2]
    );
  }
});

let nextInstruction = rootInstruction;

while (!newMonkeys.humn) {
  const [monkey, value] = nextInstruction.split(": ");
  const [, monkey1, sign, monkey2] = value.match(
    /([a-z]{4}) ([+\-*/]) ([a-z]{4})/
  );

  let unknownMonkey;

  if (monkey === "root") {
    if (!(monkey1 in newMonkeys)) {
      unknownMonkey = monkey1;
      newMonkeys[monkey1] = newMonkeys[monkey2];
    } else {
      unknownMonkey = monkey2;
      newMonkeys[monkey2] = newMonkeys[monkey1];
    }
  } else {
    if (!(monkey1 in newMonkeys)) {
      unknownMonkey = monkey1;
      switch (sign) {
        case "+": {
          newMonkeys[monkey1] = newMonkeys[monkey] - newMonkeys[monkey2];
          break;
        }
        case "-": {
          newMonkeys[monkey1] = newMonkeys[monkey] + newMonkeys[monkey2];
          break;
        }
        case "*": {
          newMonkeys[monkey1] = newMonkeys[monkey] / newMonkeys[monkey2];
          break;
        }
        case "/": {
          newMonkeys[monkey1] = newMonkeys[monkey] * newMonkeys[monkey2];
          break;
        }
      }
    } else if (!(monkey2 in newMonkeys)) {
      unknownMonkey = monkey2;
      switch (sign) {
        case "+": {
          newMonkeys[monkey2] = newMonkeys[monkey] - newMonkeys[monkey1];
          break;
        }
        case "-": {
          newMonkeys[monkey2] = newMonkeys[monkey1] - newMonkeys[monkey];
          break;
        }
        case "*": {
          newMonkeys[monkey2] = newMonkeys[monkey] / newMonkeys[monkey1];
          break;
        }
        case "/": {
          newMonkeys[monkey2] = newMonkeys[monkey1] / newMonkeys[monkey];
          break;
        }
      }
    }
  }

  nextInstruction = remainingInstructions2.find((str) =>
    str.startsWith(unknownMonkey)
  );
}

console.log(newMonkeys.humn);
