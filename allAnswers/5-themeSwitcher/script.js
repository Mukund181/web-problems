const btn = document.getElementById("togglebtn");

// load saved preference
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    btn.textContent = "Dark Mode : ON";
}

btn.addEventListener("click",()=>{
    document.body.classList.toggle("dark");
    if(document.body.classList.contains("dark")){
        btn.textContent = "Dark Mode : ON";
        localStorage.setItem("theme","dark");
    } else {
        btn.textContent = "Dark Mode : OFF";
        localStorage.setItem("theme","light");
    }
})
