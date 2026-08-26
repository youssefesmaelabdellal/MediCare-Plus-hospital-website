
function resetPassword(){

const email = document.getElementById("email").value;
const newPass = document.getElementById("newPassword").value;

let users = JSON.parse(localStorage.getItem("users")) || [];

const index = users.findIndex(u => u.email === email);

const msg = document.getElementById("msg");
const container = document.querySelector(".container");

if(index !== -1){

// animation success
container.style.transform = "rotateY(10deg) scale(1.05)";
container.style.boxShadow = "0 0 30px #00ffcc";

users[index].password = newPass;
localStorage.setItem("users", JSON.stringify(users));

msg.style.color = "#00ffcc";
msg.textContent = "Password updated successfully!";

setTimeout(()=>{
container.style.transform = "rotateY(0deg) scale(1)";
container.style.boxShadow = "0 15px 35px rgba(0,0,0,0.3)";
},1000);

}else{

// error animation
container.style.transform = "translateX(-10px)";

setTimeout(()=>{
container.style.transform = "translateX(10px)";
},100);

setTimeout(()=>{
container.style.transform = "translateX(0)";
},200);

msg.style.color = "#ff4d4d";
msg.textContent = "Email not found!";

}

}