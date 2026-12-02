const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const getCommonLetter = (...strings) => {
  const stringMap = {};

  let letterIndex = 0;
  let stringIndex = 0;

  const longestStringLength = Math.max(
    ...strings.map((string) => string.length)
  );

  while (stringIndex < longestStringLength) {
    for (let stringIndex = 0; stringIndex < strings.length; stringIndex++) {
      const letter = strings[stringIndex][letterIndex];
      if (!letter) continue;
      stringMap[letter] = (stringMap[letter] ?? 0) | (2 ** stringIndex);
      if (stringMap[letter] === 2 ** strings.length - 1) return letter;
    }
    letterIndex++;
  }

  return null;
};

const getPriority = (char) => {
  const charCode = char.charCodeAt();
  if (charCode >= 97) {
    return charCode - 96;
  }

  return charCode - 64 + 26;
};

let start = performance.now();

for (let i = 0; i < 1000; i++) {
  // console.log(
  contents
    .split("\n")
    .map((str) =>
      getPriority(
        getCommonLetter(str.slice(0, str.length / 2), str.slice(str.length / 2))
      )
    )
    .reduce((acc, val) => acc + val, 0);
  // );
}

console.log(performance.now() - start);

// part 2

const getCommonChars = (str1, str2) => {
  let commonChars = "";

  for (const char1 of str1) {
    for (const char2 of str2) {
      if (char1 === char2 && commonChars.indexOf(char1) === -1) {
        commonChars += char1;
      }
    }
  }

  return commonChars;
};

start = performance.now();

for (let i = 0; i < 1000; i++) {
  // console.log(
  contents
    .split("\n")
    .reduce((acc, val, idx) => {
      if (idx % 3 === 0) {
        acc.push([val]);
      } else {
        acc[Math.floor(idx / 3)].push(val);
      }
      return acc;
    }, [])
    .reduce(
      (acc, val) => acc + getPriority(getCommonLetter(val[0], val[1], val[2])),
      0
    );
  // );
}

console.log(performance.now() - start);
