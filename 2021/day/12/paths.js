const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const createPathMap = (paths) => {
  const pathMap = {};

  paths.forEach((path) => {
    const [path1, path2] = path.split("-");
    if (!pathMap[path1]) {
      pathMap[path1] = [];
    }
    pathMap[path1].push(path2);

    if (!pathMap[path2]) {
      pathMap[path2] = [];
    }
    pathMap[path2].push(path1);
  });

  return pathMap;
};

const pathMap = createPathMap(contents.split("\n"));

const isLowerCase = (str) => str.toLowerCase() === str;

const getNextPossibleCaves = (path) => {
  const currentCave = path[path.length - 1];
  if (currentCave === "end") {
    return [];
  }
  return pathMap[currentCave].filter(
    (cave) => !(isLowerCase(cave) && path.includes(cave)) && cave !== "start"
  );
};

const startPath = [["start"]];

const generateNewPaths = (existingPaths) => {
  if (existingPaths.every((path) => getNextPossibleCaves(path).length === 0)) {
    return existingPaths;
  }

  const newPaths = [];
  existingPaths.forEach((path) => {
    const newPossiblePaths = getNextPossibleCaves(path);
    if (newPossiblePaths.length > 0) {
      newPaths.push(...newPossiblePaths.map((newCave) => [...path, newCave]));
    } else {
      newPaths.push(path);
    }
  });

  return generateNewPaths(newPaths);
};

const finalPaths = generateNewPaths(startPath);
console.log(
  finalPaths.filter((path) => path[path.length - 1] === "end").length
);

// part 2

const getNextPossibleCaves2 = (path) => {
  const currentCave = path[path.length - 1];
  if (currentCave === "end") {
    return [];
  }

  const hasVisitedSmallCaveTwice = [...new Set(path)]
    .filter((cave) => isLowerCase(cave))
    .some((cave) => path.filter((visited) => visited === cave).length >= 2);

  return pathMap[currentCave].filter(
    (cave) =>
      !(
        isLowerCase(cave) &&
        path.filter((visited) => visited === cave).length >=
          (hasVisitedSmallCaveTwice ? 1 : 2)
      ) && cave !== "start"
  );
};

let paths = [["start"]];

while (!paths.every((path) => getNextPossibleCaves2(path).length === 0)) {
  [...paths].forEach((path, idx) => {
    if (idx === 0) {
      paths = [];
    }
    const newPossiblePaths = getNextPossibleCaves2(path);
    if (newPossiblePaths.length > 0) {
      paths.push(...newPossiblePaths.map((newCave) => [...path, newCave]));
      // don't push paths that get stuck somewhere other than end
    } else if (path[path.length - 1] === "end") {
      paths.push(path);
    }
  });
}

console.log(paths.filter((path) => path[path.length - 1] === "end").length);
