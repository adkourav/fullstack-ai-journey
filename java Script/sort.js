// sorting :- it is also a built in function it is used for sort or arrenge your array in assending or decending order 

let arr = [1,9,2,7,4];
console.log(arr);

// sort array in assending order 
arr = arr.sort();
console.log(arr);

// sort array in decending order 
// custom comparetable for 

arr = arr.sort((a,b) => b-a)
console.log(arr);

// if you have different type of elemnts and then you perfornm a simple sorting so its provide a wrong sorted array 

 arr1 = [1,-9,-2,4,7]
arr1 = arr1.sort();

console.log(arr1); // [-2,-9,1,4,7] galat sorting deta hai 

// for the correct sorting we use custom cumpareatable 

arr1 = arr1.sort((a,b) => a-b);
console.log(arr1); // [ -9, -2, 1, 4, 7 ] now its give a correct sorting 


