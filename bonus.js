let arrOfNums = [1, 2, 3, 4];

function majorityElement(arrOfNums) {
  let uniqueArrayElem = arrOfNums.filter((num, index, arr) => arr.indexOf(num) === index);
  let length = arrOfNums.length;

  let assumedMaxElem = uniqueArrayElem[0];
  let assumedMaxNoOfRepet = arrOfNums.filter((num) => num === assumedMaxElem).length;

  for (let i = 1; i < uniqueArrayElem.length; i++) {
    let noOfRepeting = arrOfNums.filter((num) => num === uniqueArrayElem[i]).length;

    if (assumedMaxNoOfRepet < noOfRepeting) {
      assumedMaxNoOfRepet = noOfRepeting;
      assumedMaxElem = uniqueArrayElem[i];
    }
  }
  if (assumedMaxNoOfRepet > length / 2) {
    return assumedMaxElem;
  }
  return "no element appears more than n/2";
}

console.log(majorityElement(arrOfNums));
