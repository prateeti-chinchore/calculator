//[single state]
const mystate = {
    firstOperand : "",
    secondOperand : "",
    operator : null,
    input : "",
    justEvaluated : false

}

//[operator object]
//an object that maps operators with functions
const operate = {
    '+': (a,b) => a + b,
    '-': (a,b) => a - b,
    '*': (a,b) => a * b,
    '/': (a,b) => a / b,
    '!=': (a,b) => a != b,
    '^': (a,b) => a ^ b,
    '>': (a,b) => a > b,
    '<': (a,b) => a < b,
    '>=': (a,b) => a >= b,
    '<=': (a,b) => a <= b,
    'AND': (a,b) => a & b,
    'OR': (a,b) => a | b,
    'NOT': (a) => ~a
}

//[DOM elements]
let button_clicked = document.getElementById('button-container');
button_clicked.addEventListener('click', (e)=>{
    console.log("button clicked");

    

    const btn = e.target.closest('button');
    if (!btn) return;
    const {type ,  value} = btn.dataset;
     if (type === "number"){
        handleNumber(value);
     }
     if (type === "operator"){
        handleOperator(value);
     }
     if (type === "action"){
        if (value === 'CC'){
            handleClear();
        }
        else if (value === 'DEL'){
            handleDelete();
        }
        else {
            handleEquals();
        }
     }

     input.textContent = mystate.input;
});

//calculate function
function calculate(mystate){
    const {firstOperand, secondOperand, operator} = mystate;
    console.log(firstOperand, secondOperand, operator);

    if (!operator) return;
    const operation = operate[operator];
    return operator === "NOT" ? (operation(Number(firstOperand))) : operation(Number(firstOperand), Number(secondOperand))


}

//handler functions
function handleClear(){
    console.log("clear")
    mystate.firstOperand = '',
    mystate.secondOperand = '',
    mystate.input = '',
    mystate.operator = null
}

//this delete works fine with numbers, but not with operator, check this.
function handleDelete(){
    if (mystate.operator === null){
        mystate.firstOperand = mystate.firstOperand.slice(0,-1);
        mystate.input = mystate.input.slice(0,-1);

    }
    else if (mystate.operator !== null){
        const opLength = mystate.operator.length;
        mystate.operator = null;
        mystate.input = mystate.input.slice(0,-opLength);
    }
    
        mystate.secondOperand = mystate.secondOperand.slice(0,-1);
   
    
}

//records numbers and updates display
function handleNumber(num){
    if (mystate.operator === null){
        mystate.firstOperand += num;
    }
    else{
        mystate.secondOperand += num;
    }
    mystate.input += num;
}

//records operator and updates display
function handleOperator(op){
    if(mystate.firstOperand === "")return;
    mystate.operator = op;
    mystate.input += op;
    }

function handleEquals(){
    if (mystate.input === null) return;
    const result = calculate(mystate);
    console.log(result);
    mystate.input = String(result);
    mystate.firstOperand = result;
    mystate.secondOperand = "";
    mystate.operator = null;
    mystate.justEvaluated = true

}
