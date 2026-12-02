import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split("\n\n");

type SourceToDestinationMap = [number, number, number][];

const processDestinationMap = (source: number, map: SourceToDestinationMap) => {
  const match = map.find(
    ([, sourceStart, range]) =>
      source >= sourceStart && source < sourceStart + range,
  );

  if (match) {
    return source + match[0] - match[1];
  }

  return source;
};

const part1 = (rawInput: string) => {
  const [
    seedsRaw,
    soilMapRaw,
    fertilizerMapRaw,
    waterMapRaw,
    lightMapRaw,
    temperatureMapRaw,
    humidityMapRaw,
    locationMapRaw,
  ] = parseInput(rawInput);

  const seeds = seedsRaw.replace("seeds: ", "").split(" ").map(Number);

  const soilMap = soilMapRaw
    .replace("seed-to-soil map:\n", "")
    .split("\n")
    .map((line) => line.split(" ").map(Number) as [number, number, number]);

  const fertilizerMap = fertilizerMapRaw
    .replace("soil-to-fertilizer map:\n", "")
    .split("\n")
    .map((line) => line.split(" ").map(Number) as [number, number, number]);

  const waterMap = waterMapRaw
    .replace("fertilizer-to-water map:\n", "")
    .split("\n")
    .map((line) => line.split(" ").map(Number) as [number, number, number]);

  const lightMap = lightMapRaw
    .replace("water-to-light map:\n", "")
    .split("\n")
    .map((line) => line.split(" ").map(Number) as [number, number, number]);

  const temperatureMap = temperatureMapRaw
    .replace("light-to-temperature map:\n", "")
    .split("\n")
    .map((line) => line.split(" ").map(Number) as [number, number, number]);

  const humidityMap = humidityMapRaw
    .replace("temperature-to-humidity map:\n", "")
    .split("\n")
    .map((line) => line.split(" ").map(Number) as [number, number, number]);

  const locationMap = locationMapRaw
    .replace("humidity-to-location map:\n", "")
    .split("\n")
    .map((line) => line.split(" ").map(Number) as [number, number, number]);

  const locations = seeds.map((seed) => {
    const soil = processDestinationMap(seed, soilMap);

    const fertilizer = processDestinationMap(soil, fertilizerMap);

    const water = processDestinationMap(fertilizer, waterMap);

    const light = processDestinationMap(water, lightMap);

    const temperature = processDestinationMap(light, temperatureMap);

    const humidity = processDestinationMap(temperature, humidityMap);

    const location = processDestinationMap(humidity, locationMap);

    return location;
  });

  return Math.min(...locations);
};

const part2 = (rawInput: string) => {
  // const [
  //   seedsRaw,
  //   soilMapRaw,
  //   fertilizerMapRaw,
  //   waterMapRaw,
  //   lightMapRaw,
  //   temperatureMapRaw,
  //   humidityMapRaw,
  //   locationMapRaw,
  // ] = parseInput(rawInput);

  const [seedsRaw, ...mapsRaw] = parseInput(rawInput);

  const seedPairs = [
    ...seedsRaw.replace("seeds: ", "").matchAll(/\d+ \d+ /g),
  ].map((pair) => pair[0].trim().split(" ").map(Number));

  const maps = mapsRaw.map((str) => {
    const [, ...lines] = str.split("\n");
    return lines.map(
      (line) => line.split(" ").map(Number) as [number, number, number],
    );
  });

  // const soilMap = soilMapRaw
  //   .replace("seed-to-soil map:\n", "")
  //   .split("\n")
  //   .map((line) => line.split(" ").map(Number) as [number, number, number]);

  // const fertilizerMap = fertilizerMapRaw
  //   .replace("soil-to-fertilizer map:\n", "")
  //   .split("\n")
  //   .map((line) => line.split(" ").map(Number) as [number, number, number]);

  // const waterMap = waterMapRaw
  //   .replace("fertilizer-to-water map:\n", "")
  //   .split("\n")
  //   .map((line) => line.split(" ").map(Number) as [number, number, number]);

  // const lightMap = lightMapRaw
  //   .replace("water-to-light map:\n", "")
  //   .split("\n")
  //   .map((line) => line.split(" ").map(Number) as [number, number, number]);

  // const temperatureMap = temperatureMapRaw
  //   .replace("light-to-temperature map:\n", "")
  //   .split("\n")
  //   .map((line) => line.split(" ").map(Number) as [number, number, number]);

  // const humidityMap = humidityMapRaw
  //   .replace("temperature-to-humidity map:\n", "")
  //   .split("\n")
  //   .map((line) => line.split(" ").map(Number) as [number, number, number]);

  // const locationMap = locationMapRaw
  //   .replace("humidity-to-location map:\n", "")
  //   .split("\n")
  //   .map((line) => line.split(" ").map(Number) as [number, number, number]);

  const createSlices = () => {};

  let min = Infinity;

  seedPairs.forEach(([start, count]) => {
    for (let seed = 0; seed < count; seed++) {
      const soil = processDestinationMap(seed + start, soilMap);

      const fertilizer = processDestinationMap(soil, fertilizerMap);

      const water = processDestinationMap(fertilizer, waterMap);

      const light = processDestinationMap(water, lightMap);

      const temperature = processDestinationMap(light, temperatureMap);

      const humidity = processDestinationMap(temperature, humidityMap);

      const location = processDestinationMap(humidity, locationMap);

      if (location < min) {
        min = location;
      }
    }
  });

  return min;
};

run({
  part1: {
    tests: [
      {
        input: `seeds: 79 14 55 13

seed-to-soil map:
50 98 2
52 50 48

soil-to-fertilizer map:
0 15 37
37 52 2
39 0 15

fertilizer-to-water map:
49 53 8
0 11 42
42 0 7
57 7 4

water-to-light map:
88 18 7
18 25 70

light-to-temperature map:
45 77 23
81 45 19
68 64 13

temperature-to-humidity map:
0 69 1
1 0 69

humidity-to-location map:
60 56 37
56 93 4`,
        expected: 35,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `seeds: 79 14 55 13

seed-to-soil map:
50 98 2
52 50 48

soil-to-fertilizer map:
0 15 37
37 52 2
39 0 15

fertilizer-to-water map:
49 53 8
0 11 42
42 0 7
57 7 4

water-to-light map:
88 18 7
18 25 70

light-to-temperature map:
45 77 23
81 45 19
68 64 13

temperature-to-humidity map:
0 69 1
1 0 69

humidity-to-location map:
60 56 37
56 93 4`,
        expected: 46,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
