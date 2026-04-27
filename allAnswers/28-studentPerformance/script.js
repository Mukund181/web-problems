// Bar Chart - Subject Marks
new Chart(document.getElementById("marksChart"),{
    type : "bar",
    data : {
        labels : ["Maths","DBMS","OS","Web Dev","DAA"],
        datasets : [{
            label : "Marks (out of 100)",
            data : [85, 78, 92, 88, 74],
            backgroundColor : [
                "rgba(255, 99, 132, 0.6)",
                "rgba(54, 162, 235, 0.6)",
                "rgba(255, 206, 86, 0.6)",
                "rgba(75, 192, 192, 0.6)",
                "rgba(153, 102, 255, 0.6)"
            ],
            borderWidth: 1
        }]
    },
    options : {
        scales : { y : { beginAtZero : true, max : 100 } }
    }
})

// Doughnut Chart - Attendance
new Chart(document.getElementById("attendanceChart"),{
    type : "doughnut",
    data : {
        labels : ["Present","Absent","Leave"],
        datasets : [{
            data : [80, 12, 8],
            backgroundColor : [
                "rgba(75, 192, 192, 0.8)",
                "rgba(255, 99, 132, 0.8)",
                "rgba(255, 206, 86, 0.8)"
            ],
            borderWidth: 1
        }]
    }
})

// Line Chart - Semester Progress
new Chart(document.getElementById("progressChart"),{
    type : "line",
    data : {
        labels : ["Sem 1","Sem 2","Sem 3","Sem 4"],
        datasets : [{
            label : "CGPA",
            data : [7.5, 8.0, 8.3, 8.7],
            borderColor : "rgba(153, 102, 255, 1)",
            backgroundColor : "rgba(153, 102, 255, 0.2)",
            fill : true,
            borderWidth: 2
        }]
    },
    options : {
        scales : { y : { beginAtZero : false, min : 5, max : 10 } }
    }
})
