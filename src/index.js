'use strict';

// 1
/**
 *
 * @param {string} word
 * @returns {boolean}
 */
const isPalindrome = word => {
  if (typeof word !== 'string' || word === '') return false;
  word = word.toLowerCase().replaceAll(' ', '');
  const len = word.length;

  for (let i = 0; i <= len / 2; i++) {
    if (word[i] !== word[len - (i + 1)]) {
      return false;
    }
  }
  return true;
};

const myWord = 'Level';
console.log(`"${myWord}" is palindrome? -> ${isPalindrome(myWord)} `);

// 2
/**
 *
 * @param {string} word1
 * @param {string} word2
 * @returns {boolean}
 */
const isAnagram = (word1, word2) => {
  if (typeof word1 !== 'string' || typeof word2 !== 'string') {
    return false;
  }

  word1 = word1.toLowerCase().replaceAll(' ', '');
  word2 = word2.toLowerCase().replaceAll(' ', '');
  const len1 = word1.length;
  const len2 = word2.length;

  if (len1 !== len2) return false;

  for (let i = 0; i < len1; i++) {
    const char = word1[i];
    word2 = word2.replace(char, '');
  }

  return word2.length === 0;
};

const myWord1 = 'School master';
const myWord2 = 'The classroom';

console.log(
  `"${myWord1}" and "${myWord2}" is anagram? -> ${isAnagram(myWord1, myWord2)}`,
);
