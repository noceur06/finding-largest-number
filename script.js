function findingLargestNumber(numbersArr) {
  let largest = numbers[0];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
  }
  return largest;
}

console.log(findingLargestNumber([11,25,237,68,93]));
