import run from "aocrunner";

const parseInput = (rawInput: string) =>
  Object.fromEntries(
    rawInput
      .split("\n")
      .map((str) => str.split(" "))
      .map(([hand, bid]) => [hand, Number(bid)]),
  );

const part1 = (rawInput: string) => {
  const handEntries = parseInput(rawInput);
  const hands = Object.keys(handEntries);

  const getHandStrength = (hand: string) => {
    // five of a kind
    if (/(\w+)\1{4}/.test(hand)) {
      return 6;
    }

    // four of a kind
    if (
      hand.match(new RegExp(hand[0], "g"))!.length === 4 ||
      hand.match(new RegExp(hand[1], "g"))!.length === 4
    ) {
      return 5;
    }

    const sortedHand = hand.split("").sort().join("");

    // full house
    if (
      sortedHand.match(new RegExp(sortedHand[0], "g"))!.length +
        sortedHand.match(new RegExp(sortedHand[4], "g"))!.length ===
      5
    ) {
      return 4;
    }

    // three of a kind
    if (
      [
        sortedHand.match(new RegExp(sortedHand[0], "g"))!.length,
        sortedHand.match(new RegExp(sortedHand[1], "g"))!.length,
        sortedHand.match(new RegExp(sortedHand[4], "g"))!.length,
      ].includes(3)
    ) {
      return 3;
    }

    // two pair (not three of a kind)
    const uniqueValues = new Set(sortedHand.split(""));
    if (uniqueValues.size === 3) {
      return 2;
    }

    // one pair
    if (uniqueValues.size === 4) {
      return 1;
    }

    // all different
    return 0;
  };

  const valueMap = {
    A: 14,
    K: 13,
    Q: 12,
    J: 11,
    T: 10,
  };

  const getValue = (card: string) =>
    card in valueMap ? valueMap[card as keyof typeof valueMap] : Number(card);

  const compareCards = (card1: string, card2: string) =>
    getValue(card1) - getValue(card2);

  const compareHands = (hand1: string, hand2: string) => {
    const strengthComparison = getHandStrength(hand1) - getHandStrength(hand2);

    if (strengthComparison !== 0) {
      return strengthComparison;
    }

    for (let i = 0; i < hand1.length; i++) {
      const cardComparison = compareCards(hand1[i], hand2[i]);
      if (cardComparison !== 0) {
        return cardComparison;
      }
    }

    return 0;
  };

  const sortedHands = [...hands].sort(compareHands);

  const winnings = sortedHands.map(
    (hand, idx) => handEntries[hand] * (idx + 1),
  );

  return winnings.reduce((acc, val) => acc + val, 0);
};

const part2 = (rawInput: string) => {
  const handEntries = parseInput(rawInput);
  const hands = Object.keys(handEntries);

  const getHandStrength2 = (hand: string) => {
    if (hand === "JJJJJ") {
      return 6;
    }

    const numJokers = hand.match(/J/g)?.length || 0;

    const handWithoutJokers = hand.replace(/J/g, "");
    const uniqueOccurrences = handWithoutJokers.split("").reduce((obj, val) => {
      if (!(val in obj)) {
        obj[val] = 0;
      }

      obj[val] += 1;
      return obj;
    }, {} as { [key: string]: number });

    const occurrences = Object.values(uniqueOccurrences);

    // five of a kind
    if (Math.max(...occurrences) + numJokers === 5) {
      return 6;
    }

    // four of a kind
    if (Math.max(...occurrences) + numJokers === 4) {
      return 5;
    }

    if (Math.max(...occurrences) + numJokers === 3) {
      // no jokers, full house
      if (
        numJokers === 0 &&
        occurrences.includes(3) &&
        occurrences.includes(2)
      ) {
        return 4;
      }

      // 1 joker, two pairs -> full house
      if (
        numJokers === 1 &&
        occurrences.every((occurrence) => occurrence === 2)
      ) {
        return 4;
      }

      // three of a kind
      return 3;
    }

    // two pair
    if (
      occurrences.includes(2) &&
      occurrences.indexOf(2) !== occurrences.lastIndexOf(2)
    ) {
      return 2;
    }

    // one pair
    if (numJokers === 1 || occurrences.includes(2)) {
      return 1;
    }

    return 0;
  };

  const valueMap2 = {
    A: 14,
    K: 13,
    Q: 12,
    J: 1,
    T: 10,
  };

  const getValue2 = (card: string) =>
    card in valueMap2
      ? valueMap2[card as keyof typeof valueMap2]
      : Number(card);

  const compareCards2 = (card1: string, card2: string) =>
    getValue2(card1) - getValue2(card2);

  const compareHands2 = (hand1: string, hand2: string) => {
    const strengthComparison =
      getHandStrength2(hand1) - getHandStrength2(hand2);

    if (strengthComparison !== 0) {
      return strengthComparison;
    }

    for (let i = 0; i < hand1.length; i++) {
      const cardComparison = compareCards2(hand1[i], hand2[i]);
      if (cardComparison !== 0) {
        return cardComparison;
      }
    }

    return 0;
  };

  const sortedHands2 = [...hands].sort(compareHands2);

  const winnings2 = sortedHands2.map(
    (hand, idx) => handEntries[hand] * (idx + 1),
  );

  return winnings2.reduce((acc, val) => acc + val, 0);
};

run({
  part1: {
    tests: [
      {
        input: `32T3K 765
T55J5 684
KK677 28
KTJJT 220
QQQJA 483`,
        expected: 6440,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `32T3K 765
T55J5 684
KK677 28
KTJJT 220
QQQJA 483`,
        expected: 5905,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
