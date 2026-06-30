<h1 align="center">☀️ ClimaCast - A Real Time Weather Forecast Application</h1>
<p align="center">
  <img src="https://img.shields.io/badge/React-19.1-61DAFB?logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-6.3-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/TailwindCSS-4.1-06B6D4?logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Framer%20Motion-12.18-EF47B6?logo=framer&logoColor=white" />
</p>

**ClimaCast** is a modern, desktop-optimized weather application that delivers accurate real-time weather data and 5-day forecasts using the OpenWeatherMap API. Built with scalability and clean design in mind, this app integrates geolocation support, animated UI transitions, responsive components, and a gradient background that adapts to the current weather type. Designed with a developer-first mindset, it is a polished and complete project.

---

## 📦 Product Description

ClimaCast is a fully functional weather forecasting web application that allows users to:

- 🔍 **Search by City** — Type any city name worldwide to view its current weather and forecast.
- 📍 **Geolocation Support** — Uses the browser's Geolocation API to instantly fetch weather for your current location.
- 📅 **5-Day Forecast** — Horizontal scroll layout with daily weather conditions at 12:00 PM each day.
- 🌈 **Dynamic Backgrounds** — Weather-based gradient backgrounds (Clear, Clouds, Rain, Thunderstorm, Snow, Fog, etc.) that visually reflect the current atmosphere.
- 🔄 **Loading States** — Animated loader (spinner) shown while fetching data for smooth user feedback.
- ⚡ **Smooth Animations** — Framer Motion-powered transitions on weather card renders for a premium feel.
- 🛡️ **Error Handling** — Robust error handling for invalid city names, API failures, and geolocation denials.
- 📱 **Responsive Design** — Adapts gracefully to different screen sizes using Tailwind CSS utilities.

From its clean UI to robust error handling, ClimaCast is built to reflect both practical functionality and visual appeal. This project demonstrates proficiency in frontend engineering, API integration, modern styling techniques, and state management.

---

## 🔑 Key Features

| Feature | Description |
|---------|-------------|
| **🔍 Search by City** | Users can type a city name to view its current weather and forecast. |
| **📍 Use My Location** | Browser geolocation API fetches weather for your current location. |
| **📅 5-Day Forecast** | Horizontal row with weather conditions at 12:00 PM each day. |
| **🌈 Dynamic Backgrounds** | Gradient backgrounds adapt to weather type (Clear, Clouds, Rain, Thunderstorm, Snow, Fog). |
| **🔄 Loading State** | Animated spinner during data fetching for smooth UX. |
| **⚡ Framer Motion Animations** | Smooth transitions on weather card render. |
| **🌙 Error Handling** | Graceful handling of API errors, invalid cities, and denied permissions. |
| **🎨 shadcn/ui Components** | Polished, reusable UI components for consistent design. |

---

## 🏗️ Architecture & Project Structure

```
ClimaCast/
├── public/              # Static assets (favicon, icons)
├── src/
│   ├── components/
│   │   ├── ui/          # shadcn/ui components (Button, Input)
│   │   ├── WeatherCard.tsx   # Current weather display card
│   │   └── ForecastRow.tsx   # 5-day forecast horizontal scroll
│   ├── lib/
│   │   └── utils.ts     # Utility functions (cn helper for Tailwind)
│   ├── App.tsx          # Main application component & logic
│   ├── main.tsx         # Entry point (React DOM render)
│   ├── index.css        # Global styles & Tailwind directives
│   └── vite-env.d.ts    # Vite environment type definitions
├── .env                 # Environment variables (API key) — not tracked
├── .gitignore           # Git ignore rules
├── package.json         # Dependencies & scripts
├── vite.config.ts       # Vite build configuration
├── tailwind.config.ts   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
├── components.json      # shadcn/ui configuration
└── README.md            # Project documentation
```

### Component Breakdown

- **`App.tsx`** — Central state manager. Handles:
  - OpenWeatherMap API calls (current weather + 5-day forecast)
  - Browser geolocation integration
  - City search input handling
  - Loading & error states
  - Dynamic background gradient selection based on weather type

- **`WeatherCard.tsx`** — Displays current weather data:
  - Temperature, feels-like, weather description, humidity, wind speed
  - Framer Motion entry animation

