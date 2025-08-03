// Task 1: Reverse a String (Without built-in reverse())
function reverseString(str) {
    let rev = ""; // Initialize properly
    for (let i = str.length - 1; i >= 0; i--) {
        rev += str[i]; // Append characters from end to start
    }
    return rev;
}

console.log(reverseString("hello")); // ✅ "olleh"

// Task 2: Find the Largest Number in an Array
function findLargest(arr) {
    let lar = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > lar) {
            lar = arr[i];
        }
    }
    return lar;
}

console.log(findLargest([3, 10, 7, 5])); // ✅ 10

// Challenge: Get the Middle Part of a String
function getMiddle(str) {
    if (str.length >= 2) {
        return str.slice(1, str.length - 1);
    } else {
        return ""; // Too short to have a middle
    }
}
console.log(getMiddle("hello")); // "ell"
console.log(getMiddle("React")); // "eac"
console.log(getMiddle("a"));     // ""
console.log(getMiddle("ab"));    // ""

// 📝 Task: Write a function that returns the middle character if the string length is odd, and two middle characters if it’s even.
function getExactMiddle(str) {
  if (str.length === 0) return "";

  const mid = Math.floor(str.length / 2);

  if (str.length % 2 === 0) {
    // even length
    return str.slice(mid - 1, mid + 1);
  } else {
    // odd length
    return str.slice(mid, mid + 1);
  }
}

console.log(getExactMiddle("hello")); // "l"
console.log(getExactMiddle("React")); // "a"
console.log(getExactMiddle("four"));  // "ou"
console.log(getExactMiddle("Go"));    // "Go"
console.log(getExactMiddle("A"));     // "A"
console.log(getExactMiddle(""));      // ""
