const input = document.querySelectorAll(".ip");
let chance = 0;

document.getElementById("start").addEventListener("click",()=>{
    document.getElementById("curr").textContent += "X";
    chance = 0;
    input.forEach(ips => ips.textContent = "");
    input.forEach(ips=>{
    ips.addEventListener("click",()=>{
        if(ips.textContent !== "") return;
        if(chance%2==0){
            ips.textContent="X";
            chance++;
            setTimeout(check, 100);
            document.getElementById("curr").textContent ="Current Player : O";
        }
        else {
            ips.textContent="O";
            chance++;
            setTimeout(check, 100);
            document.getElementById("curr").textContent = "Current Player : X";
        }
    })
})

})




const grid = document.getElementById("grid");

function check(){
    const cells = document.querySelectorAll(".ip");
    
    // All winning combinations
    const wins = [
        [0,1,2], [3,4,5], [6,7,8],  // rows
        [0,3,6], [1,4,7], [2,5,8],  // columns
        [0,4,8], [2,4,6]            // diagonals
    ];
    
    // Check each winning combination
    for(let combo of wins) {
        let a = cells[combo[0]].textContent;
        let b = cells[combo[1]].textContent;
        let c = cells[combo[2]].textContent;
        
        // If all 3 cells are same and not empty, someone won
        if(a === b && b === c && a !== "") {
            alert(a + " wins!");
            input.forEach(ips => ips.textContent = "");
            document.getElementById("curr").textContent = "Current Player : ";
            return;
        }
    }
}