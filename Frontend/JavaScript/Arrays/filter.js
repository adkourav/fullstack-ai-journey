// filter() in JavaScript

// 1. What is filter()?
7// filter() is a built-in array method in JavaScript used to filter elements from an array based on a condition.

// In simple words, filter() checks every element and keeps only those elements that satisfy the given condition.

// filter out the even number 

// write a function for even number and apllay filter 

function even(ele){
    if(ele%2!=0) return true;
    else return false;
}
let arr = [2,3,1,6,4,2,6,3,8,5,9];
console.log(arr);

let brr = arr.filter(even);
console.log("even num :-",brr);


// return element less than 5 using arrow function  

let brr1 = arr.filter((ele)=>{
    if(ele<5) return true;
    else return false ;
})
console.log("lessthan 5 :-",brr1)

//return the element less than 4 

let brr2 = arr.filter(ele => (ele<4) )
console.log(brr2)