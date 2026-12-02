const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const blueprints = contents.split("\n").map((str) => {
  const match = str.match(
    /Blueprint \d+: Each ore robot costs (?<oreCost>\d+) ore\. Each clay robot costs (?<clayCost>\d+) ore\. Each obsidian robot costs (?<obsidianOreCost>\d+) ore and (?<obsidianClayCost>\d+) clay\. Each geode robot costs (?<geodeOreCost>\d+) ore and (?<geodeObsidianCost>\d+) obsidian\./
  );

  return Object.fromEntries(
    Object.entries(match.groups).map(([key, value]) => [key, Number(value)])
  );
});

// const maxGeodesPerBlueprint = blueprints.map(
const maxGeodesPerBlueprint = blueprints
  .slice(0, 3)
  .map(
    ({
      oreCost,
      clayCost,
      obsidianOreCost,
      obsidianClayCost,
      geodeOreCost,
      geodeObsidianCost,
    }) => {
      const getMaxGeodes = (
        {
          ore,
          clay,
          obsidian,
          geode,
          oreRobots,
          clayRobots,
          obsidianRobots,
          geodeRobots,
        },
        remainingMinutes
      ) => {
        if (remainingMinutes < 1) {
          return geode;
        }

        if (remainingMinutes === 1) {
          return geode + geodeRobots;
        }

        if (remainingMinutes === 2) {
          return ore >= geodeOreCost && obsidian >= geodeObsidianCost
            ? geode + 2 * geodeRobots + 1
            : geode + 2 * geodeRobots;
        }

        const possibilities = [];

        // testing if each robot is built
        if (
          ore >= oreCost &&
          oreRobots < Math.max(oreCost, clayCost, obsidianOreCost, geodeOreCost)
        ) {
          possibilities.push(
            getMaxGeodes(
              {
                ore: ore + oreRobots - oreCost,
                clay: clay + clayRobots,
                obsidian: obsidian + obsidianRobots,
                geode: geode + geodeRobots,
                oreRobots: oreRobots + 1,
                clayRobots,
                obsidianRobots,
                geodeRobots,
              },
              remainingMinutes - 1
            )
          );
        }

        // if (ore >= clayCost) {
        if (ore >= clayCost && clayRobots < obsidianClayCost) {
          possibilities.push(
            getMaxGeodes(
              {
                ore: ore + oreRobots - clayCost,
                clay: clay + clayRobots,
                obsidian: obsidian + obsidianRobots,
                geode: geode + geodeRobots,
                oreRobots: oreRobots,
                clayRobots: clayRobots + 1,
                obsidianRobots,
                geodeRobots,
              },
              remainingMinutes - 1
            )
          );
        }

        // if (ore >= obsidianOreCost && clay >= obsidianClayCost) {
        if (
          ore >= obsidianOreCost &&
          clay >= obsidianClayCost &&
          obsidianRobots < geodeObsidianCost
        ) {
          possibilities.push(
            getMaxGeodes(
              {
                ore: ore + oreRobots - obsidianOreCost,
                clay: clay + clayRobots - obsidianClayCost,
                obsidian: obsidian + obsidianRobots,
                geode: geode + geodeRobots,
                oreRobots,
                clayRobots,
                obsidianRobots: obsidianRobots + 1,
                geodeRobots,
              },
              remainingMinutes - 1
            )
          );
        }

        if (ore >= geodeOreCost && obsidian >= geodeObsidianCost) {
          possibilities.push(
            getMaxGeodes(
              {
                ore: ore + oreRobots - geodeOreCost,
                clay: clay + clayRobots,
                obsidian: obsidian + obsidianRobots - geodeObsidianCost,
                geode: geode + geodeRobots,
                oreRobots,
                clayRobots,
                obsidianRobots,
                geodeRobots: geodeRobots + 1,
              },
              remainingMinutes - 1
            )
          );
        } else {
          possibilities.push(
            // build nothing
            getMaxGeodes(
              {
                ore: ore + oreRobots,
                clay: clay + clayRobots,
                obsidian: obsidian + obsidianRobots,
                geode: geode + geodeRobots,
                oreRobots,
                clayRobots,
                obsidianRobots,
                geodeRobots,
              },
              remainingMinutes - 1
            )
          );
        }

        return Math.max(...possibilities);
      };

      return getMaxGeodes(
        {
          ore: 0,
          clay: 0,
          obsidian: 0,
          geode: 0,
          oreRobots: 1,
          clayRobots: 0,
          obsidianRobots: 0,
          geodeRobots: 0,
        },
        32
      );
    }
  );

console.log(
  maxGeodesPerBlueprint.reduce((sum, val, idx) => sum + val * (idx + 1), 0)
);

console.log(maxGeodesPerBlueprint);
