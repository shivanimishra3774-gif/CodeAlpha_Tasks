let display= document.getElementById("display");
let numbers = document.querySelectorAll( ".number");
let operators = document.querySelectorAll(".operator");
let clear= document.querySelector(".clear");
let deletebtn= document.querySelector(".deletebtn");
let equalbtn= document.querySelector(".equalbtn");

numbers.forEach((number)=>{
    number.addEventListener("click",(e)=>{
        display.value +=e.target.innerText;
    });
});

operators.forEach((operator)=>{
    operator.addEventListener("click",(e)=>{
        display.value = display.value + e.target.innerText;
    });
});

clear.addEventListener("click",()=>{
    display.value="";
});

deletebtn.addEventListener("click",()=>{
    display.value=display.value.slice(0,-1);
});

equalbtn.addEventListener("click",()=>{
    display.value=eval(display.value);
});


