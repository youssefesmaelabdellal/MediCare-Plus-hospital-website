const container = document.getElementById("recordsContainer");
const prescriptionContainer = document.getElementById("prescriptionContainer");
const welcomeUser = document.getElementById("welcomeUser");

const currentUser = localStorage.getItem("currentUser");

// لو مش عامل login
if (!currentUser) {
  container.innerHTML = "<p class='empty'>Please login first to view records.</p>";
  prescriptionContainer.innerHTML = "<p class='empty'>Please login first to view prescriptions.</p>";
} else {

  /* =====================
     👤 USER NAME
  ===================== */
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === currentUser);

  if(user){
    welcomeUser.textContent = "👋 Hello, " + user.firstName + " — Your Patient Records";
  }

  /* =====================
     🟦 APPOINTMENTS
  ===================== */
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  const userAppointments = appointments
    .map((a, index) => ({...a, index})) // نحفظ ال index الحقيقي
    .filter(a => a.user === currentUser);

  if (userAppointments.length === 0) {
    container.innerHTML = "<p class='empty'>No appointments yet</p>";
  } else {

    let html = "";

    userAppointments.forEach(a => {
      html += `
        <div class="card">
          <h3>${a.doctor}</h3>
          <p><strong>Date:</strong> ${a.date || "-"}</p>
          <p><strong>Time:</strong> ${a.time}</p>
          <p><strong>Status:</strong> ${a.status || "Pending"}</p>

          <button onclick="deleteAppointment(${a.index})">Delete</button>
        </div>
      `;
    });

    container.innerHTML = html;
  }


  /* =====================
     🟪 PRESCRIPTIONS
  ===================== */
  const prescriptions = JSON.parse(localStorage.getItem("prescriptions")) || [];

  const userPrescriptions = prescriptions.filter(p => p.user === currentUser);

  if (userPrescriptions.length === 0) {
    prescriptionContainer.innerHTML = "<p class='empty'>No prescriptions yet</p>";
  } else {

    let html2 = "";

    userPrescriptions.forEach(p => {
      html2 += `
        <div class="card">
          <h3>${p.doctor}</h3>
          <p><strong>Date:</strong> ${p.date || "-"}</p>
          <p><strong>Medicines:</strong> ${Array.isArray(p.medicines) ? p.medicines.join(", ") : (p.medicines || "-")}</p>
        </div>
      `;
    });

    prescriptionContainer.innerHTML = html2;
  }
}


/* =====================
   🗑 DELETE
===================== */
function deleteAppointment(index){

let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

appointments.splice(index,1);

localStorage.setItem("appointments", JSON.stringify(appointments));

location.reload();
}