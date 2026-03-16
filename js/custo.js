
document.getElementById("contactForm").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let phone = document.getElementById("phone").value.trim();
let message = document.getElementById("message").value.trim();

let valid = true;

document.getElementById("nameError").innerText="";
document.getElementById("emailError").innerText="";
document.getElementById("phoneError").innerText="";
document.getElementById("messageError").innerText="";

if(name === ""){
document.getElementById("nameError").innerText="Name is required";
valid = false;
}

let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){
document.getElementById("emailError").innerText="Enter valid email";
valid = false;
}

if(phone.length < 10){
document.getElementById("phoneError").innerText="Enter valid phone number";
valid = false;
}

if(message.length < 10){
document.getElementById("messageError").innerText="Message must be at least 10 characters";
valid = false;
}

if(valid){
alert("Form Submitted Successfully!");
document.getElementById("contactForm").reset();
}

});


