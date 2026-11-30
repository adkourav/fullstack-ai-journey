// Event Listner :- agar main kisi element ko click karoon , ya fir hover karoon , ye element se mouse ko bahar kr doon , to kuch changes hoo 

// when i am click on pikachu so my color should be changed 
// so we give 2 arguments in eventlistner 

let x = document.getElementById("ele1"); //pikachu 
let y = document.getElementById("ele2"); // charizard
let z = document.getElementById("ele3"); // mewtwo 

// ele1 
x.addEventListener("click",function(){
    x.style.color = "yellow";
    x.style.backgroundColor= "red";
    // x.style.backgroundColor = "green";
});


//ele2
y.addEventListener("mouseenter",function(){
    y.style.color = "white";
    y.style.backgroundColor = "orange";
})
y.addEventListener("mouseleave",function(){
    y.style.color = "black";
    y.style.backgroundColor = "white";
})

// when i click on charizard then color change to mewtwo 
// create a event Listner of the charizard 
y.addEventListener("click", function(){
    z.style.color = "black";
    z.style.backgroundColor = "purple";
});


//ele3
// when i am click on mewtwo so the my pickachu is will change to bulbasur and change the color also 
z.addEventListener("click",function(){
    x.style.color = "white";
    x.style.backgroundColor = "green";
    x.innerHTML = "Bulbasur";
})