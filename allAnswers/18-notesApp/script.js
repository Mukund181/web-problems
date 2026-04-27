let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes(){
    localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes(){
    const container = document.getElementById("notes-container");
    container.innerHTML = "";
    notes.forEach((note, index)=>{
        let card = document.createElement("div");
        card.className = "note-card";
        card.textContent = note;

        let delBtn = document.createElement("button");
        delBtn.textContent = "X";
        delBtn.className = "del-note";
        delBtn.addEventListener("click",()=>{
            notes.splice(index, 1);
            saveNotes();
            renderNotes();
        })

        card.appendChild(delBtn);
        container.appendChild(card);
    })
}

document.getElementById("addBtn").addEventListener("click",()=>{
    let text = document.getElementById("noteInput").value.trim();
    if(text === "") return;
    notes.push(text);
    saveNotes();
    renderNotes();
    document.getElementById("noteInput").value = "";
})

renderNotes();
