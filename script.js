// const display = document.getElementById("answer");
// const clean = document.getElementById("clear");
// const buttonContainer = document.getElementById("container");
// const buttons = document.querySelectorAll("button");
// const clickToChange = document.getElementById("change");
// const dark = document.getElementById("black");


// clickToChange.addEventListener("click",function(){
//    buttonContainer.style.background = "black"
// });

// dark.addEventListener("click",function(){
//   buttonContainer.style.background = "white";
 
//  })
// buttons.forEach(button => {
//   button.addEventListener("click",() => {
//     const value = button.textContent;

//     if(value === "="){
//         calculate()
//     }else if(value === "C"){
//         clearDisplay()
//     }else if(value === "ch"){
//         clearDisplay()
//     }
//     else{
//         appendValue(value)
//     }
//   })
// });
 
// function appendValue(value){
//   display.value += value;
// };

// function clearDisplay(){
//    display.value = "";
// };

// function calculate(){
//     try{display.value = eval(display.value)

//     }catch{
//         display.value = "error"
//     }  
// };

const input = document.getElementById("answer");
const background = document.getElementById("change-color");
const buttons = document.querySelectorAll("button");
const colors = ["white","black"];
const lastColor = -1;

buttons.forEach(function(btn){
    btn.addEventListener("click",function(){
        const digit = btn.textContent;
        if(digit === "="){
         calculate()
        }else if(digit === "DEL"){
            clearDisplay()
        }else if(digit === "CH"){
            clearDisplay()
        }else{
            appendValue(digit)
        }
    })
});

function appendValue(digit){
    input.value += digit
};

function clearDisplay(){
   input.value = ""
};

function calculate(){
    try{input.value = eval(input.value)

    }catch{
        input.value = "error"
    }
};
background.addEventListener("click",function(){
    const color = Math.floor(Math.random() * colors.length)
     while(color === lastColor){
       color = Math.floor(Math.random() * colors.length)
     }
     const containerDiv = document.getElementById("container");
     containerDiv.style.backgroundColor = colors[color];
});

