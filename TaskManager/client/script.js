async function getData(){
    try {
        const response = await fetch("/api/tasks");
        if(!response.ok){
            throw new Error(response.status);
        }
        const data = await response.json();
        const list =document.getElementById("task-list");
        data.forEach((task)=>{
           const li=document.createElement("li");
           li.innerHTML=`${task.taskName} : ${task.deadline}`;
           list.appendChild(li);
        });
    }
    catch(e){
         console.log("error!");
    }
}
getData();



const btn= document.getElementById("add-task");


btn.addEventListener("click",()=>{
    const taskName = document.getElementById("task-name").value;
const deadline = document.getElementById("deadline").value.toString();
const obj =new Object();
obj.taskName=taskName;
obj.deadline=deadline;
    const task = document.createElement("li");
    task.innerHTML=`${taskName} : ${deadline}`;
    document.getElementById("task-list").appendChild(task);
    async function addTask(){
        try{
            const response = await fetch("/api/upload",{
                method : "POST",
                headers : {
                    "Content-type" : "application/json"
                },
                body : JSON.stringify(obj)
            })
            if(!response.ok){
                throw new Error("error!",response.status);
            }
            const data = await response.json();
            console.log(response.status);
        }
        catch(e){
            console.log("error!!")
        }
    }
    addTask();
})