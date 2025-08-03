// Write a function that takes a string and capitalizes the first letter only.
function capitalizeFirst(str){  
    console.log(str[0].toUpperCase() + str.slice(1))
}
capitalizeFirst("hello world");

// Write a function that counts how many vowels are in the string.
function countVowels(str) {
    let vowelCount = 0;
    const vowels = "aeiou";

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i].toLowerCase())) {
            vowelCount++;
        }
    }
    return vowelCount;
}

console.log(countVowels("hello"));    // 2
console.log(countVowels("ReactJS"));  // 2

// Write a function that takes an array and returns a new array of numbers > 10.
function filterGreaterThanTen(arr){
    const filtered = arr.filter((a) => (a > 10));
    return filtered;
}
console.log(filterGreaterThanTen([3, 12, 7, 15, 9]));

// Write a function that removes duplicate values from an array and returns a new array with unique values.
function removeDuplicates(arr) {
    const unique = [...new Set(arr)];
    return unique;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); // [1, 2, 3, 4]
console.log(removeDuplicates(["a", "b", "a"]));   // ["a", "b"]

// A palindrome reads the same forwards and backwards (e.g. "madam", "racecar").
function isPalindrome(str){
    let rev = "";
    for(i = str.length - 1; i >= 0; i--){
        rev += str[i];
    }
    console.log(rev);
    console.log(str === rev);
}
isPalindrome("madam"); // Outputs: "madam", true

//  Find the Second Largest Number in an Array
function secondLargest(arr) {
    const unique = [...new Set(arr)];
    if (unique.length < 2) return null;

    unique.sort((a, b) => b - a); // descending
    return unique[1];
}

console.log(secondLargest([3, 10, 7, 5]));     // 7
console.log(secondLargest([12, 12, 10]));      // 10
console.log(secondLargest([5]));              // null
