  console.log("hello bhai ");

  let a = 6 ; 
  console.log(a*a);

  // for select the query or element of the html 
  // its give only a first element of your code if have a multiple same elemnt 

  let x = document.querySelector("h1");
  console.log(x); // o/p:- <h1>hello one </h1>

  // for select all h1 teg we use 

  let y = document.querySelectorAll("h1");
  console.log(y); // its create nodelist and give all h1 tegs 

  // applyng the color stylling 

  let x1 = document.querySelector("h2");
  setTimeout(function(){
    x1.style.color = "red"; // red color 
    x1.style.backgroundColor = "black";
    x1.style.fontFamily = "Gill Sans";
  },4000);


// change HTML using js 
// change text 

let z = document.querySelector("h1");
// Changed come after 2 sec 

setTimeout(function(){
  z.innerHTML = "Changed";
},2000);


  