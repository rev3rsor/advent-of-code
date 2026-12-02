const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const lines = contents.split("\n");

const createGraph = (lines) => {
  const graph = {};
  lines.forEach((line) => {
    const match = line.match(
      /Valve (?<valve>[A-Z]+) has flow rate=(?<flow>\d+); tunnels? leads? to valves? (?<valves>[A-Z]{2}(?:, [A-Z]{2})*)/
    );

    const valve = {
      flow: Number(match.groups.flow),
      valves: match.groups.valves.split(", "),
    };

    graph[match.groups.valve] = valve;
  });

  return graph;
};

const graph = createGraph(lines);

const nonZeroNodes = Object.entries(graph).filter(([, { flow }]) => flow !== 0);

const nodesByDistance = Object.fromEntries(
  nonZeroNodes.map(([valve, { valves }]) => {
    const entry = [];
    const checked = [valve];

    let checkDistance = 1;
    let pointsToCheck = valves;

    while (checked.length < Object.keys(graph).length) {
      checked.push(...pointsToCheck);
      const nodesAtDistance = pointsToCheck.filter(
        (_valve) => graph[_valve].flow !== 0
      );

      if (nodesAtDistance.length) {
        entry[checkDistance] = nodesAtDistance;
      }

      pointsToCheck = [
        ...new Set(pointsToCheck.flatMap((_valve) => graph[_valve].valves)),
      ].filter((_valve) => !checked.includes(_valve));

      checkDistance++;
    }

    return [valve, entry];
  })
);

// allow starting node as destination if it has non-zero flow
if (graph["AA"].flow) {
  nodesByDistance["AA"][0] = ["AA"];
} else {
  // add distance of all nodes relative to starting node
  const entry = [];
  const checked = ["AA"];

  let checkDistance = 1;
  let pointsToCheck = graph["AA"].valves;

  while (checked.length < Object.keys(graph).length) {
    checked.push(...pointsToCheck);
    const nodesAtDistance = pointsToCheck.filter(
      (_valve) => graph[_valve].flow !== 0
    );

    if (nodesAtDistance.length) {
      entry[checkDistance] = nodesAtDistance;
    }

    pointsToCheck = [
      ...new Set(pointsToCheck.flatMap((_valve) => graph[_valve].valves)),
    ].filter((_valve) => !checked.includes(_valve));

    checkDistance++;
  }

  nodesByDistance["AA"] = entry;
}

const nodesByDistanceObj = Object.fromEntries(
  Object.entries(nodesByDistance).map(([key, value]) => [
    key,
    value.flatMap((arr, idx) => arr.map((valve) => ({ valve, distance: idx }))),
  ])
);

const getMaxScore = (checked, currentPosition, remainingMinutes) => {
  const nextPossibleNodes = nodesByDistanceObj[currentPosition].filter(
    ({ valve, distance }) =>
      !checked.includes(valve) && remainingMinutes > distance + 1
  );

  if (!nextPossibleNodes.length) {
    return 0;
  }

  // if (nextPossibleNodes.length === 1) {
  //   return (
  //     graph[nextPossibleNodes[0].valve].flow *
  //     (remainingMinutes - nextPossibleNodes[0].distance - 1)
  //   );
  // }

  return Math.max(
    ...nextPossibleNodes.map(
      ({ valve, distance }) =>
        graph[valve].flow * (remainingMinutes - distance - 1) +
        getMaxScore([...checked, valve], valve, remainingMinutes - distance - 1)
    )
  );
};

const now = performance.now();

console.log(getMaxScore([], "AA", 30));

console.log(performance.now() - now);

// part 2

const states = [];

