const ch = document.getElementById("chart");
const myChart = new Chart(ch,{
    type : "bar",
    data : {
        labels : ["CSE","ECE","ME","CE","IT","EEE"],
        datasets : [
            {
                label : "Number of Students",
                data : [120, 90, 75, 60, 110, 55],
                backgroundColor : [
                    "rgba(255, 99, 132, 0.6)",
                    "rgba(54, 162, 235, 0.6)",
                    "rgba(255, 206, 86, 0.6)",
                    "rgba(75, 192, 192, 0.6)",
                    "rgba(153, 102, 255, 0.6)",
                    "rgba(255, 159, 64, 0.6)"
                ],
                borderWidth: 1
            }
        ]
    },
    options : {
        scales : {
            y : {
                beginAtZero : true
            }
        }
    }
})
