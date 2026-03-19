const weatherData = {
  "Hà Nội": {
    temperature: 25,
    humidity: 70,
    windspeed: 5,
    description: "Có mây",
    icon: "☁️"
  },
  "Hồ Chí Minh": {
    temperature: 32,
    humidity: 75,
    windspeed: 7,
    description: "Nắng",
    icon: "☀️"
  },
  "Đà Nẵng": {
    temperature: 28,
    humidity: 82,
    windspeed: 12,
    description: "Mưa rào",
    icon: "🌧️"
  }
};

const input = document.getElementById("cityInput");
const button = document.getElementById("btnSearch");
const result = document.getElementById("result");

button.addEventListener("click", function () {
  const city = input.value.trim();

  if (weatherData[city]) {
    const data = weatherData[city];

    result.innerHTML = `
      <h3>${city} ${data.icon}</h3>
      <p>Nhiệt độ: ${data.temperature}°C</p>
      <p>Độ ẩm: ${data.humidity}%</p>
      <p>Gió: ${data.windspeed} km/h</p>
      <p>${data.description}</p>
    `;
  } else {
    result.innerHTML = `<p class="error">Không tìm thấy thành phố!</p>`;
  }
});