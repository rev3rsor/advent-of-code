const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const parseSnafuDigit = (digit) => {
  switch (digit) {
    case "-":
      return -1;
    case "=":
      return -2;
    default:
      return parseInt(digit, 10);
  }
};

const toSnafuString = (digit) => {
  switch (digit) {
    case "-1":
      return "-";
    case "-2":
      return "=";
    default:
      return digit.toString();
  }
};

const snafuToDecimal = (str) => {
  const digits = str.split("").reverse();
  return digits.reduce(
    (sum, digit, idx) => sum + parseSnafuDigit(digit) * 5 ** idx,
    0
  );
};

const incrementDigit = (arr, idx) => {
  const digit = parseInt(arr[idx], 10);
  if (!arr[idx]) {
    arr[idx] = "1";
  } else if (digit + 1 >= 5) {
    arr[idx] = 0;
    incrementDigit(arr, idx + 1);
  } else {
    arr[idx] = String(digit + 1);
  }
};

const decimalToSnafu = (num) => {
  const base5String = num.toString(5);
  let stringToConvert = base5String.split("").reverse();

  for (let i = 0; i < stringToConvert.length; i++) {
    if (stringToConvert[i] === "3") {
      stringToConvert[i] = "=";
      incrementDigit(stringToConvert, i + 1);
    } else if (stringToConvert[i] === "4") {
      stringToConvert[i] = "-";
      incrementDigit(stringToConvert, i + 1);
    }
  }

  return stringToConvert.reverse().join("");
};

const sum = contents
  .split("\n")
  .reduce((sum, str) => sum + snafuToDecimal(str), 0);

console.log(sum);

console.log(decimalToSnafu(sum));
