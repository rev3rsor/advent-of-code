import run from "aocrunner";

const parseInput = (rawInput: string) => {
  const [registersRaw, programRaw] = rawInput.split("\n\n");

  const registers = registersRaw
    .split("\n")
    .map((str) => Number(str.match(/: (\d+)/)![1]));

  const program = programRaw.replace("Program: ", "").split(",").map(Number);

  return [registers, program];
};

const part1 = (rawInput: string) => {
  const [registers, program] = parseInput(rawInput);

  let pointer = 0;
  const output: number[] = [];

  while (Number.isInteger(program[pointer])) {
    const instruction = program[pointer];
    const literalOperand = program[pointer + 1];

    const comboOperand = (() => {
      switch (literalOperand) {
        case 4:
          return registers[0];
        case 5:
          return registers[1];
        case 6:
          return registers[2];
        default:
          return literalOperand;
      }
    })();

    let stopIncrement = false;

    switch (instruction) {
      case 0: {
        registers[0] = Math.floor(registers[0] / 2 ** comboOperand);
        break;
      }
      case 1: {
        registers[1] = registers[1] ^ literalOperand;
        break;
      }
      case 2: {
        registers[1] = comboOperand % 8;
        break;
      }
      case 3: {
        if (registers[0] !== 0) {
          stopIncrement = true;
          pointer = literalOperand;
        }
        break;
      }
      case 4: {
        registers[1] = registers[1] ^ registers[2];
        break;
      }
      case 5: {
        output.push(comboOperand % 8);
        break;
      }
      case 6: {
        registers[1] = Math.floor(registers[0] / 2 ** comboOperand);
        break;
      }
      case 7: {
        registers[2] = Math.floor(registers[0] / 2 ** comboOperand);
        break;
      }
    }

    console.log(
      `${instruction},${literalOperand}`,
      registers,
      output.join(",")
    );

    if (!stopIncrement) {
      pointer += 2;
    }
  }

  return output.join(",");
};

const part2 = (rawInput: string) => {
  const [registers, program] = parseInput(rawInput);

  const requiredRegisters: (number | undefined)[] = [, ,];

  let isEnd = true;
  let pointer = program[program.length - 2];
  let requiredOutput = program[program.length - 1];

  while (Number.isInteger(requiredOutput) && pointer !== 0) {
    const instruction = program[pointer];
    const literalOperand = program[pointer + 1];

    switch (instruction) {
      case 0: {
      }
      case 1: {
      }
      case 2: {
      }
      case 3: {
        if (isEnd) {
          requiredRegisters[0] = 0;
          pointer -= 2;
        }
      }
      case 4: {
      }
      case 5: {
        if (literalOperand === 4) {
        }
      }
      case 6: {
      }
      case 7: {
      }
    }
  }

  return;
};

run({
  part1: {
    tests: [
      {
        input: `Register A: 729
Register B: 0
Register C: 0

Program: 0,1,5,4,3,0`,
        expected: "4,6,3,5,6,3,5,2,1,0",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `Register A: 2024
Register B: 0
Register C: 0

Program: 0,3,5,4,3,0`,
        expected: 117440,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});

/*
0,1 [ 364, 0, 0 ] 
5,4 [ 364, 0, 0 ] 4
3,0 [ 364, 0, 0 ] 4
0,1 [ 182, 0, 0 ] 4
5,4 [ 182, 0, 0 ] 4,6
3,0 [ 182, 0, 0 ] 4,6
0,1 [ 91, 0, 0 ] 4,6
5,4 [ 91, 0, 0 ] 4,6,3
3,0 [ 91, 0, 0 ] 4,6,3
0,1 [ 45, 0, 0 ] 4,6,3
5,4 [ 45, 0, 0 ] 4,6,3,5
3,0 [ 45, 0, 0 ] 4,6,3,5
0,1 [ 22, 0, 0 ] 4,6,3,5
5,4 [ 22, 0, 0 ] 4,6,3,5,6
3,0 [ 22, 0, 0 ] 4,6,3,5,6
0,1 [ 11, 0, 0 ] 4,6,3,5,6
5,4 [ 11, 0, 0 ] 4,6,3,5,6,3
3,0 [ 11, 0, 0 ] 4,6,3,5,6,3
0,1 [ 5, 0, 0 ] 4,6,3,5,6,3
5,4 [ 5, 0, 0 ] 4,6,3,5,6,3,5
3,0 [ 5, 0, 0 ] 4,6,3,5,6,3,5
0,1 [ 2, 0, 0 ] 4,6,3,5,6,3,5
5,4 [ 2, 0, 0 ] 4,6,3,5,6,3,5,2
3,0 [ 2, 0, 0 ] 4,6,3,5,6,3,5,2
0,1 [ 1, 0, 0 ] 4,6,3,5,6,3,5,2
5,4 [ 1, 0, 0 ] 4,6,3,5,6,3,5,2,1
3,0 [ 1, 0, 0 ] 4,6,3,5,6,3,5,2,1
0,1 [ 0, 0, 0 ] 4,6,3,5,6,3,5,2,1
5,4 [ 0, 0, 0 ] 4,6,3,5,6,3,5,2,1,0
3,0 [ 0, 0, 0 ] 4,6,3,5,6,3,5,2,1,0
*/

/*
0   2   4
0,3,5,4,3,0

4 0,?,?
2 0,?,? - 0
0 [1-7],?,? - 0 // a // 8 = 0
4 [1-7],?,? - 0
2 3,?,? - 3,0 // a % 8 = 3
0 [24-31],?,? - 3,0 // a // 8 = 3
4 [24-31],?,? - 0
2 28,0,0 - 4,3,0

*/

/*
0   2   4   6   8   10  12  14
2,4,1,1,7,5,4,4,1,4,0,3,5,5,3,0

0: 2,4: write A % 8 to B
2: 1,1: write B ^ 1 to B
4: 7,5: write A // (2 ** B) to C
6: 4,4: write B ^ C to B
8: 1,4: write B ^ 4 to B
10:0,3: write A // 8 to A
12:5,5: output B % 8
14:3,0: jump if A !== 0

        0
5,6,0   2
5,7,0   4
5,7,0   6
5,7,0   8
5,3,0   10
5,3,0   12 - pass
5,3,0   14

5,3,0   0
5,5,0   2
5,4,0   4
5,4,0   6
5,4,0   8
5,0,0   10
0,0,0   12 - pass
0,0,0   14
end

14 0,?,?
12 0,(5 or b^4),something -> b^4 must be 0 -> b must be 4
10 a,(5 or b^4), something -> 0,0,c
8 a,(1 or b), something -> 0,4,c
6 a,(a^1), something (a // 2 ** (a^1)) -> 0,4,0
4 a,(a^1),c -> 5,4,anything
2 [1-7],[1-7],? -> 5,5,c
0 [1-7],3,? -> 5,3,c
14 [1-7],3,? -> 5,3,c
12 [1-7],3,? - 3
10 

*/
