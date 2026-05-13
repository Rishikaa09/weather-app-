# Weather App

A clean, professional weather application built with HTML, CSS, and JavaScript.

## Features

- 🌍 Search weather by city name
- 🌡️ Display current temperature and weather conditions
- 📊 Show detailed weather information (feels like, humidity, wind speed, pressure)
- 🎨 Clean, professional design with responsive layout
- ⚡ Real-time data from OpenWeatherMap API

## Project Structure

```
weather app/
├── index.html      # Main HTML file
├── styles.css      # CSS styles
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Setup Instructions

### 1. Get an API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Go to your API keys section
4. Copy your free API key

### 2. Add API Key to the App

Open `script.js` and replace `YOUR_API_KEY_HERE` with your actual API key:

```javascript
const API_KEY = 'your_actual_api_key_here';
```

### 3. Run the App

Simply open `index.html` in your web browser, or use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using VS Code Live Server extension
# Right-click index.html → Open with Live Server
```

Then navigate to `http://localhost:8000` in your browser.

## How to Use

1. **Search for a City**: Enter a city name in the search box and click "Search" or press Enter
2. **View Current Weather**: See temperature, weather description, and detailed metrics

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with responsive design
- **JavaScript (ES6+)**: Dynamic functionality and API integration
- **OpenWeatherMap API**: Real-time weather data

## Design Features

### Clean Interface
- White background with subtle shadows
- Professional typography using system fonts
- Clear visual hierarchy
- Minimal, distraction-free design

### Responsive Design
- Desktop view (optimized for large screens)
- Tablet view (medium screens)
- Mobile view (small screens)
- Touch-friendly interface

## API Reference

The app uses the OpenWeatherMap Current Weather API:
- Endpoint: `weather?q={city}&appid={API_KEY}&units=metric`

## Troubleshooting

### "Please add your OpenWeatherMap API key"
- Make sure you've replaced `YOUR_API_KEY_HERE` in `script.js` with your actual API key

### "City not found"
- Check the spelling of the city name
- Some cities may require full names (e.g., "New York" instead of just "York")

### Weather data not loading
- Check your internet connection
- Verify your API key is valid
- Make sure your API key has active quota (free tier has 60 calls/minute)

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Author

Created with ❤️ for weather enthusiasts!
