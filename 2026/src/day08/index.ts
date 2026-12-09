import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const [seedStr, startStr, lengthStr] = input.split("\n");

  const seed = seedStr.replace("Seed: ", "");
  const start = Number(startStr.replace("Password start: ", ""));
  const length = Number(lengthStr.replace("Password length: ", ""));

  let password = seed;
  let count = 1;

  while (password.length < start + length) {
    password += password
      .slice(count - 1, 2 * count - 1)
      .split("")
      .reverse()
      .join("");

    count += 1;
  }

  return password.slice(start - 1, start - 1 + length);
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const [seedStr, startStr, lengthStr] = input.split("\n");

  const seed = seedStr.replace("Seed: ", "");
  const start =
    Number(startStr.replace("Password start: ", "")) + 100000000000000;
  const length = Number(lengthStr.replace("Password length: ", ""));

  let password = seed;
  let count = 1;

  // let n+1 be the step number that generates all of the required digits
  // i.e. n is the last step number where the length is less than the required length
  // n(n+1)/2 + seed.length < start + length
  // n(n+1) < 2 * (start + length - seed.length)
  const n = Math.floor(Math.sqrt(2 * (start + length - seed.length)));

  // but we don't need the whole string at that time - we only need the first 2n-1 characters
  // because the characters we want will be generated entirely from those (from n to 2n+1)
  // after m steps, we have at least 2n characters
  const m = Math.floor(Math.sqrt(2 * (2 * n - seed.length)));

  // generate up to the mth step
  while (password.length < start + length) {
    password += password
      .slice(count - 1, 2 * count - 1)
      .split("")
      .reverse()
      .join("");

    if (count >= m) break;

    count += 1;
  }

  const passwordLengthAtN = (n * (n + 1)) / 2 + seed.length;

  // simulate step n+1
  const charactersGeneratedByNPlusOne = password
    .slice(n, 2 * n + 1)
    .split("")
    .reverse();

  return charactersGeneratedByNPlusOne
    .slice(
      start - passwordLengthAtN - 1,
      start - passwordLengthAtN - 1 + length,
    )
    .join("");
};

run({
  part1: {
    tests: [
      {
        input: `Seed: abcde
Password start: 60
Password length: 8

`,
        expected: "dceacbed",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `Seed: abcde
Password start: 60
Password length: 8`,
        expected: "edebcaac",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
