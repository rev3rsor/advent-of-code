const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// working

/*

[[[[[9,8],1],2],3],4]

[0] = [[[[9,8],1],2],3]
[0][0] = [[[9,8],1],2]
[0][0][0] = [[9,8],1]
[0][0][0][0] = [9,8]
[0][0][0][0][0] = 9
[0][0][0][0][1] = 8
[0][0][0][1] = 1
[0][0][1] = 2
[0][1] = 3
[1] = 4

// ----------

[7,[6,[5,[4,[3,2]]]]]

[0] = 7
[1] = [6,[5,[4,[3,2]]]]
[1][0] = 6
[1][1] = [5,[4,[3,2]]]
[1][1][0] = 5
[1][1][1] = [4,[3,2]]
[1][1][1][0] = 4
[1][1][1][1] = [3,2]
[1][1][1][1][0] = 3
[1][1][1][1][1] = 2

// ----------

[[6,[5,[4,[3,2]]]],1]

[0] = [6,[5,[4,[3,2]]]]
[0][0] = 6
[0][1] = [5,[4,[3,2]]]
[0][1][0] = 5
[0][1][1] = [4,[3,2]]
[0][1][1][0] = 4
[0][1][1][1] = [3,2]
[0][1][1][1][0] = 3
[0][1][1][1][1] = 2
[1] = 1

// -----------

[[[[0,7],4],[7,[[8,4],9]]],[1,1]]

[0] = [[[0,7],4],[7,[[8,4],9]]]
[0][0] = [[0,7],4]
[0][0][0] = [0,7]
[0][0][0][0] = 0
[0][0][0][1] = 7
[0][0][1] = 4
[0][1] = [7,[[8,4],9]]
[0][1][0] = 7
[0][1][1] = [[8,4],9]
[0][1][1][0] = [8,4]
[0][1][1][0][0] = 8
[0][1][1][0][1] = 4
[0][1][1][1] = 9
[1] = [1,1]
[1][0] = 1
[1][1] = 1

*/

// part 1

const numbers = contents.split("\n");

const get = (arr, str) => {
  let remainingStr = str;
  let result = arr;

  while (remainingStr.length) {
    result = result[remainingStr[0]];
    remainingStr = remainingStr.slice(1);
  }
  return result;
};

const getNextIndex = (indexSequence, isArray) => {
  if (isArray) {
    return `${indexSequence}0`;
  }

  if (indexSequence.endsWith("0")) {
    return `${indexSequence.slice(0, indexSequence.length - 1)}1`;
  }

  return indexSequence.replace(/1+$/, "").replace(/0$/, "1");
  // return getNextIndex(indexSequence.slice(0, indexSequence.length - 1), false);
};

const reduce = (snailfishNumber) => {
  let indexBeingChecked = "0";
  let indexOfPreviousRegularNumber = "";

  while (true) {
    const item = get(snailfishNumber, indexBeingChecked);
    if (typeof item === "number") {
      indexOfPreviousRegularNumber = indexBeingChecked;
    }

    // based on examples, assume that the 5th pair will be two numbers
    if (
      indexBeingChecked.length >= 4 &&
      Array.isArray(item) &&
      item.every((member) => typeof member === "number")
    ) {
      const [left, right] = item;
      // explode
      // previous number
      if (indexOfPreviousRegularNumber) {
        get(
          snailfishNumber,
          indexOfPreviousRegularNumber.slice(
            0,
            indexOfPreviousRegularNumber.length - 1
          )
        )[
          indexOfPreviousRegularNumber[indexOfPreviousRegularNumber.length - 1]
        ] += left;
      }

      if (indexBeingChecked !== "1".repeat(indexBeingChecked.length)) {
        let indexOfNextRegularNumber = getNextIndex(indexBeingChecked, false);

        let nextItem = get(snailfishNumber, indexOfNextRegularNumber);

        while (typeof nextItem !== "number") {
          indexOfNextRegularNumber = getNextIndex(
            indexOfNextRegularNumber,
            Array.isArray(nextItem)
          );

          nextItem = get(snailfishNumber, indexOfNextRegularNumber);
        }

        get(
          snailfishNumber,
          indexOfNextRegularNumber.slice(0, indexOfNextRegularNumber.length - 1)
        )[indexOfNextRegularNumber[indexOfNextRegularNumber.length - 1]] +=
          right;
      }

      get(
        snailfishNumber,
        indexBeingChecked.slice(0, indexBeingChecked.length - 1)
      )[indexBeingChecked[indexBeingChecked.length - 1]] = 0;

      return reduce(snailfishNumber);
    }

    if (
      indexBeingChecked === "1".repeat(indexBeingChecked.length) &&
      typeof get(snailfishNumber, indexBeingChecked) === "number"
    ) {
      break;
    }

    indexBeingChecked = getNextIndex(indexBeingChecked, Array.isArray(item));
  }

  indexBeingChecked = "0";

  while (true) {
    const item = get(snailfishNumber, indexBeingChecked);

    if (typeof item === "number" && item > 9) {
      // split
      get(
        snailfishNumber,
        indexBeingChecked.slice(0, indexBeingChecked.length - 1)
      )[indexBeingChecked[indexBeingChecked.length - 1]] = [
        Math.floor(item / 2),
        Math.ceil(item / 2),
      ];

      return reduce(snailfishNumber);
    }

    if (
      indexBeingChecked === "1".repeat(indexBeingChecked.length) &&
      typeof get(snailfishNumber, indexBeingChecked) === "number"
    ) {
      break;
    }

    indexBeingChecked = getNextIndex(indexBeingChecked, Array.isArray(item));
  }

  return snailfishNumber;
};

const add = (a, b) => [a, b];

const finalSum = numbers
  .map(JSON.parse)
  .reduce((finalNumber, currentNumber) =>
    reduce(add(finalNumber, currentNumber))
  );

const getMagnitude = (number) => {
  if (typeof number === "number") {
    return number;
  }

  return 3 * getMagnitude(number[0]) + 2 * getMagnitude(number[1]);
};

console.log(getMagnitude(finalSum));

// part 2

let greatestMagnitude = 0;
let magnitudes = [];

let comparisons = 0;

numbers.forEach((number1, idx1) => {
  numbers.forEach((number2, idx2) => {
    if (idx1 === idx2) {
      return;
    }
    comparisons++;

    const magnitude = getMagnitude(
      reduce(add(JSON.parse(number1), JSON.parse(number2)))
    );
    magnitudes.push(magnitude);
    if (magnitude > greatestMagnitude) {
      greatestMagnitude = magnitude;
    }
  });
});

console.log(greatestMagnitude);
