const form = document.getElementById("contactForm");
const status = document.getElementById("status");

form.addEventListener("submit",(e)=>{
e.preventDefault();

const msg = {
name: document.getElementById("name").value,
email: document.getElementById("email").value,
subject: document.getElementById("subject") ? document.getElementById("subject").value : "",
message: document.getElementById("message").value
};

let messages = JSON.parse(localStorage.getItem("messages")) || [];

messages.push(msg);

localStorage.setItem("messages", JSON.stringify(messages));

status.textContent = "Message sent successfully!";
form.reset();
});