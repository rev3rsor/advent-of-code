import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split("").map(Number);

const part1 = (rawInput: string) => {
  const sequence = parseInput(rawInput);

  let sum = 0;
  let indexInSequence = 0;
  let countIndex = 0;
  let endFileIndex = sequence.length - 1;
  let numBlocksReadFromEndFile = 0;

  while (true) {
    if (indexInSequence % 2 === 0) {
      // file takes up n slots
      const fileId = indexInSequence / 2;
      const numSlots = sequence[indexInSequence];

      if (endFileIndex === indexInSequence) {
        const remainingSlots = numSlots - numBlocksReadFromEndFile;

        sum +=
          fileId *
          (remainingSlots * countIndex +
            (remainingSlots * (remainingSlots - 1)) / 2);
        break;
      }

      sum += fileId * (numSlots * countIndex + (numSlots * (numSlots - 1)) / 2);
      countIndex += numSlots;
    } else {
      for (
        let spaceIndex = 0;
        spaceIndex < sequence[indexInSequence];
        spaceIndex++
      ) {
        const endFileId = endFileIndex / 2;
        sum += endFileId * countIndex;
        numBlocksReadFromEndFile += 1;

        if (numBlocksReadFromEndFile === sequence[endFileIndex]) {
          endFileIndex -= 2;
          numBlocksReadFromEndFile = 0;
        }

        countIndex++;
      }
    }

    indexInSequence++;
  }

  return sum;
};

const part2 = (rawInput: string) => {
  const sequence = parseInput(rawInput);

  let sum = 0;
  let countIndex = 0;
  let lastUnmovedFileIndex = sequence.length - 1;
  const movedFileIds: number[] = [];

  for (
    let indexInSequence = 0;
    indexInSequence < sequence.length;
    indexInSequence++
  ) {
    if (indexInSequence % 2 === 0) {
      const fileId = indexInSequence / 2;
      const numSlots = sequence[indexInSequence];

      if (!movedFileIds.includes(fileId)) {
        sum +=
          fileId * (numSlots * countIndex + (numSlots * (numSlots - 1)) / 2);
      }

      countIndex += numSlots;
    } else {
      let remainingSpaceSize = sequence[indexInSequence];
      let unmovedFileIndexToCheck = lastUnmovedFileIndex;

      while (remainingSpaceSize > 0) {
        // find the last file that hasn't been moved
        while (movedFileIds.includes(unmovedFileIndexToCheck / 2)) {
          unmovedFileIndexToCheck -= 2;
        }

        // exhausted options to move files to this position
        if (unmovedFileIndexToCheck < indexInSequence) {
          break;
        }

        const endFileSize = sequence[unmovedFileIndexToCheck];
        const endFileId = unmovedFileIndexToCheck / 2;

        // check if that file fits
        if (endFileSize <= remainingSpaceSize) {
          sum +=
            endFileId *
            (endFileSize * countIndex + (endFileSize * (endFileSize - 1)) / 2);
          countIndex += endFileSize;
          remainingSpaceSize -= endFileSize;
          movedFileIds.push(endFileId);

          if (unmovedFileIndexToCheck === lastUnmovedFileIndex) {
            lastUnmovedFileIndex -= 2;
          }
        }

        unmovedFileIndexToCheck -= 2;
      }

      countIndex += remainingSpaceSize;
    }
  }

  return sum;
};

run({
  part1: {
    tests: [
      {
        input: `2333133121414131402`,
        expected: 1928,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `2333133121414131402`,
        expected: 2858,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  // onlyTests: true,
});
