const chatBox = document.getElementById("chatBox");
const input   = document.getElementById("messageInput");

// Load saved messages
let messages = JSON.parse(localStorage.getItem("chat")) || [];

function render() {
  chatBox.innerHTML = "";
  messages.forEach(msg => {
    const div = document.createElement("div");
    div.className = "message " + msg.type;
    div.textContent = msg.text;
    chatBox.appendChild(div);
  });
  chatBox.scrollTop = chatBox.scrollHeight;
}

render();

function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  // Add user message
  messages.push({ type: "user", text: text });
  input.value = "";
  render();

  // Save user message immediately
  localStorage.setItem("chat", JSON.stringify(messages));

  // Bot reply after short delay
  messages.push({ type: "bot", text: "Typing..." });
  render();
  setTimeout(() => {
    messages.pop();
    messages.push({ type: "bot", text: getReply(text) || "A representative will reply shortly." });
    localStorage.setItem("chat", JSON.stringify(messages));
    render();
  }, 600);
}

function clearChat() {
  messages = [];
  localStorage.removeItem("chat");
  render();
}

// Smart bot replies
function getReply(msg) {
  msg = msg.toLowerCase();

  if (msg.includes("appointment") || msg.includes("book")) {
    return "You can book an appointment from our Appointment page 📅";
  }
  if (msg.includes("doctor") || msg.includes("specialist")) {
    return "Visit our Find a Doctor page to search by specialty 🔍";
  }
  if (msg.includes("emergency") || msg.includes("urgent")) {
    return "For emergencies, call 123 immediately 🚑";
  }
  if (msg.includes("record") || msg.includes("history")) {
    return "You can access your medical records after logging in 📋";
  }
  if (msg.includes("payment") || msg.includes("insurance") || msg.includes("bill")) {
    return "For billing and insurance queries, visit our Payment page 💳";
  }
  if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey")) {
    return "Hello! 👋 How can I help you today?";
  }
  if (msg.includes("thank")) {
    return "You're welcome! Is there anything else I can help with? 😊";
  }
  if (msg.includes("telemedicine") || msg.includes("video") || msg.includes("online")) {
    return "Our Telemedicine service lets you consult doctors remotely 💻";
  }
  if (msg.includes("lab") || msg.includes("test") || msg.includes("result")) {
    return "Lab tests can be booked from the Lab Tests page 🧪";
  }

  return "Thanks for contacting us! A representative will be with you shortly 💙";
}
