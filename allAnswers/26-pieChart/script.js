const ch = document.getElementById("chart");
const myChart = new Chart(ch,{
    type : "doughnut",
    data : {
        labels : ["Present","Absent","Leave"],
        datasets : [
            {
                label : "Attendance",
                data : [75, 15, 10],
                backgroundColor : [
                    "rgba(75, 192, 192, 0.8)",
                    "rgba(255, 99, 132, 0.8)",
                    "rgba(255, 206, 86, 0.8)"
                ],
                borderWidth: 1
            }
        ]
    }
})
