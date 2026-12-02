const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const cycles = [20, 60, 100, 140, 180, 220];

let total = 0;
let register = 1;
let cycle = 0;
const instructions = contents.split("\n");

while (cycles.length) {
  const instruction = instructions.shift();

  const match = instruction.match(/addx (.+)/);
  cycle += match ? 2 : 1;
  if (cycle >= cycles[0]) {
    total += register * cycles[0];
    cycles.shift();
  }
  register += Number(match?.[1] || 0);
}

console.log(total);

// part 2

register = 1;
let nextRegisterValue = register;
cycle = 0;
const instructions2 = contents.split("\n");
let output = "";

const drawAndIncrement = () => {
  output += Math.abs(cycle - register) <= 1 ? "#" : ".";
  cycle = cycle + 1;
  if (cycle >= 40) {
    output += "\n";
    cycle = cycle % 40;
  }
};

while (instructions2.length) {
  register = nextRegisterValue;
  const instruction = instructions2.shift();

  const match = instruction.match(/addx (.+)/);
  if (match) {
    nextRegisterValue += Number(match[1]);
    drawAndIncrement();
    drawAndIncrement();
  } else {
    drawAndIncrement();
  }
}

console.log(output);
