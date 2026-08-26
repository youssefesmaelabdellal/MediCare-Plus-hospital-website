/* ============================================================
   caledar.js — Appointment Calendar Logic
   Features:
   - Renders a monthly calendar grid
   - Shows today's date highlighted
   - Displays time slots on day click
   - Books appointments to localStorage
   - Fully theme-aware (no hardcoded colors)
============================================================ */

/* ── DOM references ── */
const daysContainer = document.getElementById("days");
const monthYear     = document.getElementById("monthYear");
const slotsDiv      = document.getElementById("slots");

/* ── State ── */
let date     = new Date();
const today  = new Date(); // snapshot for "today" highlight

/* ── Render calendar grid ── */
function renderCalendar() {

  daysContainer.innerHTML = "";

  const year     = date.getFullYear();
  const month    = date.getMonth();

  /* First weekday of month (0=Sun … 6=Sat) */
  const firstDay  = new Date(year, month, 1).getDay();
  /* Total days in current month */
  const totalDays = new Date(year, month + 1, 0).getDate();

  /* Month + year label */
  monthYear.textContent =
    date.toLocaleString("default", { month: "long" }) + " " + year;

  /* Empty cells before day 1 */
  for (let i = 0; i < firstDay; i++) {
    daysContainer.innerHTML += `<div></div>`;
  }

  /* Day cells */
  for (let d = 1; d <= totalDays; d++) {

    const dayEl = document.createElement("div");
    dayEl.classList.add("day");
    dayEl.textContent = d;

    /* Highlight today with extra class */
    if (
      d === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    ) {
      dayEl.classList.add("today");
    }

    /* Click → select day & show slots */
    dayEl.addEventListener("click", () => {
      document.querySelectorAll(".day").forEach(el => el.classList.remove("active"));
      dayEl.classList.add("active");
      showSlots(year, month, d);
    });

    daysContainer.appendChild(dayEl);
  }
}

/* ── Show available time slots for a day ── */
function showSlots(year, month, day) {

  /* Date string for localStorage key */
  const dateStr = `${day}-${month + 1}-${year}`;

  slotsDiv.innerHTML = `<h3>Available Slots — ${day}</h3>`;

  const times = ["10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];

  /* Already-booked slots for this day */
  const allAppointments = JSON.parse(localStorage.getItem("appointments")) || [];
  const bookedTimes = allAppointments
    .filter(a => a.date === dateStr)
    .map(a => a.time);

  times.forEach(time => {
    const slot = document.createElement("div");
    slot.classList.add("slot");
    slot.textContent = time;

    if (bookedTimes.includes(time)) {
      /* Already booked — visual feedback, no double-booking */
      slot.classList.add("booked");
      slot.textContent = time + "  ✓ Booked";
    } else {
      slot.addEventListener("click", () => {
        bookAppointment(year, month, day, time, slot, dateStr);
      });
    }

    slotsDiv.appendChild(slot);
  });
}

/* ── Book an appointment ── */
function bookAppointment(year, month, day, time, slotEl, dateStr) {

  const user = localStorage.getItem("currentUser");

  if (!user) {
    alert("Please login first!");
    return;
  }

  /* Save to localStorage */
  const appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  appointments.push({
    user,
    doctor: "General Consultation",
    date: dateStr,
    time,
    status: "Pending"
  });
  localStorage.setItem("appointments", JSON.stringify(appointments));

  /* Visual confirmation — use CSS variable color, not hardcoded */
  slotEl.classList.add("booked");
  slotEl.textContent = time + "  ✓ Booked";
  slotEl.removeEventListener("click", () => {});

  alert("Appointment booked successfully!");
}

/* ── Month navigation ── */
document.getElementById("prev").addEventListener("click", () => {
  date.setMonth(date.getMonth() - 1);
  renderCalendar();
});

document.getElementById("next").addEventListener("click", () => {
  date.setMonth(date.getMonth() + 1);
  renderCalendar();
});

/* ── Init ── */
renderCalendar();
