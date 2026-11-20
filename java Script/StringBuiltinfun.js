// buiill in function(method) in js 

let str = "   Adarsh Kourav   ";

//touppercase 
console.log(str.toUpperCase()); // its return a NEW string , [original string is not change ]

//tolowercase
console.log(str.toLowerCase());
console.log(str.length)
console.log(str);

// trim used for remove the extra spaces from the fromt and back side of string 

 console.log(str.trim());
 console.log(str.trimEnd());// remove space from end 
//  console.log(str.starttrim());

// indexof :- find the element of posetion of string 

console.log(str.indexOf('A'));

// slice:- we get a substring of the string between the specific indexing value 

let s2 = "shivkumarKourav";
console.log(s2.slice(0)); // we give starting index or ending index [if we give starting index only so its give complete string from the starting index ],
//{if we give starting or ending index so its give substring between both }

console.log(s2.slice(5))
console.log(s2.slice(3,9))
 

// split :- it is used to convert str to array 

let str2 = " Adarsh is a Studend ";

let arr=str2.split(' ');
console.log(arr);

