// Object in JavaScript:-

// An Object in JavaScript is a non-primitive (reference) data type used to store data in the form of key-value pairs.

// In simple words, an object stores multiple related properties and their values in a single variable.

// For example, we can store a student's name, age, city and marks inside one object.

// object is kind of like map/dictionary where we have key-values pair 

// create a object 

let details ={
    name: "Adarsh",
    age: 22,
    percentage: 67.9,

}

// for print the single elment of this object 

console.log(details.age);

// we can print the object in two diffrent way 1. direct using dot(.) [2. convert to string and print like this ]
// 2:- 
console.log(details['age']);

// change the value of your object elements

// 1:- directally change 
details.age = 28;
console.log(details.age);

// 2:- convert obj to string 

details['age'] = 30 ; 
console.log(details['age']);