async function getWeather() {
  const location = document.getElementById("locationInput").value;
  const apiKey = "c6c5b8ada345403fa56154429251406";
  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Location not found");

    const data = await response.json();
    const tempC = data.current.temp_c;
    const condition = data.current.condition.text;

    document.getElementById("result").innerHTML = `
      <strong>${data.location.name}, ${data.location.country}</strong><br>
      Temperature: <strong>${tempC}°C</strong><br>
      Condition: ${condition}
    `;
  } catch (error) {
    document.getElementById("result").innerText = "Error: " + error.message;
  }
}
