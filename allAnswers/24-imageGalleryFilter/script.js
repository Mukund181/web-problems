const filterBtns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".img-card");

filterBtns.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        let cat = btn.dataset.cat;
        cards.forEach((card)=>{
            if(cat === "all" || card.dataset.cat === cat){
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        })
    })
})
