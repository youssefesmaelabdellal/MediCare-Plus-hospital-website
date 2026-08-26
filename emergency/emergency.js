const btn = document.getElementById("getLocation");
const text = document.getElementById("locationText");

btn.addEventListener("click", () => {

if(!navigator.geolocation){
text.textContent = "Geolocation not supported";
return;
}

navigator.geolocation.getCurrentPosition(

(position)=>{
const lat = position.coords.latitude;
const lon = position.coords.longitude;

text.innerHTML = `
Latitude: ${lat} <br>
Longitude: ${lon} <br>
<a href="https://www.google.com/maps?q=${lat},${lon}" target="_blank">
Open in Google Maps 📍
</a>
`;
},

()=>{
text.textContent = "Unable to get location ❌";
}

);

});