import run from "aocrunner";

const parseInput = (rawInput: string) => {
  const [valuesRaw, gatesRaw] = rawInput.split("\n\n");

  return {
    values: Object.fromEntries(
      valuesRaw.split("\n").map((line) => {
        const match = line.match(/(\w+): (0|1)/)!;

        return [match[1], Number(match[2])];
      })
    ),
    gates: Object.fromEntries(
      gatesRaw.split("\n").map((line) => {
        const match = line.match(/(\w+) (AND|OR|XOR) (\w+) -> (\w+)/)!;

        return [
          match[4],
          [
            (arg1: number, arg2: number): number => {
              switch (match[2]) {
                case "AND":
                  return arg1 & arg2;
                case "OR":
                  return arg1 | arg2;
                case "XOR":
                  return arg1 ^ arg2;
                default:
                  return 0;
              }
            },
            match[1],
            match[3],
          ] as [
            ((arg1: number, args2: number) => number) | number,
            string,
            string
          ],
        ];
      })
    ),
  };
};

const part1 = (rawInput: string) => {
  const { values, gates } = parseInput(rawInput);

  const gateKeys = Object.keys(gates);

  let index = 0;
  let zGates = Object.entries(gates).filter(([gate]) => gate.startsWith("z"));

  while (!zGates.every(([, value]) => typeof value[0] === "number")) {
    const gateKey = gateKeys[index];

    const [value, key1, key2] = gates[gateKey];

    if (
      typeof value === "function" &&
      (typeof gates[key1]?.[0] === "number" || key1 in values) &&
      (typeof gates[key2]?.[0] === "number" || key2 in values)
    ) {
      gates[gateKey][0] = value(
        typeof gates[key1]?.[0] === "number" ? gates[key1][0] : values[key1],
        typeof gates[key2]?.[0] === "number" ? gates[key2][0] : values[key2]
      );
    }

    index++;

    if (index >= gateKeys.length) {
      index = 0;
      zGates = Object.entries(gates).filter(([gate]) => gate.startsWith("z"));
    }
  }

  return parseInt(
    zGates
      .sort(([gateA], [gateB]) => gateB.localeCompare(gateA))
      .map(([, [value]]) => value)
      .join(""),
    2
  );
};

const parseInput2 = (rawInput: string) => {
  const [valuesRaw, gatesRaw] = rawInput.split("\n\n");

  return {
    values: Object.fromEntries(
      valuesRaw.split("\n").map((line) => {
        const match = line.match(/(\w+): (0|1)/)!;

        return [match[1], Number(match[2])];
      })
    ),
    gates: Object.fromEntries(
      gatesRaw.split("\n").map((line) => {
        const match = line.match(/(\w+) (AND|OR|XOR) (\w+) -> (\w+)/)!;

        return [match[4], [match[1], match[2], match[3]]];
      })
    ),
  };
};

const logicGates = ["AND", "OR", "XOR"];

const part2 = (rawInput: string) => {
  const { values, gates } = parseInput2(rawInput);

  const gateKeys = Object.keys(gates);

  let index = 0;
  let zGates = Object.entries(gates).filter(([gate]) => gate.startsWith("z"));

  while (
    !zGates.every(([, value]) =>
      value.every(
        (elm) =>
          elm.startsWith("x") || elm.startsWith("y") || logicGates.includes(elm)
      )
    )
  ) {
    const gateKey = gateKeys[index];

    const params = gates[gateKey];

    [...params].forEach((param) => {
      if (
        !logicGates.includes(param) &&
        !(param.startsWith("x") || param.startsWith("y")) &&
        gates[param].every(
          (elm) =>
            elm.startsWith("x") ||
            elm.startsWith("y") ||
            logicGates.includes(elm)
        )
      ) {
        params.splice(params.indexOf(param), 1, ...gates[param]);
      }
    });

    index++;

    if (index >= gateKeys.length) {
      index = 0;
      zGates = Object.entries(gates).filter(([gate]) => gate.startsWith("z"));
    }
  }

  console.log(Object.fromEntries(zGates));

  return;
};

run({
  part1: {
    tests: [
      {
        input: `x00: 1
x01: 1
x02: 1
y00: 0
y01: 1
y02: 0

x00 AND y00 -> z00
x01 XOR y01 -> z01
x02 OR y02 -> z02`,
        expected: 4,
      },
      {
        input: `x00: 1
x01: 0
x02: 1
x03: 1
x04: 0
y00: 1
y01: 1
y02: 1
y03: 1
y04: 1

ntg XOR fgs -> mjb
y02 OR x01 -> tnw
kwq OR kpj -> z05
x00 OR x03 -> fst
tgd XOR rvg -> z01
vdt OR tnw -> bfw
bfw AND frj -> z10
ffh OR nrd -> bqk
y00 AND y03 -> djm
y03 OR y00 -> psh
bqk OR frj -> z08
tnw OR fst -> frj
gnj AND tgd -> z11
bfw XOR mjb -> z00
x03 OR x00 -> vdt
gnj AND wpb -> z02
x04 AND y00 -> kjc
djm OR pbm -> qhw
nrd AND vdt -> hwm
kjc AND fst -> rvg
y04 OR y02 -> fgs
y01 AND x02 -> pbm
ntg OR kjc -> kwq
psh XOR fgs -> tgd
qhw XOR tgd -> z09
pbm OR djm -> kpj
x03 XOR y03 -> ffh
x00 XOR y04 -> ntg
bfw OR bqk -> z06
nrd XOR fgs -> wpb
frj XOR qhw -> z04
bqk OR frj -> z07
y03 OR x01 -> nrd
hwm AND bqk -> z03
tgd XOR rvg -> z12
tnw OR pbm -> gnj`,
        expected: 2024,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `x00: 0
x01: 1
x02: 0
x03: 1
x04: 0
x05: 1
y00: 0
y01: 0
y02: 1
y03: 1
y04: 0
y05: 1

x00 AND y00 -> z05
x01 AND y01 -> z02
x02 AND y02 -> z01
x03 AND y03 -> z03
x04 AND y04 -> z04
x05 AND y05 -> z00`,
        expected: "",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: true,
});
