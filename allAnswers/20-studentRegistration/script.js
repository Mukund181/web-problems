document.getElementById("regForm").addEventListener("submit",function(e){
    e.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let gender = document.querySelector('input[name="gender"]:checked');
    let course = document.getElementById("course").value;
    let address = document.getElementById("address").value;

    if(!gender){
        alert("Please select gender");
        return;
    }

    alert("Registration Successful!\n\nName: "+name+"\nEmail: "+email+"\nGender: "+gender.value+"\nCourse: "+course+"\nAddress: "+address);
})
