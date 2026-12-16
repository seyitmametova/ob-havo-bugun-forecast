# Ob Havo Bugun Forecast

Create a modern, professional and fully functional **Weather Forecast Web Application (Ob-havo ma’lumotnomasi)**.

### 1. Project Overview
Build a responsive weather forecasting website that displays real-time weather information using a free Open API.

The entire website interface must be in **Uzbek language (Latin alphabet)**.

### 2. Main Features

**Weather Information:**
- Display current temperature.
- Show weather conditions (sunny, cloudy, rainy, snowy).
- Display feels-like temperature.
- Show humidity percentage.
- Display wind speed.
- Show atmospheric pressure.
- Show sunrise and sunset times.

**Search Functionality:**
- Allow users to search for cities by name.
- Display weather information for the selected city.
- Show an error message if the city is not found.
- Add search suggestions if possible.

**Weather Forecast:**
- Display a 7-day weather forecast.
- Show daily minimum and maximum temperatures.
- Display weather icons for each day.

**Caching:**
- Implement localStorage caching.
- Store previously requested weather data.
- Use cached data to reduce unnecessary API requests.
- Automatically refresh outdated cached information.

### 3. API Integration
Use the free Open-Meteo API:
https://open-meteo.com/

Use:
- Geocoding API to search for cities.
- Forecast API to retrieve current weather and 7-day forecasts.

No API key should be required.

### 4. Design Requirements
Create a beautiful, modern and professional UI.

- Clean and minimal design.
- Attractive weather icons.
- Smooth animations and transitions.
- Modern cards with rounded corners.
- Blue, white and light gradient colors.
- Responsive design for mobile, tablet and desktop.
- Dynamic backgrounds depending on weather conditions.

### 5. Additional Features
- Display the current date and time.
- Add a button to get weather based on the user's location.
- Add a Celsius/Fahrenheit temperature switch.
- Show loading animations while fetching data.
- Handle API errors gracefully.
- Add a refresh weather button.

### 6. Technical Requirements
- Use React and TypeScript.
- Use clean and reusable components.
- Write organized and maintainable code.
- Implement proper API error handling.
- Ensure all buttons and features work correctly.
- Make the application fully functional, not just a static design.

### 7. Final Result
The final application should look like a professional weather forecasting platform, with a beautiful dashboard, accurate weather information, working city search, API integration, caching and a 7-day forecast.

Project name: **Ob-Havo | Weather Forecast**

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://ob-havo-bugun-forecast.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a8ab37b8-0f4d-4425-af79-0301528c9f47).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
