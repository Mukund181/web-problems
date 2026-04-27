const numArea = document.getElementById("num-area");
const buttons = ["0","1","2","3","4","5","6","7","8","9"];

buttons.forEach((num)=>{
    document.getElementById(num).addEventListener("click",()=>{
        numArea.textContent += num;
    })
})

document.getElementById("dot").addEventListener("click",()=>{
    numArea.textContent += ".";
})

document.getElementById("add").addEventListener("click",()=>{
    numArea.textContent += "+";
})

document.getElementById("sub").addEventListener("click",()=>{
    numArea.textContent += "-";
})

document.getElementById("mul").addEventListener("click",()=>{
    numArea.textContent += "*";
})

document.getElementById("division").addEventListener("click",()=>{
    numArea.textContent += "/";
})

document.getElementById("eq").addEventListener("click",function(){
    const expression = numArea.textContent;
    try {
        const result = eval(expression);
        numArea.textContent = result;
    } catch(e) {
        numArea.textContent = "Error";
    }
})
