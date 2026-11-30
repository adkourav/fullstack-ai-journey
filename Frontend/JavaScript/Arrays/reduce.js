
// reduce() in JavaScript
// 1. What is reduce()?

// reduce() is a built-in array method in JavaScript used to combine all array elements and produce a single result.

// In simple words, reduce() takes array elements one by one, performs an operation and gives us one final value.

// For example:

// Calculate the sum of all numbers.
// Calculate the product of all numbers.
// Find the total marks of students.
// Calculate the total price of products.

let arr = [1,9,2,7,4,5,6,2,8];

console.log(arr);

let x = arr.reduce(function(a,b){
    return a+b;
})
console.log(x);

