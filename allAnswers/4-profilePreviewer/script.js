document.getElementById("nameInput").addEventListener("input",()=>{
    document.getElementById("prevName").textContent = document.getElementById("nameInput").value || "Your Name";
})

document.getElementById("emailInput").addEventListener("input",()=>{
    document.getElementById("prevEmail").textContent = document.getElementById("emailInput").value || "your@email.com";
})

document.getElementById("bioInput").addEventListener("input",()=>{
    document.getElementById("prevBio").textContent = document.getElementById("bioInput").value || "Your bio here...";
})

document.getElementById("colorInput").addEventListener("input",()=>{
    document.getElementById("profile-header").style.backgroundColor = document.getElementById("colorInput").value;
})
