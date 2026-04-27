const questions = document.querySelectorAll(".question");

questions.forEach((q)=>{
    q.addEventListener("click",()=>{
        let ans = q.nextElementSibling;
        // close all other answers
        document.querySelectorAll(".answer").forEach((a)=>{
            if(a !== ans) a.classList.remove("active");
        })
        ans.classList.toggle("active");
    })
})
