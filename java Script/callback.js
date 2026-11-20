
// Callback Function in JavaScript:- 

// A Callback Function is simply a function that we pass as an argument to another function so that the other function can execute it.

// 1. Real-life Example
// Suppose you order food at a restaurant.

// You place your order.
// The restaurant prepares your food.
// When your food is ready, the waiter calls you.
// Here, calling you after the food is ready is like a callback.A


// Callback function ek esa function hota hai jo ek function ke ander pass hota hai 


function greet(){
    console.log("Hello Adarsh");
    // callback(); 
}

// another function 
function welcome (callback){
    console.log("welcome to javascript");

    // callback();
}

// welcome(greet)
welcome();
// greet();

greet(welcome());
