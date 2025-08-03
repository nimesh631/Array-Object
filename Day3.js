// Day 3: Arrays, Loops, and Logic Practice
// Write a function that returns a new array where every number is squared.
function squareAll(arr){
    let sq = arr.map((a) => a ** 2);
    return sq;
}
console.log(squareAll([1, 2, 3, 4])); // [1, 4, 9, 16]


// Write a function that returns the sum of all numbers in an array.
function sumAll(arr){
    let sum = 0;
    arr.forEach(a => {
         sum =sum + a ;
    });
    return sum;
}

console.log(sumAll([1, 2, 3, 4])); // 10
console.log(sumAll([]));           // 0

// Write a function that returns an array of only the even numbers/ greater than 3.
function getEvenNumbers(arr){
   return arr.filter((a) => a>3)  //[4,5,6]
//    return arr.map((a) => a>3)  //[false,false,false,true,true]

}
console.log(getEvenNumbers([1, 2, 3, 4, 5, 6])); // [2, 4, 6]
getEvenNumbers([1, 3, 5]);          // []

// Write a function that:
// Filters even numbers from an array
// Squares only the even numbers
// Returns a new array of the squared even numbers
function sqEven(arr){
    return arr.filter(num => num % 2 === 0).map(n => n ** 2);
}

console.log(sqEven([10, 11, 12, 13, 14])); // [100, 144, 196]

