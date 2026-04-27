document.getElementById("addBtn").addEventListener("click",()=>{
    let input = document.getElementById("taskInput");
    let task = input.value.trim();
    if(task === "") return;

    let li = document.createElement("li");
    li.className = "task-item";

    let span = document.createElement("span");
    span.textContent = task;

    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "del-btn";
    delBtn.addEventListener("click",()=>{
        li.remove();
    })

    li.appendChild(span);
    li.appendChild(delBtn);
    document.getElementById("taskList").appendChild(li);
    input.value = "";
})
