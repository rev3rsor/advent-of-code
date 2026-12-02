const fs = require("fs");

const contents = fs.readFileSync(`${__dirname}/input.txt`, {
  encoding: "utf8",
});

// part 1

const [start1, start2] = contents
  .split("\n")
  .map((str) => Number(str.replace(/Player \d+ starting position: /, "")));

let scores = [0, 0];
const positions = [start1, start2];
let player = 0;
const numPlayers = 2;

let nextDieRoll = 1;
let dieRolls = 0;

const getDieRoll = () => {
  dieRolls++;

  const currentDieRoll = nextDieRoll;
  if (nextDieRoll === 100) {
    nextDieRoll = 1;
  } else {
    nextDieRoll++;
  }

  return currentDieRoll;
};

const playTurn = () => {
  const moveDistance = getDieRoll() + getDieRoll() + getDieRoll();
  const newTile = (positions[player] + moveDistance) % 10 || 10; // use 10 instead of 0
  scores[player] += newTile;
  positions[player] = newTile;
  player++;
  player = player % numPlayers;
};

while (!scores.some((score) => score >= 1000)) {
  playTurn();
}

console.log(scores.find((score) => score < 1000) * dieRolls);

// part 2

const WINNING_SCORE = 21;

const possibilities = {
  3: 1,
  4: 3,
  5: 6,
  6: 7,
  7: 6,
  8: 3,
  9: 1,
};

const possibilitiesEntries = Object.entries(possibilities);

const getWinningTurns = (_scores, _positions, player) => {
  return possibilitiesEntries
    .map(([dieResult, occurrences]) => {
      const scores = [..._scores];
      const positions = [..._positions];
      const newTile = (positions[player] + Number(dieResult)) % 10 || 10; // use 10 instead of 0
      positions[player] = newTile;
      scores[player] += newTile;

      if (scores[player] >= WINNING_SCORE) {
        const result = new Array(numPlayers).fill(0);
        result[player] = occurrences;
        return result;
      }

      return getWinningTurns(scores, positions, (player + 1) % numPlayers).map(
        (val) => val * occurrences
      );
    })
    .reduce(
      (final, result) => final.map((val, idx) => val + result[idx]),
      new Array(numPlayers).fill(0)
    );
};

console.log(Math.max(...getWinningTurns([0, 0], [start1, start2], 0)));
