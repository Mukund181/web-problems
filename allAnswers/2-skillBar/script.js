
document.getElementById("btn").addEventListener("click",()=>{
    let skill = document.getElementById("skillName").value;
    let proficiency = Number(document.getElementById("prof").value);
    if(skill=="" || proficiency<=0) return;

    let container = document.getElementById("bars-container");
    let row = document.createElement("div");
    row.className = "skill-row";

    let name = document.createElement("div");
    name.className = "skill-name";
    name.textContent = skill;

    let barBg = document.createElement("div");
    barBg.className = "bar-bg";

    let barFill = document.createElement("div");
    barFill.className = "bar-fill";
    barFill.style.width = proficiency + "%";
    barFill.textContent = proficiency + "%";

    barBg.appendChild(barFill);
    row.appendChild(name);
    row.appendChild(barBg);
    container.appendChild(row);

    document.getElementById("skillName").value = "";
    document.getElementById("prof").value = "";
})
