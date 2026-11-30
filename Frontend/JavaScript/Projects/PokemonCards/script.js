// img links :- 
// "https://i.pinimg.com/736x/a0/14/17/a01417ddd23c220cc46a40cf0de5a219.jpg",
// "https://i.pinimg.com/736x/ca/6f/e8/ca6fe857ac42642ace9bfb80ae6437f4.jpg",
// "https://i.pinimg.com/736x/40/45/1e/40451ecb9eb4be1ffc21f59627cbadb9.jpg",
// "https://i.pinimg.com/736x/1c/f9/ae/1cf9aec5befe713dbbb770efd58b14ed.jpg",
// "https://i.pinimg.com/736x/96/82/09/968209f944c964fc4422fb1dd2a87979.jpg",
// "https://i.pinimg.com/736x/bd/17/b7/bd17b75e43cada36aab1e1c7a24b137b.jpg"


// ** for random image creation we write all image link in array as a STRING form **//
// ** and using the indexing we gentare rendom images **//

let main = document.getElementById("main");
let arr = 
["https://i.pinimg.com/736x/a0/14/17/a01417ddd23c220cc46a40cf0de5a219.jpg",
"https://i.pinimg.com/736x/ca/6f/e8/ca6fe857ac42642ace9bfb80ae6437f4.jpg",
"https://i.pinimg.com/736x/40/45/1e/40451ecb9eb4be1ffc21f59627cbadb9.jpg",
"https://i.pinimg.com/736x/1c/f9/ae/1cf9aec5befe713dbbb770efd58b14ed.jpg",
"https://i.pinimg.com/736x/96/82/09/968209f944c964fc4422fb1dd2a87979.jpg",
"https://i.pinimg.com/736x/bd/17/b7/bd17b75e43cada36aab1e1c7a24b137b.jpg"
];

let s = "";
for(let i = 1 ; i <= 52 ; i++){

    let r = Math.floor(Math.random()*arr.length)
    s += `<div class="card"><img src =${arr[r]}></div>`;
}
main.innerHTML = s;




// 
// var main = document.getElementById("main");
// // using the loop we print multiple times 

// var s = "";
// for(let i=1 ; i<=52; i++){

//     // for random number for each box 
//     let r = Math.floor(Math.random()*10);
//     s += `<div class="card"><h1>${r}</h1></div>`;
//     // s+= `<div class="card"><img src="https://i.pinimg.com/736x/a0/14/17/a01417ddd23c220cc46a40cf0de5a219.jpg"></div>`;
// }
// main.innerHTML = s ; 
