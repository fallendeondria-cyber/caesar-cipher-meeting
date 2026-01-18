// Given code (must be at the top)
const friend = "BRUTUS";
const shiftValue = 3;

// --------------------------------------------------
// Step 1
// Store the Latin alphabet in a variable with all letters in lowercase.
const alphabet = "abcdefghijklmnopqrstuvwxyz";

// --------------------------------------------------
// Step 2
// Find the index of the first letter of Caesar's friend.
const firstLetter = friend[0];
const index = alphabet.indexOf(firstLetter.toLowerCase());

// --------------------------------------------------
// Question 1
// Oh, I know B is the 2nd letter of the alphabet. Then, why the result is 1 instead of 2?
// Answer:
// JavaScript uses zero-based indexing, meaning counting starts at 0.
// Since "a" is index 0, "b" is index 1.

// --------------------------------------------------
// Step 3
// Shift the first letter by the shift value to encrypt it.
const newIndexWithoutWrap = index + shiftValue;
const encryptedFirstLetterWithoutWrap = alphabet[newIndexWithoutWrap];

// --------------------------------------------------
// Question 2
// If we continue shifting letters and go beyond the last letter "z",
// which operator could help us wrap around the alphabet?
// Answer:
// The modulus (%) operator allows wrapping around by keeping the index
// within the bounds of the alphabet length.

// --------------------------------------------------
// Step 4
// Determine the length of the alphabet.
const alphabetLength = alphabet.length;

// --------------------------------------------------
// Step 5
// Shift the first letter while wrapping around the alphabet if needed.
const newIndex = (index + shiftValue) % alphabetLength;
const encryptedFirstLetter = alphabet[newIndex];

// --------------------------------------------------
// Step 6
// Extract the first 3 characters from an encrypted message using slice.
const encryptedMessage = "EUXWXV";
const teaserMessage = encryptedMessage.slice(0, 3);
