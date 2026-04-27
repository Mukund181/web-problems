let timer = null;
let seconds = 0;
let minutes = 0;
let hours = 0;

function updateDisplay(){
    let h = hours < 10 ? "0"+hours : hours;
    let m = minutes < 10 ? "0"+minutes : minutes;
    let s = seconds < 10 ? "0"+seconds : seconds;
    document.getElementById("display").textContent = h + " : " + m + " : " + s;
}

document.getElementById("startBtn").addEventListener("click",()=>{
    if(timer !== null) return;
    timer = setInterval(()=>{
        seconds++;
        if(seconds >= 60){
            seconds = 0;
            minutes++;
        }
        if(minutes >= 60){
            minutes = 0;
            hours++;
        }
        updateDisplay();
    }, 1000);
})

document.getElementById("stopBtn").addEventListener("click",()=>{
    clearInterval(timer);
    timer = null;
})

document.getElementById("resetBtn").addEventListener("click",()=>{
    clearInterval(timer);
    timer = null;
    seconds = 0;
    minutes = 0;
    hours = 0;
    updateDisplay();
})
