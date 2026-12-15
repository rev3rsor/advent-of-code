import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const regex =
    /^acc = ((acc \+ (?<add>-?\d+))|(?<sub>-?\d+) - acc)(?: if acc (?<op>[<>]) (?<compare>-?\d+))?$/;

  let acc = 2026;

  input.split("\n").forEach((line) => {
    const match = line.match(regex)! as RegExpMatchArray & {
      groups: {
        add?: string;
        sub?: string;
        op?: string;
        compare?: string;
      };
    };

    let condition = false;

    if (!match.groups.op) {
      condition = true;
    } else {
      const compare = Number(match.groups.compare);

      if (match.groups.op === ">") {
        condition = acc > compare;
      } else {
        condition = acc < compare;
      }
    }

    if (condition) {
      if (match.groups.add) {
        acc = acc + Number(match.groups.add);
      } else if (match.groups.sub) {
        acc = Number(match.groups.sub) - acc;
      }
    }
  });

  return acc;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const regex =
    /^acc = ((acc \+ (?<add>-?\d+))|(?<sub>-?\d+) - acc)(?: if acc (?<op>[<>]) (?<compare>-?\d+))?$/;

  // let targets = new Set([2026]);
  let targets = [2026];

  input
    .split("\n")
    .reverse()
    .forEach((line, idx) => {
      console.log(idx, targets.length);
      // const newTargets = new Set<number>();
      const newTargets: number[] = [];

      const match = line.match(regex)! as RegExpMatchArray & {
        groups: {
          add?: string;
          sub?: string;
          op?: string;
          compare?: string;
        };
      };

      targets.forEach((target) => {
        // always a potential target - instruction without the condition

        if (match.groups.add) {
          const addTarget = target - Number(match.groups.add);

          if (
            !match.groups.op ||
            (match.groups.op === "<" &&
              addTarget < Number(match.groups.compare)) ||
            (match.groups.op === ">" &&
              addTarget > Number(match.groups.compare))
          ) {
            // newTargets.add(addTarget);
            if (!newTargets.includes(addTarget)) newTargets.push(addTarget);
          }
        } else if (match.groups.sub) {
          const subTarget = Number(match.groups.sub) - target;

          if (
            !match.groups.op ||
            (match.groups.op === "<" &&
              subTarget < Number(match.groups.compare)) ||
            (match.groups.op === ">" &&
              subTarget > Number(match.groups.compare))
          ) {
            // newTargets.add(subTarget);
            if (!newTargets.includes(subTarget)) newTargets.push(subTarget);
          }
        }

        if (
          (match.groups.op === "<" && target >= Number(match.groups.compare)) ||
          (match.groups.op === ">" && target <= Number(match.groups.compare))
        ) {
          // newTargets.add(target);
          if (!newTargets.includes(target)) newTargets.push(target);
        }
      });

      targets = newTargets;
    });

  return targets.length;
};

run({
  part1: {
    tests: [
      {
        input: `acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359`,
        expected: 3545,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359`,
        expected: 40,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