- **`ForecastRow.tsx`** — Renders the 5-day forecast:
  - Filters forecast data to 12:00 PM readings for clean daily representation
  - Horizontal scroll layout with responsive breakpoints

- **`Button.tsx` & `Input.tsx`** — shadcn/ui primitives for consistent, accessible UI controls.

---

## 🛠️ Tech Stack

| Tech | Purpose |
|------|---------|
| **React 19** | UI library with functional components & hooks |
| **TypeScript 5.8** | Static typing for safer, scalable code |
| **Vite 6.3** | Lightning-fast development build tool with HMR |
| **Tailwind CSS 4.1** | Utility-first CSS framework for rapid styling |
| **shadcn/ui** | Prebuilt, accessible, themeable UI components |
| **Framer Motion** | Declarative animation library for smooth transitions |
| **OpenWeatherMap API** | Real-time weather & forecast data |
| **Lucide React** | Modern, consistent icon set |
| **date-fns** | Lightweight date formatting utilities |
| **ESLint 9** | Code linting with React & TypeScript rules |

---

## 🔌 API Integration

ClimaCast consumes the **OpenWeatherMap API** via two endpoints:

1. **Current Weather** — `/data/2.5/weather` — Returns real-time temperature, humidity, wind speed, weather description, and coordinates.
2. **5-Day Forecast** — `/data/2.5/forecast` — Returns 3-hour interval forecasts for the next 5 days. The app filters this to show the reading at **12:00 PM** for each day, providing a clean, representative daily snapshot.

### Dynamic Background Mapping

The app maps OpenWeatherMap weather condition codes to themed gradient backgrounds:

| Weather Type | Background Theme |
|--------------|------------------|
| Clear (01d / 01n) | Warm sunset / deep navy gradients |
| Clouds (02d–04d) | Soft gray-blue overcast gradients |
| Rain / Drizzle | Moody blue-purple rain gradients |
| Thunderstorm | Dark electric storm gradients |
| Snow | Cool white-blue winter gradients |
| Fog / Mist | Muted silver-gray gradients |

---

## 📌 How to Run Locally

### Prerequisites

- [Node.js](https://nodejs.org/) v18+ (LTS recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- An [OpenWeatherMap API Key](https://openweathermap.org/api) (free tier available)

### Installation Steps

1. **Clone the repository:**
```bash
git clone https://github.com/hemachandran-1206/ClimaCast.git
cd ClimaCast
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**

Create a `.env` file in the project root and add your OpenWeatherMap API key:
```bash
# .env
VITE_WEATHER_API_KEY=your_openweather_api_key_here
```
> 🔑 Get your free API key at [https://openweathermap.org/api](https://openweathermap.org/api)

4. **Start the development server:**
```bash
npm run dev
```

5. **Open in browser:**
Navigate to `http://localhost:5173/` in your browser.

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint for code quality checks |

---

## 🚀 Future Roadmap

- [ ] Hourly forecast breakdown
- [ ] Temperature unit toggle (°C / °F)
- [ ] Weather alerts & notifications
- [ ] Recent search history
- [ ] Dark mode toggle
- [ ] PWA support for offline access
- [ ] Weather maps integration
- [ ] Multi-city bookmark/favorites

---

## 📸 Screenshots

> _Screenshots will be added soon. Below are the expected views:_

| View | Description |
|------|-------------|
| **Search Screen** | Clean search input with city name suggestions |
| **Current Weather** | Weather card with temperature, humidity, wind, and dynamic gradient background |
| **5-Day Forecast** | Horizontal scroll with daily weather icons and temperatures |
| **Loading State** | Animated spinner while fetching data |

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgements

- [OpenWeatherMap](https://openweathermap.org/) for providing free weather data APIs
- [shadcn/ui](https://ui.shadcn.com/) for beautiful, accessible UI primitives
- [Framer Motion](https://www.framer.com/motion/) for buttery-smooth animations
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first styling approach
- [Vite](https://vitejs.dev/) for the fast, modern build tooling

---

<p align="center">
  Built with ☕ & 💙 by <a href="https://github.com/hemachandran-1206">Hemachandran</a>
</p>
