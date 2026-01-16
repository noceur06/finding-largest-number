
function findingLargestNumber(numbers) {
  let largest = numbers[0];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    } else if (typeof numbers[i] !== "number" || Number.isNaN(numbers[i])) {
      throw new Error("given value should be a in number");
    }
  }
  return largest;
}

console.log(findingLargestNumber([11, 25, 237, 68, 93]));

