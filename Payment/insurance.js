const providers = ["AXA", "Allianz", "MetLife", "Bupa", "MedNet", "NextCare"];
const container = document.getElementById("providers");

container.innerHTML = providers
  .map((p) => `<button class="provider-card" data-provider="${p}">${p}</button>`)
  .join("");

document.addEventListener("click", (e) => {
  if (!e.target.classList.contains("provider-card")) return;
  document.querySelectorAll(".provider-card").forEach((el) => el.classList.remove("active"));
  e.target.classList.add("active");
  localStorage.setItem("selectedInsurance", e.target.dataset.provider);

  const pendingBooking = JSON.parse(localStorage.getItem("pendingBooking") || "null");
  if (pendingBooking) {
    pendingBooking.insuranceProvider = e.target.dataset.provider;
    localStorage.setItem("pendingBooking", JSON.stringify(pendingBooking));
  }
});
