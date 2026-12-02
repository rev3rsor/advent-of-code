import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput
    .split("\n")
    .map((line) => line.split("-").sort())
    .sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]));

const part1 = (rawInput: string) => {
  const pairs = parseInput(rawInput);

  const network: { [key: string]: string[] } = {};

  pairs.forEach(([pair1, pair2]) => {
    if (!(pair1 in network)) {
      network[pair1] = [];
    }

    network[pair1].push(pair2);

    if (!(pair2 in network)) {
      network[pair2] = [];
    }

    network[pair2].push(pair1);
  });

  const groups: string[] = [];

  Object.entries(network).forEach(([node, connections]) => {
    connections.forEach((connection) => {
      connections
        .filter((_c) => _c !== connection)
        .forEach((_connection) => {
          if (network[_connection].includes(connection)) {
            const triplet = [node, connection, _connection].sort().join(",");
            if (!groups.includes(triplet)) {
              groups.push(triplet);
            }
          }
        });
    });
  });

  return groups.filter((group) =>
    group.split(",").some((elm) => elm.startsWith("t"))
  ).length;
};

const part2 = (rawInput: string) => {
  const pairs = parseInput(rawInput);

  const groups: string[][] = [];

  pairs.forEach(([pair1, pair2]) => {
    const matchingGroups = groups.filter(
      (group) => group.includes(pair1) !== group.includes(pair2) // xor
    );

    if (matchingGroups.length === 0) {
      groups.push([pair1, pair2]);
    } else {
      matchingGroups.forEach((group) => {
        const matchingPair = group.includes(pair1) ? pair1 : pair2;
        const nonMatchingPair = matchingPair === pair1 ? pair2 : pair1;

        const otherNodes = group.filter((node) => node !== matchingPair);
        if (
          otherNodes.every((node) =>
            groups.some(
              (group) => group.includes(node) && group.includes(nonMatchingPair)
            )
          )
        ) {
          console.log(group, pair1, pair2);
          group.push(nonMatchingPair);
        } else {
          groups.push([pair1, pair2]);
        }
      });
    }
  });

  // const network: { [key: string]: string[] } = {};

  // pairs.forEach(([pair1, pair2]) => {
  //   if (!(pair1 in network)) {
  //     network[pair1] = [];
  //   }

  //   network[pair1].push(pair2);

  //   if (!(pair2 in network)) {
  //     network[pair2] = [];
  //   }

  //   network[pair2].push(pair1);
  // });

  console.log(groups);

  return groups
    .sort((groupA, groupB) => groupB.length - groupA.length)
    .sort()
    .join(",");
};

run({
  part1: {
    tests: [
      {
        input: `kh-tc
qp-kh
de-cg
ka-co
yn-aq
qp-ub
cg-tb
vc-aq
tb-ka
wh-tc
yn-cg
kh-ub
ta-co
de-co
tc-td
tb-wq
wh-td
ta-ka
td-qp
aq-cg
wq-ub
ub-vc
de-ta
wq-aq
wq-vc
wh-yn
ka-de
kh-ta
co-tc
wh-qp
tb-vc
td-yn`,
        expected: 7,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `kh-tc
qp-kh
de-cg
ka-co
yn-aq
qp-ub
cg-tb
vc-aq
tb-ka
wh-tc
yn-cg
kh-ub
ta-co
de-co
tc-td
tb-wq
wh-td
ta-ka
td-qp
aq-cg
wq-ub
ub-vc
de-ta
wq-aq
wq-vc
wh-yn
ka-de
kh-ta
co-tc
wh-qp
tb-vc
td-yn`,
        expected: "co,de,ka,ta",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: true,
});
