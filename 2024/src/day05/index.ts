import run from "aocrunner";

const parseInput = (rawInput: string) => {
  const [ordersRaw, pagesRaw] = rawInput.split("\n\n");

  return {
    ordersRaw: ordersRaw.split("\n"),
    pages: pagesRaw.split("\n").map((line) => line.split(",").map(Number)),
  };
};

const countOccurrences = <T>(arr: T[], predicate: (val: T) => boolean) => {
  let count = 0;
  let index;
  let _arr = arr;

  while ((index = _arr.findIndex(predicate)) !== -1) {
    count++;
    _arr = _arr.slice(index + 1);
    index = _arr.findIndex(predicate);
  }

  return count;
};

const part1 = (rawInput: string) => {
  const { ordersRaw, pages } = parseInput(rawInput);
  const orders = ordersRaw.map((line) => line.split("|").map(Number));

  /*
  const occurrenceMap = orders.reduce((acc, [first]) => {
    if (!acc.has(first)) {
      acc.set(first, 0);
    }

    acc.set(first, acc.get(first) + 1);

    return acc;
  }, new Map());
  */

  // can't just order all the unique values because the rules don't correspond to a single sequence
  /*
  const uniqueNumbersInOrder = [...new Set(orders.flat())].sort((a, b) =>
    ordersRaw.includes(`${a}|${b}`)
      ? -1
      : ordersRaw.includes(`${b}|${a}`)
      ? 1
      : 0
  );
  

  const uniqueNumbers = [...new Set(orders.flat())];

  const uniqueNumbersInOrder = uniqueNumbers.map((unused, idx) =>
    uniqueNumbers.find(
      (num) =>
        countOccurrences(ordersRaw, (order) =>
          order.startsWith(String(num))
        ) ===
        uniqueNumbers.length - 1 - idx
    )
  );

  const orderedPages = pages.filter((pageEntry) =>
    pageEntry.every(
      (entry, entryIdx, thisArr) =>
        entryIdx === 0 ||
        uniqueNumbersInOrder.indexOf(entry) >
          uniqueNumbersInOrder.indexOf(thisArr[entryIdx - 1])
    )
  );
  */

  const orderedPages = pages.filter((page) =>
    page.every(
      (val, idx) =>
        page
          .slice(0, idx)
          .every((val2) => ordersRaw.includes(`${val2}|${val}`)) &&
        page
          .slice(idx + 1)
          .every((val2) => ordersRaw.includes(`${val}|${val2}`))
    )
  );

  return orderedPages.reduce((acc, val) => acc + val[(val.length - 1) / 2], 0);
};

const part2 = (rawInput: string) => {
  const { ordersRaw, pages } = parseInput(rawInput);

  const unorderedPages = pages.filter(
    (page) =>
      !page.every(
        (val, idx) =>
          page
            .slice(0, idx)
            .every((val2) => ordersRaw.includes(`${val2}|${val}`)) &&
          page
            .slice(idx + 1)
            .every((val2) => ordersRaw.includes(`${val}|${val2}`))
      )
  );

  /*
  const orderedPages = unorderedPages.map((unorderedPage) =>
    unorderedPage.map((unused, idx) =>
      unorderedPage.find(
        (val) =>
          countOccurrences(ordersRaw, (order) =>
            order.startsWith(String(val))
          ) ===
          unorderedPage.length - idx
      )
    )
  );
  */

  const orderedPages = unorderedPages.map((unorderedPage) =>
    [...unorderedPage].sort((a, b) => {
      return ordersRaw.includes(`${a}|${b}`)
        ? -1
        : ordersRaw.includes(`${b}|${a}`)
        ? 1
        : 0;
    })
  );

  return orderedPages.reduce((acc, val) => acc + val[(val.length - 1) / 2], 0);
};

run({
  part1: {
    tests: [
      {
        input: `47|53
97|13
97|61
97|47
75|29
61|13
75|53
29|13
97|29
53|29
61|53
97|53
61|29
47|13
75|47
97|75
47|61
75|61
47|29
75|13
53|13

75,47,61,53,29
97,61,53,29,13
75,29,13
75,97,47,61,53
61,13,29
97,13,75,29,47`,
        expected: 143,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `47|53
97|13
97|61
97|47
75|29
61|13
75|53
29|13
97|29
53|29
61|53
97|53
61|29
47|13
75|47
97|75
47|61
75|61
47|29
75|13
53|13

75,47,61,53,29
97,61,53,29,13
75,29,13
75,97,47,61,53
61,13,29
97,13,75,29,47`,
        expected: 123,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
