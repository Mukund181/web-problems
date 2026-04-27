let isMonthly = true;
const btn = document.getElementById("togglebtn");
const prices = document.querySelectorAll(".price");

btn.addEventListener("click",()=>{
    isMonthly = !isMonthly;
    if(isMonthly){
        btn.textContent = "Monthly";
        prices.forEach((p)=>{
            p.textContent = "₹" + p.dataset.monthly + "/mo";
        })
    } else {
        btn.textContent = "Yearly";
        prices.forEach((p)=>{
            p.textContent = "₹" + p.dataset.yearly + "/yr";
        })
    }
})
