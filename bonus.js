let inputAraay = [2,3,4,7,11];
let MissingInt_num = 5;

function getTheNumOfMissingInt(arr, k) {
  let left = 0, right = arr.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    let missingBefore = arr[mid] - (mid + 1);

    if (missingBefore < k) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return left + k;
}

console.log(getTheNumOfMissingInt(inputAraay, MissingInt_num));

