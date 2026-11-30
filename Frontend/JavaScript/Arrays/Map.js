// map() in JavaScript:- 

// map() is a built-in array method in JavaScript that creates a new array by applying a function to every element of the original array.

// In simple words, map() is used when you want to perform an operation on every element of an array and store the results in a new array.

//IN SIMPLE WORDS:- 

// What is map()?

// map() is a built-in method in JavaScript used with arrays.
// In simple words, map() takes every element from an array, performs an operation on it and creates a new array with the results.a


// WITH OUT MAP 
// let arr = [1,6,3,8];

// console.log(arr);

// let brr=[];
// for (const ele of arr) {
//     brr.push(ele*2);
// }
// console.log(brr);


// using map and create a function 

function twice(ele){
    return ele*ele;
}
let arr1 = [1,4,8,6]
console.log(arr1)

let brr1 = arr1.map(twice);
console.log(brr1);


// using arrow function =>

let arr3 = [1,-3,5,2];
console.log(arr3);

let brr2 = arr3.map(ele => ele*ele*ele);
console.log(brr2);

console.log();
console.log("using 3 way :-");
console.log();

// we have 3 way to use map and apply thing using 1. create function , 2.write function in map collen 3. arrow function 

//1:- write a function to add 10 
function add10(ele){
    return ele+10;
}

let arr=[2,4,-5];
console.log("original array",arr);

arr = arr.map(add10);
console.log("using function",arr);

// 2:- write function inside it 

arr = arr.map(function(ele){
    return ele*ele;
})
console.log("2 method",arr);

// using arrow function 

arr = arr.map((ele)=>{
    return ele/10;
});
console.log("3rd method", arr);


// 4 th method 

arr= arr.map(ele=>ele*2);
console.log("4th method",arr);