const KEY = "prescriptions";
const listEl = document.getElementById("prescriptionsList");
const form = document.getElementById("prescriptionForm");
const currentUser = localStorage.getItem("currentUser");

function getData() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

function setData(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

function render() {
  const data = getData().filter((p) => p.user === currentUser);
  listEl.innerHTML = data.map((p, index) => `
    <article class="rx-card">
      <h3>${p.doctor}</h3>
      <p><strong>Date:</strong> ${p.date}</p>
      <p><strong>Medicines:</strong> ${p.medicines.join(", ")}</p>
      <div class="rx-actions">
        <button onclick="printPrescription(${index})">Print</button>
        <button onclick="deletePrescription(${index})">Delete</button>
      </div>
    </article>
  `).join("") || "<p>No prescriptions yet.</p>";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser) return alert("Please login first.");
  const all = getData();
  all.push({
    user: currentUser,
    doctor: document.getElementById("doctor").value.trim(),
    date: document.getElementById("date").value,
    medicines: document.getElementById("medicines").value.split(",").map((m) => m.trim()).filter(Boolean)
  });
  setData(all);
  form.reset();
  render();
});

window.deletePrescription = function (idx) {
  const all = getData();
  const userEntries = all.map((p, i) => ({...p, i})).filter((p) => p.user === currentUser);
  const originalIndex = userEntries[idx]?.i;
  if (originalIndex === undefined) return;
  all.splice(originalIndex, 1);
  setData(all);
  render();
};

window.printPrescription = function (idx) {
  const data = getData().filter((p) => p.user === currentUser)[idx];
  if (!data) return;
  const text = `Prescription\nDoctor: ${data.doctor}\nDate: ${data.date}\nMedicines: ${data.medicines.join(", ")}`;
  const w = window.open("", "_blank");
  w.document.write(`<pre>${text}</pre>`);
  w.print();
};

render();
