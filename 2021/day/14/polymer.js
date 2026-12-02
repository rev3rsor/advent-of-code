const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const [template, rulesRaw] = contents.split("\n\n");

const rules = Object.fromEntries(
  rulesRaw.split("\n").map((line) => line.split(" -> "))
);

const createNewTemplate = (template) => {
  let newTemplate = "";

  for (let i = 0; i < template.length - 1; i++) {
    newTemplate += template[i];
    newTemplate += rules[`${template[i]}${template[i + 1]}`];
  }

  newTemplate += template[template.length - 1];

  return newTemplate;
};

let finalTemplate = template;

for (let i = 0; i < 10; i++) {
  finalTemplate = createNewTemplate(finalTemplate);
}

const getOccurrenceMap = (str) =>
  str.split("").reduce((result, char) => {
    result[char] = (result[char] ?? 0) + 1;
    return result;
  }, {});

const occurrenceMap = getOccurrenceMap(finalTemplate);

const occurrenceMapSorted = Object.values(occurrenceMap).sort((a, b) => b - a);
console.log(
  occurrenceMapSorted[0] - occurrenceMapSorted[occurrenceMapSorted.length - 1]
);

// part 2

const createInitialPairOccurrenceMap = (template) => {
  const map = {};

  for (let i = 0; i < template.length - 1; i++) {
    map[`${template[i]}${template[i + 1]}`] =
      (map[`${template[i]}${template[i + 1]}`] ?? 0) + 1;
  }

  return map;
};

const getNewPairOccurrenceMap = (previousMap) => {
  const newMap = {};
  Object.entries(previousMap).forEach(([key, value]) => {
    newMap[`${key[0]}${rules[key]}`] =
      (newMap[`${key[0]}${rules[key]}`] ?? 0) + value;

    newMap[`${rules[key]}${key[1]}`] =
      (newMap[`${rules[key]}${key[1]}`] ?? 0) + value;
  });

  return newMap;
};

let pairOccurrenceMap = createInitialPairOccurrenceMap(template);

for (let i = 0; i < 40; i++) {
  pairOccurrenceMap = getNewPairOccurrenceMap(pairOccurrenceMap);
}

const getOccurrenceMapFromPairMap = (pairMap, lastChar) => {
  const map = {};

  Object.entries(pairMap).forEach(([key, value]) => {
    map[key[0]] = (map[key[0]] ?? 0) + value;
  });

  // last character not included in pairs
  map[lastChar] = (map[lastChar] ?? 0) + 1;

  return map;
};

const occurrenceMap2Sorted = Object.values(
  getOccurrenceMapFromPairMap(pairOccurrenceMap, template[template.length - 1])
).sort((a, b) => b - a);

console.log(
  occurrenceMap2Sorted[0] -
    occurrenceMap2Sorted[occurrenceMap2Sorted.length - 1]
);
