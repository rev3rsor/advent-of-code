const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

let fish = contents.split(",").map((val) => parseInt(val, 10));

const runTick = () => {
  const newFish = fish.filter((age) => age === 0).length;
  fish = [
    ...fish.map((age) => (age === 0 ? 6 : age - 1)),
    ...new Array(newFish).fill(8),
  ];
};

for (let i = 0; i < 80; i++) {
  runTick();
}

console.log(fish.length);

// part 2

let numberOfFishAtAge = contents
  .split(",")
  .map((val) => parseInt(val, 10))
  .reduce((result, val) => {
    result[val] = (result[val] ?? 0) + 1;
    return result;
  }, []);

const runTick2 = () => {
  const [numberNewFish, ...newNumberOfFishAtAge] = numberOfFishAtAge;

  // reset existing fish
  newNumberOfFishAtAge[6] =
    (newNumberOfFishAtAge[6] || 0) + (numberNewFish || 0);
  // new fish
  newNumberOfFishAtAge[8] = numberNewFish || 0;

  numberOfFishAtAge = newNumberOfFishAtAge;
};

for (let i = 0; i < 256; i++) {
  runTick2();
}

console.log(numberOfFishAtAge.reduce((sum, val) => sum + val, 0));
