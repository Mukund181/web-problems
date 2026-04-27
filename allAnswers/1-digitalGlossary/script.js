
document.getElementById("btn").addEventListener("click",function(){
     let search = document.getElementById("searchBar").value.toLowerCase(); 
     let tb = document.getElementById("tb");
     let tgs = tb.getElementsByTagName("tr");
     for(let i=0;i<tgs.length;i++){
        let txt = tgs[i].textContent.toLowerCase();
        tgs[i].style.display = txt.includes(search) ? "" : "none";
     }
})