const getMaxScore2 = (
  checked,
  remainingMinutes,
  state1,
  state2
  // each state can be either { position: node } or { destination: node, distance: number }
) => {
  // verify whether we've checked this state before?
  // const state = `${JSON.stringify(
  //   checked
  // )} ${remainingMinutes} ${JSON.stringify(state1)} ${JSON.stringify(state2)}`;

  // if (states.includes(state)) {
  //   console.log(state);
  // }
  // states.push(state);

  if (remainingMinutes <= 0) {
    return 0;
  }

  const getReachableValves = (position) =>
    nodesByDistanceObj[position].filter(
      ({ valve, distance }) =>
        !checked.includes(valve) && remainingMinutes > distance + 1
    );

  if (state1.position && state2.position) {
    const reachableValves1 = getReachableValves(state1.position);
    const reachableValves2 = getReachableValves(state2.position);

    if (reachableValves1.length === 0 && reachableValves2.length === 0) {
      return 0;
    }

    if (reachableValves1.length === 0) {
      return Math.max(
        ...reachableValves2.map(
          ({ valve, distance }) =>
            graph[valve].flow * (remainingMinutes - distance - 1) +
            getMaxScore2(
              [...checked, valve],
              remainingMinutes - distance - 1,
              { position: state1.position },
              { position: valve }
            )
        )
      );
    }

    if (reachableValves2.length === 0) {
      return Math.max(
        ...reachableValves1.map(
          ({ valve, distance }) =>
            graph[valve].flow * (remainingMinutes - distance - 1) +
            getMaxScore2(
              [...checked, valve],
              remainingMinutes - distance - 1,
              { position: valve },
              { position: state2.position }
            )
        )
      );
    }

    if (
      reachableValves1.length === 1 &&
      reachableValves2.length === 1 &&
      reachableValves1[0].valve === reachableValves2[0].valve
    ) {
      return (
        graph[reachableValves1[0].valve].flow *
        (remainingMinutes -
          Math.min(reachableValves1[0].distance, reachableValves2[0].distance) -
          1)
      );
    }

    // get all pairs of possible destinations
    const destinationPairs = reachableValves1.flatMap((node1) =>
      reachableValves2
        .filter(({ valve }) => valve !== node1.valve)
        .map((node2) => [node1, node2])
    );

    return Math.max(
      ...destinationPairs.map(
        ([node1, node2]) =>
          graph[node1.valve].flow * (remainingMinutes - node1.distance - 1) +
          graph[node2.valve].flow * (remainingMinutes - node2.distance - 1) +
          getMaxScore2(
            [...checked, node1.valve, node2.valve],
            remainingMinutes - Math.min(node1.distance, node2.distance) - 1,
            Math.min(node1.distance, node2.distance) === node1.distance
              ? { position: node1.valve }
              : {
                  destination: node1.valve,
                  distance: node1.distance - node2.distance - 1,
                },
            Math.min(node1.distance, node2.distance) === node2.distance
              ? { position: node2.valve }
              : {
                  destination: node2.valve,
                  distance: node2.distance - node1.distance - 1,
                }
          )
      )
    );
  }

  if (state1.destination) {
    const reachableValves2 = getReachableValves(state2.position);

    if (reachableValves2.length === 0) {
      return getMaxScore2(
        checked,
        remainingMinutes - state1.distance - 1,
        { position: state1.destination },
        { position: state2.position }
      );
    }

    return Math.max(
      ...reachableValves2.map(
        ({ valve: valve2, distance: distance2 }) =>
          graph[valve2].flow * (remainingMinutes - distance2 - 1) +
          getMaxScore2(
            [...checked, valve2],
            remainingMinutes - Math.min(distance2, state1.distance) - 1,
            Math.min(state1.distance, distance2) === state1.distance
              ? { position: state1.destination }
              : {
                  destination: state1.destination,
                  distance: state1.distance - distance2 - 1,
                },
            Math.min(state1.distance, distance2) === distance2
              ? { position: valve2 }
              : {
                  destination: valve2,
                  distance: distance2 - state1.distance - 1,
                }
          )
      )
    );
  }

  if (state2.destination) {
    const reachableValves1 = getReachableValves(state1.position);

    if (reachableValves1.length === 0) {
      return getMaxScore2(
        checked,
        remainingMinutes - state2.distance - 1,
        { position: state1.position },
        { position: state2.destination }
      );
    }

    return Math.max(
      ...reachableValves1.map(
        ({ valve: valve1, distance: distance1 }) =>
          graph[valve1].flow * (remainingMinutes - distance1 - 1) +
          getMaxScore2(
            [...checked, valve1],
            remainingMinutes - Math.min(distance1, state2.distance) - 1,
            Math.min(state2.distance, distance1) === distance1
              ? { position: valve1 }
              : {
                  destination: valve1,
                  distance: distance1 - state2.distance - 1,
                },
            Math.min(state2.distance, distance1) === state2.distance
              ? { position: state2.destination }
              : {
                  destination: state2.destination,
                  distance: state2.distance - distance1 - 1,
                }
          )
      )
    );
  }
};

