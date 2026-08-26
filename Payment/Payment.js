const bookingInfo = document.getElementById("bookingInfo");
const form = document.getElementById("paymentForm");
const message = document.getElementById("message");

const method = document.getElementById("method");
const cardFields = document.getElementById("cardFields");

// load booking
const booking = JSON.parse(localStorage.getItem("pendingBooking"));

if (!booking) {
  bookingInfo.innerHTML = "No booking found!";
} else {
  bookingInfo.innerHTML = `
    <p><b>Doctor:</b> ${booking.doctor}</p>
    <p><b>Date:</b> ${booking.date}</p>
    <p><b>Time:</b> ${booking.time}</p>
  `;
}

// hide card fields initially
cardFields.style.display = "none";

method.addEventListener("change", () => {
  if (method.value === "card") {
    cardFields.style.display = "block";
  } else {
    cardFields.style.display = "none";
  }
});

// submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!method.value) {
    message.textContent = "Select payment method!";
    message.style.color = "red";
    return;
  }

  // fake validation
  if (method.value === "card") {
    const cardNumber = document.getElementById("cardNumber").value;

    if (cardNumber.length < 8) {
      message.textContent = "Invalid card!";
      message.style.color = "red";
      return;
    }
  }

  if (method.value === "insurance" && !booking?.insuranceProvider) {
    message.textContent = "Choose an insurance provider first from the insurance page.";
    message.style.color = "orange";
    return;
  }

  // save appointment finally
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  appointments.push({
    ...booking,
    id: Date.now(),
    status: "confirmed",
    payment: method.value
  });

  localStorage.setItem("appointments", JSON.stringify(appointments));

  // clear temp
  localStorage.removeItem("pendingBooking");

  message.textContent = "Payment Successful ✅";
  message.style.color = "#00ffcc";

  setTimeout(() => {
    window.location.href = "../records/records.html";
  }, 1500);
});