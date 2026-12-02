const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const originalNumbers = contents.split("\n").map(Number);

const newNumbers = originalNumbers.map((number, index) => ({ index, number }));

originalNumbers.forEach((num, idx) => {
  const indexOfMatch = newNumbers.findIndex(({ index }) => index === idx);
  const match = newNumbers[indexOfMatch];
  newNumbers.splice(indexOfMatch, 1);
  const newIndex =
    (((indexOfMatch + num) % newNumbers.length) + newNumbers.length) %
    newNumbers.length;
  newNumbers.splice(newIndex, 0, match);

  // console.log(newNumbers.join(", "));
});

const indexOfZero = newNumbers.findIndex(({ number }) => number === 0);

console.log(
  newNumbers[(indexOfZero + 1000) % newNumbers.length].number +
    newNumbers[(indexOfZero + 2000) % newNumbers.length].number +
    newNumbers[(indexOfZero + 3000) % newNumbers.length].number
);

// part 2

const decryptedOriginalNumbers = originalNumbers.map((val) => val * 811589153);

const decryptedNumbers = decryptedOriginalNumbers.map((number, index) => ({
  index,
  number,
}));

for (let i = 0; i < 10; i++) {
  decryptedOriginalNumbers.forEach((num, idx) => {
    const indexOfMatch = decryptedNumbers.findIndex(
      ({ index }) => index === idx
    );
    const match = decryptedNumbers[indexOfMatch];
    decryptedNumbers.splice(indexOfMatch, 1);
    const newIndex =
      (((indexOfMatch + num) % decryptedNumbers.length) +
        decryptedNumbers.length) %
      decryptedNumbers.length;
    decryptedNumbers.splice(newIndex, 0, match);

    // console.log(newNumbers.join(", "));
  });
}

const newIndexOfZero = decryptedNumbers.findIndex(({ number }) => number === 0);

console.log(
  decryptedNumbers[(newIndexOfZero + 1000) % decryptedNumbers.length].number +
    decryptedNumbers[(newIndexOfZero + 2000) % decryptedNumbers.length].number +
    decryptedNumbers[(newIndexOfZero + 3000) % decryptedNumbers.length].number
);
