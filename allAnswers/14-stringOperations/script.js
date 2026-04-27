const result = document.getElementById("result");
const input = document.getElementById("strInput");

document.getElementById("reverseBtn").addEventListener("click",()=>{
    let str = input.value;
    result.textContent = "Reversed : " + str.split("").reverse().join("");
})

document.getElementById("upperBtn").addEventListener("click",()=>{
    let str = input.value;
    result.textContent = "Uppercase : " + str.toUpperCase();
})

document.getElementById("lowerBtn").addEventListener("click",()=>{
    let str = input.value;
    result.textContent = "Lowercase : " + str.toLowerCase();
})

document.getElementById("lengthBtn").addEventListener("click",()=>{
    let str = input.value;
    result.textContent = "Length : " + str.length;
})
