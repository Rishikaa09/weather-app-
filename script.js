// OpenWeatherMap API configuration
const API_KEY = 'YOUR_API_KEY_HERE'; // Get your free key from https://openweathermap.org/api
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const errorMessage = document.getElementById('errorMessage');
const cityName = document.getElementById('cityName');
const date = document.getElementById('date');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const weatherIcon = document.getElementById('weatherIcon');

// Weather emoji mapping
const weatherEmojis = {
  '01d': '☀️',
  '01n': '🌙',
  '02d': '⛅',
  '02n': '☁️',
  '03d': '☁️',
  '03n': '☁️',
  '04d': '☁️',
  '04n': '☁️',
  '09d': '🌧️',
  '09n': '🌧️',
  '10d': '🌦️',
  '10n': '🌧️',
  '11d': '⛈️',
  '11n': '⛈️',
  '13d': '❄️',
  '13n': '❄️',
  '50d': '🌫️',
  '50n': '🌫️'
};

// Event listeners
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    handleSearch();
  }
});

// Handle search
function handleSearch() {
  const city = searchInput.value.trim();
  if (city) {
    fetchWeather(city);
    searchInput.value = '';
  }
}

// Fetch current weather
async function fetchWeather(city) {
  try {
    clearError();

    if (API_KEY === 'YOUR_API_KEY_HERE') {
      showError('Please add your OpenWeatherMap API key to the code first!');
      return;
    }

    const response = await fetch(
      `${API_BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      if (response.status === 404) {
        showError('City not found. Please try again.');
      } else {
        showError('Failed to fetch weather data.');
      }
      return;
    }

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    showError('Error fetching weather data. Please try again.');
    console.error(error);
  }
}

// Display current weather
function displayWeather(data) {
  const { name, sys, main, weather, wind } = data;

  // Update city info
  cityName.textContent = `${name}, ${sys.country}`;
  date.textContent = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Update temperature and description
  temperature.textContent = `${Math.round(main.temp)}°C`;
  description.textContent = weather[0].main;
  feelsLike.textContent = `${Math.round(main.feels_like)}°C`;

  // Update weather icon
  const iconCode = weather[0].icon;
  weatherIcon.textContent = weatherEmojis[iconCode] || '☀️';

  // Update other details
  humidity.textContent = `${main.humidity}%`;
  windSpeed.textContent = `${wind.speed} m/s`;
  pressure.textContent = `${main.pressure} hPa`;
}

// Show error message
function showError(message) {
  errorMessage.textContent = message;
}

// Clear error message
function clearError() {
  errorMessage.textContent = '';
}

// Initialize with default city
window.addEventListener('load', () => {
  if (API_KEY !== 'YOUR_API_KEY_HERE') {
    fetchWeather('London');
  }
});
