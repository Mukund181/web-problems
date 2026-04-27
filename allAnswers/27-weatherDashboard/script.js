const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

// Line Chart - Temperature
new Chart(document.getElementById("lineChart"),{
    type : "line",
    data : {
        labels : days,
        datasets : [{
            label : "Temperature °C",
            data : [32, 34, 30, 28, 33, 35, 31],
            borderColor : "rgba(255, 99, 132, 1)",
            backgroundColor : "rgba(255, 99, 132, 0.2)",
            fill : true,
            borderWidth: 2
        }]
    },
    options : {
        scales : { y : { beginAtZero : false } }
    }
})

// Bar Chart - Rainfall
new Chart(document.getElementById("barChart"),{
    type : "bar",
    data : {
        labels : days,
        datasets : [{
            label : "Rainfall (mm)",
            data : [5, 0, 12, 20, 3, 0, 8],
            backgroundColor : "rgba(54, 162, 235, 0.6)",
            borderWidth: 1
        }]
    },
    options : {
        scales : { y : { beginAtZero : true } }
    }
})

// Pie Chart - Conditions
new Chart(document.getElementById("pieChart"),{
    type : "pie",
    data : {
        labels : ["Sunny","Rainy","Cloudy"],
        datasets : [{
            data : [3, 2, 2],
            backgroundColor : [
                "rgba(255, 206, 86, 0.8)",
                "rgba(54, 162, 235, 0.8)",
                "rgba(153, 102, 255, 0.8)"
            ],
            borderWidth: 1
        }]
    }
})