/*
const getMaxScore2 = (
  checked,
  remainingMinutes,
  { destination1, position1, destination2, position2 }
) => {
  if (remainingMinutes <= 0) {
    return 0;
  }

  const getReachableValves = (position) =>
    nodesByDistance[position]
      .flatMap((reachable, idx) =>
        reachable.map((valve) => ({ valve, distance: idx }))
      )
      .filter(
        ({ valve, distance }) =>
          !checked.includes(valve) && remainingMinutes > distance + 1
      );

  const getNextIteration = (p1, p2) => {
    const closerPossibility = p1.distance < p2.distance ? p1 : p2;

    const score =
      p1.distance === p2.distance
        ? (graph[p1.valve].flow + graph[p2.valve].flow) *
          (remainingMinutes - p1.distance - 1)
        : graph[closerPossibility.valve].flow *
          (remainingMinutes - closerPossibility.distance - 1);

    return (
      score +
      getMaxScore2(
        [...checked, p1.valve, p2.valve],
        remainingMinutes - Math.min(p1.distance, p2.distance) - 1,
        {
          ...(p1.distance > p2.distance
            ? {
                destination1: {
                  valve: p1.valve,
                  distance: p1.distance - p2.distance - 1,
                },
              }
            : { position1: p1.valve }),
          ...(p2.distance > p1.distance
            ? {
                destination2: {
                  valve: p2.valve,
                  distance: p2.distance - p1.distance - 1,
                },
              }
            : { position2: p2.valve }),
        }
      )
    );
  };

  if (position1 && position2) {
    const possibilities1 = getReachableValves(position1);
    const possibilities2 = getReachableValves(position2);

    if (possibilities1.length === 0 && possibilities2.length === 0) {
      return 0;
    }

    if (possibilities1.length === 0) {
      return Math.max(
        ...possibilities2.map(
          ({ valve, distance }) =>
            graph[valve].flow * (remainingMinutes - distance - 1) +
            getMaxScore2([...checked, valve], remainingMinutes - distance - 1, {
              position1,
              position2: valve,
            })
        )
      );
    }

    if (possibilities2.length === 0) {
      return Math.max(
        ...possibilities1.map(
          ({ valve, distance }) =>
            graph[valve].flow * (remainingMinutes - distance - 1) +
            getMaxScore2([...checked, valve], remainingMinutes - distance - 1, {
              position1: valve,
              position2,
            })
        )
      );
    }

    if (
      possibilities1.length === 1 &&
      possibilities2.length === 1 &&
      possibilities1[0].valve === possibilities2[0].valve
    ) {
      return (
        graph[possibilities1[0].valve].flow *
        (remainingMinutes -
          Math.min(possibilities1[0].distance, possibilities2[0].distance) -
          1)
      );
    }

    const possibilities = possibilities1
      .flatMap((p1) => possibilities2.map((p2) => [p1, p2]))
      .filter(([p1, p2]) => p1.valve !== p2.valve);

    return Math.max(
      ...possibilities.map(([p1, p2]) => getNextIteration(p1, p2)),
      getMaxScore(checked, position1, remainingMinutes),
      getMaxScore(checked, position2, remainingMinutes)
    );
  }

  if (position1) {
    const possibilities1 = getReachableValves(position1);

    return Math.max(
      ...possibilities1.map((p1) => getNextIteration(p1, destination2)),
      getMaxScore(checked, position1, remainingMinutes)
    );
  }

  if (position2) {
    const possibilities2 = getReachableValves(position2);

    return Math.max(
      ...possibilities2.map((p2) => getNextIteration(destination1, p2)),
      getMaxScore(checked, position2, remainingMinutes)
    );
  }
};
*/

const now2 = performance.now();

console.log(getMaxScore2([], 26, { position: "AA" }, { position: "AA" }));

console.log(performance.now() - now2);

// for (let i = 2; i < 27; i++) {
//   const now = performance.now();
//   console.log(
//     i,
//     getMaxScore2([], i, { position: "AA" }, { position: "AA" }),
//     performance.now() - now
//   );
// }

/*
2 0 0.10095799999999855
3 0 0.0033340000000023906
4 9 0.08937500000000398
5 23 0.18720800000000537
6 44 0.14475000000000193
7 77 0.40433399999999864
8 123 0.37787499999999596
9 181 1.0701660000000004
10 249 1.8497500000000002
11 319 3.3707920000000016
12 409 5.309834000000009
13 525 11.648666000000006
14 644 19.596542
15 763 36.276792
16 882 70.24950000000001
17 1018 137.97179200000002
18 1154 262.65587500000004
19 1290 482.2464590000001
20 1439 937.2209580000001
21 1594 1684.6561249999997
22 1753 3076.144542
23 1916 5532.630459
24 2081 10410.41025
25 2250 18169.204334000002
26 2422 30024.268916999994
*/
