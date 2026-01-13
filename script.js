function findingLargestNumber(numbersArr) {
  let largest = numbersArr[0];
  for (let i = 0; i < numbersArr.length; i++) {
    if (numbersArr[i] > largest) {
      largest = numbersArr[i];
    }
  }
  return largest;
}

console.log(findingLargestNumber([1, 2, 3, 4, 5, 66, 7, 8]));
