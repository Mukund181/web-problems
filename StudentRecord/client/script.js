
console.log("started...");
const btn = document.getElementById("form-submit");

btn.addEventListener("click",(e)=>{
    e.preventDefault();
    const id = document.getElementById("prn").value;
    const name = document.getElementById("student-name").value;
    const cgpa = Number(document.getElementById("cgpa").value); 

    const obj = new Object();
    obj.id = id;
    obj.name = name;
    obj.cgpa=cgpa;

    async function sendData(){
        try {
            const response = await fetch("/api/upload",{
                method : "POST",
                headers : {
                    "Content-type" : "application/json"
                },
                body : JSON.stringify(obj)
            })
            if(!response.ok){
                throw new Error("error!");
            }
            const data = await response.json();
            console.log(response.status);
            window.localStorage.setItem("data",JSON.stringify(obj));
            window.location.href = 'target.html';
        }
        catch(e){
            console.log("Error, status : ",e.message);
        }
    }
    sendData();
})