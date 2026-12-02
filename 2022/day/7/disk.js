const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

class Directory {
  constructor(name = "root", parent = null) {
    this.children = {};
    this.name = name;
    this.parent = parent;
    this.size = 0;
  }

  addChild(name) {
    this.children[name] = new Directory(name, this);
  }

  addFile(size) {
    this.size += size;
  }

  getSize(pushSum) {
    const sum =
      this.size +
      Object.values(this.children).reduce(
        (sum, child) => sum + child.getSize(pushSum),
        0
      );

    pushSum?.(this, sum);
    return sum;
  }
}

const parseContents = (commands) => {
  const rootDir = new Directory();
  let currentDirectory = rootDir;

  for (let i = 1; i < commands.length; i++) {
    if (/\$ ls/.test(commands[i])) {
      continue;
    }

    if (/\$ cd/.test(commands[i])) {
      const dir = commands[i].replace("$ cd ", "");
      if (dir === "..") {
        currentDirectory = currentDirectory.parent;
      } else {
        currentDirectory = currentDirectory.children[dir];
      }

      continue;
    }

    const [operator, name] = commands[i].split(" ");
    if (operator === "dir") {
      currentDirectory.addChild(name);
    } else {
      currentDirectory.addFile(Number(operator));
    }
  }

  return rootDir;
};

const root = parseContents(contents.split("\n"));

const sizes = new Map();

const handleSum = (dir, sum) => {
  if (!sizes.has(dir)) {
    sizes.set(dir, sum);
  }
};

root.getSize(handleSum);

console.log(
  [...sizes.values()]
    .filter((size) => size < 100000)
    .reduce((acc, val) => acc + val, 0)
);

// part 2

const sortedSizes = [...sizes.values()].sort((a, b) => a - b);

const TOTAL_SIZE = 70000000;
const REQUIRED_SPACE = 30000000;

const usedSpace = sortedSizes[sortedSizes.length - 1];

console.log(
  sortedSizes.find((size) => TOTAL_SIZE - usedSpace + size >= REQUIRED_SPACE)
);
