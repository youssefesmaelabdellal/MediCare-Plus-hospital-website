// ================= ELEMENTS =================
const daysContainer = document.getElementById("days");
const monthYear = document.getElementById("monthYear");
const slotsDiv = document.getElementById("slots");

const form = document.getElementById("appointmentForm");
const message = document.getElementById("message");

let currentDate = new Date();
let selectedDate = null;
let selectedTime = null;

// ================= CALENDAR =================
function renderCalendar() {
  daysContainer.innerHTML = "";

  let year = currentDate.getFullYear();
  let month = currentDate.getMonth();

  monthYear.textContent =
    currentDate.toLocaleString("default", { month: "long" }) + " " + year;

  let firstDay = new Date(year, month, 1).getDay();
  let totalDays = new Date(year, month + 1, 0).getDate();

  // empty spaces
  for (let i = 0; i < firstDay; i++) {
    daysContainer.innerHTML += `<div></div>`;
  }

  for (let d = 1; d <= totalDays; d++) {
    let day = document.createElement("div");
    day.classList.add("day");
    day.textContent = d;

    let today = new Date();
    let checkDate = new Date(year, month, d);

    // منع الماضي
    if (checkDate < new Date(today.setHours(0,0,0,0))) {
      day.style.opacity = "0.3";
      day.style.pointerEvents = "none";
    }

    day.onclick = () => {
      document.querySelectorAll(".day").forEach(el =>
        el.classList.remove("active")
      );

      day.classList.add("active");

      selectedDate = `${d}-${month + 1}-${year}`;
      selectedTime = null;

      // اربط hidden input
      document.getElementById("selectedDate").value = selectedDate;

      showSlots();
    };

    daysContainer.appendChild(day);
  }
}

// ================= SLOTS =================
function showSlots() {
  slotsDiv.innerHTML = "<h4>Select Time</h4>";

  let times = ["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM"];

  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  times.forEach(time => {
    let slot = document.createElement("div");
    slot.classList.add("slot");
    slot.textContent = time;

    // check لو محجوز
    const isBooked = appointments.find(a =>
      a.date === selectedDate && a.time === time
    );

    if (isBooked) {
      slot.style.opacity = "0.4";
      slot.style.pointerEvents = "none";
      slot.textContent += " (Booked)";
    }

    slot.onclick = () => {
      document.querySelectorAll(".slot").forEach(s =>
        s.classList.remove("selected-slot")
      );

      slot.classList.add("selected-slot");
      selectedTime = time;

      // اربط hidden input
      document.getElementById("selectedTime").value = selectedTime;
    };

    slotsDiv.appendChild(slot);
  });
}

// ================= NAVIGATION =================
document.getElementById("prev").onclick = () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
};

document.getElementById("next").onclick = () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
};

renderCalendar();

// ================= SUBMIT =================
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const doctor = document.getElementById("doctor").value;

  if (!name || !email || !phone || !doctor) {
    message.textContent = "Please fill all fields!";
    message.style.color = "red";
    return;
  }

  if (!selectedDate || !selectedTime) {
    message.textContent = "Select date & time!";
    message.style.color = "red";
    return;
  }

  const currentUser = localStorage.getItem("currentUser");

  if (!currentUser) {
    message.textContent = "Please login first!";
    message.style.color = "red";
    return;
  }

  // منع التكرار
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  const exists = appointments.find(a =>
    a.doctor === doctor &&
    a.date === selectedDate &&
    a.time === selectedTime
  );

  if (exists) {
    message.textContent = "This slot is already booked!";
    message.style.color = "red";
    return;
  }

  // ================= GO TO PAYMENT =================
  const booking = {
    user: currentUser,
    name,
    email,
    phone,
    doctor,
    date: selectedDate,
    time: selectedTime
  };

  localStorage.setItem("pendingBooking", JSON.stringify(booking));

  message.textContent = "Redirecting to payment...";
  message.style.color = "#00cc99";

  setTimeout(() => {
    window.location.href = "../payment/payment.html";
  }, 800);
});