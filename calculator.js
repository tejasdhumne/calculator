let num1El = document.getElementById("num1");
let num2El = document.getElementById("num2");
let operatorEl = document.getElementById("operator");
let resultEl = document.getElementById("result");

function calculate(){
    let val1 = parseInt(num1El.value);
    let val2 = parseInt(num2El.value);
    let operator = operatorEl.value;

    switch(operator){
        case "+":
           resultEl.textContent =`Your answer is: ${val1+val2}`;
            break;
         case "-":
            resultEl.textContent =`Your answer is: ${val1-val2}`;
            break;  
         case "*":
            resultEl.textContent =`Your answer is: ${val1*val2}`;
            break; 
             case "/":
             resultEl.textContent =`Your answer is: ${val1/val2}`;
            break;  
        default :
        console.log("enter operator");       
    }
}