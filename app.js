// 🔑 API key OpenWeather
const apiKey = "c9c19bd772d0060d5d4036633dc98808";

// Form event
document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault(); // cegah reload
  getWeather();
});

// Tombol lokasi
document.getElementById("useLocation").addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude, longitude } = pos.coords;
      getWeatherByCoords(latitude, longitude);
    });
  } else {
    alert("Browser tidak mendukung geolocation.");
  }
});

// 🌦️ Ambil cuaca berdasarkan nama kota
async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) return;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=id`;
  fetchWeather(url);
}

// 🌍 Ambil cuaca berdasarkan koordinat
async function getWeatherByCoords(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=id`;
  fetchWeather(url);
}

// Fungsi utama fetch
async function fetchWeather(url) {
  try {
    const res = await fetch(url);
    const data = await res.json();

   if (data.cod === 404) {
  document.getElementById("note").textContent = "❌ Kota tidak ditemukan!";
} else {
  // Update elemen sesuai HTML
  document.getElementById("city").textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById("temp").textContent = `${data.main.temp}°C`;
  document.getElementById("desc").textContent = data.weather[0].description;
  document.getElementById("feels").textContent = `${data.main.feels_like}°C`;
  document.getElementById("hum").textContent = `${data.main.humidity}%`;
  document.getElementById("wind").textContent = `${data.wind.speed} m/s`;
  document.getElementById("icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  document.getElementById("note").textContent = `Data update: ${new Date(data.dt * 1000).toLocaleString()}`;

  //  Ganti background sesuai cuaca
  changeBackground(data.weather[0].main);
}

   

  } catch (err) {
    console.error(err);
    document.getElementById("note").textContent = "⚠️ Gagal mengambil data cuaca!";
  }
}

// ⏰ Clock
function updateClock() {
  const now = new Date();
  const sec = now.getSeconds();
  const min = now.getMinutes();
  const hr  = now.getHours();

  // analog
  document.getElementById("secondHand").style.transform = `translate(-50%, -100%) rotate(${sec * 6}deg)`;
  document.getElementById("minuteHand").style.transform = `translate(-50%, -100%) rotate(${min * 6}deg)`;
  document.getElementById("hourHand").style.transform   = `translate(-50%, -100%) rotate(${hr * 30 + min * 0.5}deg)`;

  // digital
  document.getElementById("digitalClock").textContent = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

//bg cuaca// 
function changeBackground(condition) {
  let bg1, bg2;

  switch (condition) {
    case "Clear":
      bg1 = "#f9d423"; // kuning cerah
      bg2 = "#ff4e50"; // orange
      break;
    case "Clouds":
      bg1 = "#757f9a"; // abu
      bg2 = "#d7dde8"; // putih kebiruan
      break;
    case "Rain":
    case "Drizzle":
      bg1 = "#3a6073"; // biru gelap
      bg2 = "#16222a"; // biru hitam
      break;
    case "Thunderstorm":
      bg1 = "#232526"; // abu gelap
      bg2 = "#414345"; // abu pekat
      break;
    case "Snow":
      bg1 = "#83a4d4"; // biru muda
      bg2 = "#b6fbff"; // putih kebiruan
      break;
    default:
      bg1 = "#0f1226"; // default
      bg2 = "#141a3a";
  }

  document.body.style.background = `linear-gradient(180deg, ${bg1}, ${bg2})`;
}
