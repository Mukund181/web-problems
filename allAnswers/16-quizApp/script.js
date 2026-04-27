const questions = [
    {q:"What does HTML stand for?", options:["Hyper Text Markup Language","High Tech Modern Language","Hyper Transfer Markup Language","Home Tool Markup Language"], answer:0},
    {q:"Which tag is used for largest heading?", options:["<h6>","<heading>","<h1>","<head>"], answer:2},
    {q:"What does CSS stand for?", options:["Computer Style Sheets","Cascading Style Sheets","Creative Style System","Colorful Style Sheets"], answer:1},
    {q:"Which language is used for web interactivity?", options:["Python","Java","JavaScript","C++"], answer:2},
    {q:"What does DOM stand for?", options:["Document Object Model","Data Object Model","Document Order Model","Digital Object Model"], answer:0}
];

const quizArea = document.getElementById("quiz-area");

questions.forEach((item, index)=>{
    let block = document.createElement("div");
    block.className = "question-block";

    let p = document.createElement("p");
    p.textContent = (index+1) + ". " + item.q;
    block.appendChild(p);

    item.options.forEach((opt, i)=>{
        let label = document.createElement("label");
        let radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "q" + index;
        radio.value = i;
        label.appendChild(radio);
        label.appendChild(document.createTextNode(" " + opt));
        block.appendChild(label);
    })

    quizArea.appendChild(block);
})

document.getElementById("submitBtn").addEventListener("click",()=>{
    let score = 0;
    questions.forEach((item, index)=>{
        let selected = document.querySelector('input[name="q'+index+'"]:checked');
        if(selected && Number(selected.value) === item.answer){
            score++;
        }
    })
    document.getElementById("result").textContent = "Your Score : " + score + " / " + questions.length;
})
