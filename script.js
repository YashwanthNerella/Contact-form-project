document.getElementById("contactForm").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;

if(name === "" || email === ""){
    document.getElementById("error").innerText =
    "Please fill all required fields";
}
else{
    document.getElementById("error").innerText =
    "Form Submitted Successfully";
}

});

function addTask(){

let taskInput = document.getElementById("taskInput");

let li = document.createElement("li");

li.innerHTML =
taskInput.value +
' <button onclick="this.parentElement.remove()">Delete</button>';

document.getElementById("taskList").appendChild(li);

taskInput.value = "";

}