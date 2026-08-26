const form = document.getElementById("complaintForm");
const list = document.getElementById("list");

const currentUser = localStorage.getItem("currentUser");

// get stored data
let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

// عرض البيانات
function display() {

list.innerHTML = "";

if(complaints.length === 0){
list.innerHTML = "<p>No complaints yet</p>";
return;
}

complaints.forEach(c => {

list.innerHTML += `
<div class="card">
  <h4>${c.title}</h4>
  <p><strong>Type:</strong> ${c.type}</p>
  <p>${c.message}</p>
  ${c.rating ? `<p>${c.rating}</p>` : ""}
  <small>By: ${c.user}</small>
</div>
`;

});

}

display();

// submit
form.addEventListener("submit",(e)=>{
e.preventDefault();

if(!currentUser){
alert("Login first");
return;
}

const newComplaint = {
title: document.getElementById("title").value,
type: document.getElementById("type").value,
message: document.getElementById("message").value,
rating: document.getElementById("rating").value,
user: currentUser
};

complaints.push(newComplaint);

// save
localStorage.setItem("complaints", JSON.stringify(complaints));

// reset
form.reset();

// refresh
display();

});