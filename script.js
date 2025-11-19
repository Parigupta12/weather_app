
document.getElementById("getWeatherBtn").addEventListener("click", getWeather);

async function getWeather() {
  const city = document.getElementById("city").value.trim();
  const apiKey = "216f94a49ec28254a1bb3eda437eba27" ; // 🔹 replace with your OpenWeather API key
  const resultDiv = document.getElementById("result");

  if (!city) {
    resultDiv.innerHTML = "<p>⚠️ Please enter a city name!</p>";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === 200) {
      const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
      resultDiv.innerHTML = `
        <div style="text-align:center;">
          <img src="${icon}" alt="weather icon" width="100">
        </div>
        <h3>${data.name}, ${data.sys.country}</h3>
        <p><b>🌡️ Temperature:</b> ${data.main.temp} °C</p>
        <p><b>☁️ Condition:</b> ${data.weather[0].description.toUpperCase()}</p>
        <p><b>💧 Humidity:</b> ${data.main.humidity}%</p>
        <p><b>🌬️ Wind Speed:</b> ${data.wind.speed} m/s</p>
      `;
    } else {
      resultDiv.innerHTML = `<p>❌ City not found!</p>`;
    }
  } catch (error) {
    resultDiv.innerHTML = `<p>⚠️ Unable to fetch data. Check your internet or API key.</p>`;
  }
}
