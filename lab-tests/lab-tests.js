const tests = [
  {
    name: "Complete Blood Count (CBC)",
    price: "$50",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="26" y="6" width="12" height="16" rx="3" stroke="currentColor" stroke-width="3.5" fill="none"/>
      <path d="M22 22 L18 52 C18 54 20 56 22 56 L42 56 C44 56 46 54 46 52 L42 22Z" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linejoin="round"/>
      <circle cx="32" cy="42" r="5" stroke="currentColor" stroke-width="3" fill="none"/>
      <line x1="22" y1="32" x2="42" y2="32" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    name: "Blood Sugar Test",
    price: "$30",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 10 C32 10 16 28 16 40 C16 49 23 56 32 56 C41 56 48 49 48 40 C48 28 32 10 32 10Z" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linejoin="round"/>
      <path d="M24 40 C24 36 28 32 32 32" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  {
    name: "Liver Function Test",
    price: "$70",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 20 C10 20 14 12 24 12 C32 12 36 18 42 18 C50 18 54 14 54 14 C54 14 56 22 52 30 C48 38 40 44 32 46 C24 48 14 44 10 36 C6 28 10 20 10 20Z" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linejoin="round"/>
      <path d="M28 28 C28 28 30 32 34 30 C38 28 36 24 34 26" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  {
    name: "Kidney Function Test",
    price: "$65",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 10 C16 10 10 18 10 28 C10 38 16 52 24 52 C28 52 30 48 32 44 C34 48 36 52 40 52 C48 52 54 38 54 28 C54 18 48 10 40 10 C36 10 34 14 32 18 C30 14 28 10 24 10Z" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linejoin="round"/>
    </svg>`
  },
  {
    name: "Cholesterol Test",
    price: "$40",
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="22" stroke="currentColor" stroke-width="3.5" fill="none"/>
      <path d="M22 38 C22 38 24 44 32 44 C40 44 42 38 42 38" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M20 28 C20 24 24 22 28 24" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M44 28 C44 24 40 22 36 24" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
      <line x1="32" y1="18" x2="32" y2="14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <line x1="40" y1="20" x2="43" y2="17" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <line x1="24" y1="20" x2="21" y2="17" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  }
];

const container = document.getElementById("testsContainer");

function displayTests() {
  container.innerHTML = tests.map(test => `
    <div class="test-card">
      <div class="test-icon">${test.svg}</div>
      <h3>${test.name}</h3>
      <p>Price: ${test.price}</p>
      <button class="book-btn">Book Test</button>
    </div>
  `).join('');
}

displayTests();

document.addEventListener("click", function(e) {
  if (e.target.classList.contains("book-btn")) {
    alert("Test booked successfully!");
  }
});
