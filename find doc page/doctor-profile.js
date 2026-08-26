const card = document.getElementById("profileCard");
const doctor = JSON.parse(localStorage.getItem("selectedDoctorProfile") || "null");

if (!doctor) {
  card.innerHTML = "<p>No doctor selected. Go back to doctor list.</p>";
} else {
  card.innerHTML = `
    <img src="${doctor.image}" alt="${doctor.name}" />
    <h1>${doctor.name}</h1>
    <p><strong>Specialty:</strong> ${doctor.specialty}</p>
    <p>${doctor.bio || "Experienced specialist providing patient-centered care."}</p>
    <a class="btn btn-accent" href="../Appointment/appointment.html?doctor=${encodeURIComponent(doctor.name)}">Book with ${doctor.name}</a>
  `;
}
