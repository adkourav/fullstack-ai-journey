let s1 = document.getElementById("sq1");
s1.addEventListener("mouseenter",function(){
    let r = Math.floor(Math.random()*100);
    s1.innerHTML = `<h1>${r}<h1>`;
})
s1.addEventListener("mouseleave",function(){
    s1.innerHTML = `<h1>1<h1>`;
})

// double click :- dblclick it is use when you click double time  on your element so it change your properties or you can perform two diffrent - different opration on single element 

s1.addEventListener("dblclick",function(){
      let r1 = Math.floor(Math.random()*256);
    let r2 = Math.floor(Math.random()*256);
    let r3 = Math.floor(Math.random()*256);
    s1.style.backgroundColor = `rgb(${r1},${r2},${r3})`;
})


// for two/ three  color change in the second box 
let s2 = document.getElementById("sq2");
let clr = "green";
s2.addEventListener("mouseenter",function(){
    if(clr == "green"){;
    s2.style.backgroundColor = "green";
    clr = "red";
    }

    // for three colors 
    else if (clr == "red"){ // clr = red 
        s2.style.backgroundColor = "red";
        clr = "blue";
    }
    else { // clr = blue 
        s2.style.backgroundColor = "blue";
        clr = "green";

    }

})

s2.addEventListener("mouseleave",function(){
    s2.style.backgroundColor = "white";
})



// change the rendom colors in box 3 
// rgb(a,b,c) where a,b,c lies b/w 0 to 255 
// we do some thing on a,b,c for change the rendom color 

// select element 3rd 

let s3 = document.getElementById("sq3");

s3.addEventListener("mouseenter",function(){
    // create 3 rendom numbers 
    let r1 = Math.floor(Math.random()*256);
    let r2 = Math.floor(Math.random()*256);
    let r3 = Math.floor(Math.random()*256);
    s3.style.backgroundColor = `rgb(${r1},${r2},${r3})`;
})

s3.addEventListener("mouseleave",function(){
    s3.style.backgroundColor = "white";
})


// when you click on box 4 so its change the color of other 3 boxes 

let s4 = document.getElementById("sq4");
s4.addEventListener("click",function(){

    // first method you create a rendom number for each element 
    let r1 = Math.floor(Math.random()*256);
    let r2 = Math.floor(Math.random()*256);
    let r3 = Math.floor(Math.random()*256);

    // let r4 = Math.floor(Math.random()*256);
    // let r5 = Math.floor(Math.random()*200);
    // let r6 = Math.floor(Math.random()*100);

    // let r7 = Math.floor(Math.random()*173);
    // let r8 = Math.floor(Math.random()*216);
    // let r9 = Math.floor(Math.random()*230);
    
    // part of method 1 
//     s1.style.backgroundColor = `rgb(${r1},${r2},${r3})`;
//     s2.style.backgroundColor = `rgb(${r4},${r5},${r6})`;
//     s3.style.backgroundColor = `rgb(${r7},${r8},${r9})`;

// method 2 :- direct change in elemnts style 

        s1.style.backgroundColor = `rgb(${r1},255,255)`;
        s2.style.backgroundColor = `rgb(255,${r2},255)`;
        s3.style.backgroundColor = `rgb(255,255,${r3})`;
})

s4.addEventListener("mouseleave",function(){
    s1.style.backgroundColor = "white";
    s2.style.backgroundColor = "white";
    s3.style.backgroundColor = "white";
})