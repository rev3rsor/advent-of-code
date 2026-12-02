const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const hexToBinary = (str) =>
  str
    .split("")
    .map((char) => parseInt(char, 16).toString(2).padStart(4, "0"))
    .join("");

const binary = hexToBinary(contents);

let versionTotal = 0;

const getValueFromMode = (values, packetTypeId) => {
  switch (packetTypeId) {
    case 0:
      return values.reduce((acc, val) => acc + val, 0);
    case 1:
      return values.reduce((acc, val) => acc * val, 1);
    case 2:
      return Math.min(...values);
    case 3:
      return Math.max(...values);
    case 5:
      return values[0] > values[1] ? 1 : 0;
    case 6:
      return values[0] < values[1] ? 1 : 0;
    case 7:
      return values[0] === values[1] ? 1 : 0;
  }
};

// return number of bits read
const parsePacket = (str) => {
  const version = parseInt(str.slice(0, 3), 2);
  const packetTypeId = parseInt(str.slice(3, 6), 2);

  versionTotal += version;

  if (packetTypeId === 4) {
    let index = 6,
      done = false,
      literal = "";

    while (!done) {
      done = !parseInt(str[index], 2);
      literal += str.slice(index + 1, index + 5);
      index += 5;
    }

    const literalNumber = parseInt(literal, 2);
    return { bitsRead: index, value: literalNumber };
  }

  const lengthTypeId = str[6];
  let values = [];
  let lengthRead = 0;

  if (lengthTypeId === "0") {
    // next 15 bits
    const expectedLength = parseInt(str.slice(6 + 1, 6 + 1 + 15), 2);
    lengthRead = 6 + 1 + 15;

    // lengthRead is total for this packet, but expected length is only the sub-packets
    while (lengthRead - 6 - 1 - 15 < expectedLength) {
      const { bitsRead, value } = parsePacket(str.slice(lengthRead));
      lengthRead += bitsRead;
      values.push(value);
    }
  } else if (lengthTypeId === "1") {
    // next 11 bits
    const numberOfPackets = parseInt(str.slice(6 + 1, 6 + 1 + 11), 2);
    lengthRead = 6 + 1 + 11;

    for (let i = 0; i < numberOfPackets; i++) {
      const { bitsRead, value } = parsePacket(str.slice(lengthRead));
      lengthRead += bitsRead;
      values.push(value);
    }
  }

  return {
    bitsRead: lengthRead,
    value: getValueFromMode(values, packetTypeId),
  };
};

console.log(parsePacket(binary).value);
console.log(versionTotal);
