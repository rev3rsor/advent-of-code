import fs from "fs";

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

type SourceToDestinationMap = number[][];

const processDestinationMap = (source: number, map: SourceToDestinationMap) => {
  const match = map.find(
    ([, sourceStart, range]) =>
      source >= sourceStart && source < sourceStart + range
  );

  if (match) {
    return source + match[0] - match[1];
  }

  return source;
};

const [
  seedsRaw,
  soilMapRaw,
  fertilizerMapRaw,
  waterMapRaw,
  lightMapRaw,
  temperatureMapRaw,
  humidityMapRaw,
  locationMapRaw,
] = contents.split("\n\n");

const seeds = seedsRaw.replace("seeds: ", "").split(" ").map(Number);

const locations = seeds.map((seed) => {
  const soilMap = soilMapRaw
    .replace("seed-to-soil map:\n", "")
    .split("\n")
    .map((line) => line.split(" ").map(Number));
  const soil = processDestinationMap(seed, soilMap);

  const fertilizerMap = fertilizerMapRaw
    .replace("soil-to-fertilizer map:\n", "")
    .split("\n")
    .map((line) => line.split(" ").map(Number));
  const fertilizer = processDestinationMap(soil, fertilizerMap);

  const waterMap = waterMapRaw
    .replace("fertilizer-to-water map:\n", "")
    .split("\n")
    .map((line) => line.split(" ").map(Number));
  const water = processDestinationMap(fertilizer, waterMap);

  const lightMap = lightMapRaw
    .replace("water-to-light map:\n", "")
    .split("\n")
    .map((line) => line.split(" ").map(Number));
  const light = processDestinationMap(water, lightMap);

  const temperatureMap = temperatureMapRaw
    .replace("light-to-temperature map:\n", "")
    .split("\n")
    .map((line) => line.split(" ").map(Number));
  const temperature = processDestinationMap(light, temperatureMap);

  const humidityMap = humidityMapRaw
    .replace("temperature-to-humidity map:\n", "")
    .split("\n")
    .map((line) => line.split(" ").map(Number));
  const humidity = processDestinationMap(temperature, humidityMap);

  const locationMap = locationMapRaw
    .replace("humidity-to-location map:\n", "")
    .split("\n")
    .map((line) => line.split(" ").map(Number));
  const location = processDestinationMap(humidity, locationMap);

  return location;
});

console.log(Math.min(...locations));

// ------------------------------------

const processDestinationMapRange = (
  rangeStart: number,
  rangeLength: number,
  map: SourceToDestinationMap
) => {};

const seedRanges = [
  ...seedsRaw.replace("seeds: ", "").matchAll(/\d+ \d+/g),
].map((match) => match[0].split(" ").map(Number));

let minLocation = Number.MAX_SAFE_INTEGER;

seedRanges.forEach(([rangeStart, range]) => {
  for (let i = 0; i < range; i++) {
    const seed = rangeStart + range;

    const soilMap = soilMapRaw
      .replace("seed-to-soil map:\n", "")
      .split("\n")
      .map((line) => line.split(" ").map(Number));
    const soil = processDestinationMap(seed, soilMap);

    const fertilizerMap = fertilizerMapRaw
      .replace("soil-to-fertilizer map:\n", "")
      .split("\n")
      .map((line) => line.split(" ").map(Number));
    const fertilizer = processDestinationMap(soil, fertilizerMap);

    const waterMap = waterMapRaw
      .replace("fertilizer-to-water map:\n", "")
      .split("\n")
      .map((line) => line.split(" ").map(Number));
    const water = processDestinationMap(fertilizer, waterMap);

    const lightMap = lightMapRaw
      .replace("water-to-light map:\n", "")
      .split("\n")
      .map((line) => line.split(" ").map(Number));
    const light = processDestinationMap(water, lightMap);

    const temperatureMap = temperatureMapRaw
      .replace("light-to-temperature map:\n", "")
      .split("\n")
      .map((line) => line.split(" ").map(Number));
    const temperature = processDestinationMap(light, temperatureMap);

    const humidityMap = humidityMapRaw
      .replace("temperature-to-humidity map:\n", "")
      .split("\n")
      .map((line) => line.split(" ").map(Number));
    const humidity = processDestinationMap(temperature, humidityMap);

    const locationMap = locationMapRaw
      .replace("humidity-to-location map:\n", "")
      .split("\n")
      .map((line) => line.split(" ").map(Number));
    const location = processDestinationMap(humidity, locationMap);

    if (location < minLocation) {
      minLocation = location;
    }
  }
});

console.log(minLocation);
