const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const themeToggle = document.getElementById("themeToggle");

// Add Value
function appendValue(value){
    display.value += value;
}

// Clear Display
function clearDisplay(){
    display.value = "";
}

// Delete Last
function deleteLast(){
    display.value = display.value.slice(0,-1);
}

// Calculate
function calculate(){
    try{
        let expression = display.value;
        let result = eval(expression);

        historyList.innerHTML +=
        `<li>${expression} = ${result}</li>`;

        display.value = result;
    }
    catch{
        display.value = "Error";
    }
}

// Square Root
function squareRoot(){
    if(display.value==="") return;

    display.value =
    Math.sqrt(Number(display.value)).toFixed(4);
}

// Square
function square(){
    if(display.value==="") return;

    display.value =
    Math.pow(Number(display.value),2);
}

// Reciprocal
function reciprocal(){

    if(display.value==="0"){
        display.value="Error";
        return;
    }

    display.value =
    (1/Number(display.value)).toFixed(4);
}

// Copy Result
function copyResult(){

    navigator.clipboard.writeText(display.value);

    alert("Result Copied!");
}

// Clear History
function clearHistory(){
    historyList.innerHTML = "";
}

// Dark Mode
themeToggle.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeToggle.textContent="☀️ Light Mode";
    }
    else{
        themeToggle.textContent="🌙 Dark Mode";
    }

});

// Live Clock
function updateClock(){

    const now = new Date();

    document.getElementById("clock").innerHTML =
    now.toLocaleDateString() + " | " +
    now.toLocaleTimeString();

}

setInterval(updateClock,1000);
updateClock();

// Keyboard Support
document.addEventListener("keydown",(e)=>{

    if(!isNaN(e.key) || "+-*/.%".includes(e.key)){
        display.value += e.key;
    }

    if(e.key==="Enter"){
        calculate();
    }

    if(e.key==="Backspace"){
        deleteLast();
    }

    if(e.key==="Escape"){
        clearDisplay();
    }

});