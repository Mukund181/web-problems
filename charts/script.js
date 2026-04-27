const linechart = document.getElementById("temp");
Chart.defaults.color = 'rgb(67, 16, 16)';        // all text color
Chart.defaults.font.weight = 'bold';  // all text bold
const days=["Monday","Tuesday","Wednesday","Thursday","Friday"];
new Chart(linechart,{
      type : "line",
      data : {
        labels : days,
        datasets : [{
            label : "Temperature *C",
            data : [32,35,36,34,39],
            backgroundColor : "rgb(87, 67, 67)",
            borderWidth : 2,
            borderColor : "rgb(53, 37, 17)"
        }
        ]
      },
      options : {
        responsive : true,
        scales : {
            y : {
                beginAtZero : false
            }
        }
      }
})

const barchart =document.getElementById("rain");
new Chart(barchart,{
    type : "bar",
    data : {
        labels : days,
        datasets : [{
            label : "Rainfall (in mm)",
            data :  [120,150,100,80,160],
            backgroundColor : "rgb(187, 99, 99)",
            borderWidth : 2
        }]
    }
})

const types = ["Rainy","Cloudy","Sunny"]
const piechart = document.getElementById("distribution");
new Chart(piechart,{
    type : "pie",
    data : {
       labels : types,
       datasets : [
        {
            data : [2,1,2],
            label : "Frequency (in days)",
            borderWidth : 2
        }
    ]
    }
    
})