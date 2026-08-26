
const doctors = [

{
name: "Dr. Ahmed Hassan",
specialty: "Cardiology",
image: "https://randomuser.me/api/portraits/men/32.jpg",
bio: "Senior consultant in preventive and interventional cardiology."
},

{
name: "Dr. Sara Mohamed",
specialty: "Dermatology",
image: "https://randomuser.me/api/portraits/women/44.jpg",
bio: "Specialist in chronic skin conditions and cosmetic dermatology."
},

{
name: "Dr. Omar Ali",
specialty: "Neurology",
image: "https://randomuser.me/api/portraits/men/55.jpg",
bio: "Neurologist focused on migraine, epilepsy, and stroke follow-up."
},

{
name: "Dr. Nada Ibrahim",
specialty: "Pediatrics",
image: "https://randomuser.me/api/portraits/women/68.jpg",
bio: "Pediatric specialist with emphasis on growth and preventive care."
},

{
name: "Dr. Khaled Mahmoud",
specialty: "Cardiology",
image: "https://randomuser.me/api/portraits/men/77.jpg",
bio: "Cardiology consultant managing heart failure and hypertension."
}

];

const container =
document.getElementById("doctorContainer");

const searchInput =
document.getElementById("searchInput");

const specialtyFilter =
document.getElementById("specialtyFilter");

function displayDoctors(list) {

container.innerHTML = "";

list.forEach(doctor => {

container.innerHTML += `

<div class="doctor-card">

<img src="${doctor.image}">

<h3>${doctor.name}</h3>

<p>${doctor.specialty}</p>

<button class="book-btn" data-doctor="${doctor.name}">
Book Appointment
</button>
<button class="book-btn profile-btn" data-doctor="${doctor.name}">
View Profile
</button>

</div>

`;

});

}

displayDoctors(doctors);

/* Filtering */

function filterDoctors() {

const searchValue =
searchInput.value.toLowerCase();

const selectedSpecialty =
specialtyFilter.value;

const filtered = doctors.filter(doc => {

const matchName =
doc.name.toLowerCase()
.includes(searchValue);

const matchSpecialty =
selectedSpecialty === "all"
|| doc.specialty === selectedSpecialty;

return matchName && matchSpecialty;

});

displayDoctors(filtered);

}

searchInput.addEventListener(
"input",
filterDoctors
);

specialtyFilter.addEventListener(
"change",
filterDoctors
);

// Book appointment button
document.addEventListener("click", function(e) {
  if (e.target.classList.contains("book-btn")) {
    if (e.target.classList.contains("profile-btn")) {
      const doctor = doctors.find((d) => d.name === e.target.dataset.doctor);
      localStorage.setItem("selectedDoctorProfile", JSON.stringify(doctor));
      window.location.href = "../find doc page/doctor-profile.html";
      return;
    }
    const doctorName = e.target.dataset.doctor;
    window.location.href = "../Appointment/appointment.html?doctor=" + encodeURIComponent(doctorName);
  }
});
// Theme handled by navbar inline script
/* ========= PRESELECT FROM URL PARAMS (from home hero search) ========= */
(function() {
  const params = new URLSearchParams(window.location.search);
  const spec = params.get("specialty");
  const name = params.get("name");
  if (spec) {
    const opt = specialtyFilter.querySelector(`option[value="${spec}"]`) ||
                [...specialtyFilter.options].find(o => o.text === spec);
    if (opt) { specialtyFilter.value = opt.value; }
  }
  if (name) {
    searchInput.value = name;
  }
  if (spec || name) filterDoctors();
})();
