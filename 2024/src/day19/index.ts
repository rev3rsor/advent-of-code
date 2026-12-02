import run from "aocrunner";

const parseInput = (rawInput: string) => {
  const [patternsRaw, designsRaw] = rawInput.split("\n\n");

  return { patterns: patternsRaw.split(", "), designs: designsRaw.split("\n") };
};

const part1 = (rawInput: string) => {
  const { patterns, designs } = parseInput(rawInput);

  const makeableDesigns: string[] = [];
  const unmakeableDesigns: string[] = [];

  const canMakeDesign = (design: string) => {
    if (makeableDesigns.includes(design)) {
      return true;
    }

    if (unmakeableDesigns.includes(design)) {
      return false;
    }

    if (patterns.includes(design)) {
      return true;
    }

    const canMake = patterns.some(
      (pattern) =>
        design.startsWith(pattern) &&
        canMakeDesign(design.slice(pattern.length))
    );

    canMake ? makeableDesigns.push(design) : unmakeableDesigns.push(design);

    return canMake;
  };

  return designs.filter(canMakeDesign).length;
};

const part2 = (rawInput: string) => {
  const { patterns, designs } = parseInput(rawInput);

  const seenDesigns: { [key: string]: number } = {};

  const waysToMakeDesign = (design: string): number => {
    if (design in seenDesigns) {
      return seenDesigns[design];
    }

    const waysToMake = patterns.reduce(
      (acc, pattern) =>
        acc +
        (design === pattern
          ? 1
          : design.startsWith(pattern)
          ? waysToMakeDesign(design.slice(pattern.length))
          : 0),
      0
    );

    seenDesigns[design] = waysToMake;
    return waysToMake;
  };

  return designs.reduce((acc, val) => acc + waysToMakeDesign(val), 0);
};

run({
  part1: {
    tests: [
      {
        input: `r, wr, b, g, bwu, rb, gb, br

brwrr
bggr
gbbr
rrbgbr
ubwu
bwurrg
brgr
bbrgwb`,
        expected: 6,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `r, wr, b, g, bwu, rb, gb, br

brwrr
bggr
gbbr
rrbgbr
ubwu
bwurrg
brgr
bbrgwb`,
        expected: 16,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
