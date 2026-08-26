
const button = document.getElementById("startCallBtn");
const statusText = document.getElementById("statusText");
const videoBox = document.getElementById("videoBox");

let callActive = false;
let connecting = false;

button.addEventListener("click", function() {

  if (connecting) return; // prevent double click during connect

  if (!callActive) {
    // Start call
    connecting = true;
    button.disabled = true;
    statusText.textContent = "Connecting to doctor...";
    videoBox.style.background = "orange";

    setTimeout(function() {
      callActive = true;
      connecting = false;
      button.disabled = false;
      statusText.textContent = "Call Started (Live)";
      videoBox.style.background = "green";
      button.textContent = "End Call";
    }, 2000);

  } else {
    // End call
    callActive = false;
    statusText.textContent = "Call Ended";
    videoBox.style.background = "black";
    button.textContent = "Start Call";
  }

});
