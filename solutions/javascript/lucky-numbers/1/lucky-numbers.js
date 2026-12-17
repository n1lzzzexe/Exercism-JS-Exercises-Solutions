// @ts-check

/**
 * Calculates the sum of the two input arrays.
 *
 * @param {number[]} array1
 * @param {number[]} array2
 * @returns {number} sum of the two arrays
 */
export function twoSum(array1, array2) {
  let digit = 0;
  let string1 = 0;
  for(let i = 0; i<array1.length; i++){
    digit = String(array1[i]);
    string1 += digit;
  }
  let digit2 = 0;
  let string2 = 0;
  for(let i = 0; i<array2.length; i++){
    digit2 = String(array2[i]);
    string2 += digit2;
  }
  const sum = Number(string1) + Number(string2);
  return sum;
}

/**
 * Checks whether a number is a palindrome.
 *
 * @param {number} value
 * @returns {boolean} whether the number is a palindrome or not
 */
export function luckyNumber(value) {
  let num = 0;
  const val = String(value);
  const finalNum = Number(val);
  let num2 = 0;
  let numString = 0;
  for(let i = val.length-1; i > -1; i--){
    num2 = val[i];
    numString += num2;
  }
  const finalNum2 = Number(numString);
  return finalNum === finalNum2;
}

/**
 * Determines the error message that should be shown to the user
 * for the given input value.
 *
 * @param {string|null|undefined} input
 * @returns {string} error message
 */
export function errorMessage(input) {
  if(!input || input.trim() === '') return 'Required field';
  const num = Number(input);
  if(!isFinite(num) || num === 0) return 'Must be a number besides 0';
  return '';
}
