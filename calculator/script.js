

document.getElementById("0").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+=0
})
document.getElementById("1").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+=1
})

document.getElementById("2").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+=2
})

document.getElementById("3").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+=3
})

document.getElementById("4").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+=4
})

document.getElementById("5").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+=5
})

document.getElementById("6").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+=6
})

document.getElementById("7").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+=7
})

document.getElementById("8").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+=8
})

document.getElementById("9").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+=9
})

document.getElementById("dot").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+="."
})

document.getElementById("mod").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+="%"
})

document.getElementById("add").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+="+"
})

document.getElementById("mul").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+="*"
})

document.getElementById("division").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+="/"
})

document.getElementById("sub").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+="-"
})

document.getElementById("pow").addEventListener("click",()=>{
    document.getElementById("num-area").textContent+="^"
})

document.getElementById("eq").addEventListener("click",function(){
    const expression = document.getElementById("num-area").textContent;
    try {
        const result = eval(expression);
        document.getElementById("num-area").textContent = result;
    } catch(e) {
        document.getElementById("num-area").textContent = "Error";
    }
})
