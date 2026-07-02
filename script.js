const weatherData = {
  delhi: {
    name: "Delhi",
    temperatures: [36, 37, 38, 37, 39, 40, 41, 39, 38, 37, 36, 38, 39, 40, 41, 42, 41, 40, 39, 38, 37, 38, 39, 40, 41, 40, 39, 38, 37, 36],
    humidity: [32, 31, 30, 34, 33, 29, 28, 31, 35, 38, 40, 36, 34, 32, 30, 29, 31, 33, 35, 37, 39, 36, 34, 33, 31, 32, 35, 38, 40, 42],
    wind: [11, 12, 10, 14, 13, 12, 15, 16, 13, 12, 11, 14, 15, 13, 12, 14, 16, 15, 13, 12, 10, 11, 13, 14, 15, 13, 12, 11, 10, 12],
    conditions: ["Sunny", "Sunny", "Sunny", "Clear", "Sunny", "Hot", "Hot", "Sunny", "Clear", "Clear", "Cloudy", "Sunny", "Sunny", "Hot", "Hot", "Hot", "Sunny", "Sunny", "Clear", "Clear", "Cloudy", "Sunny", "Sunny", "Sunny", "Hot", "Sunny", "Clear", "Clear", "Cloudy", "Cloudy"]
  },
  mumbai: {
    name: "Mumbai",
    temperatures: [31, 32, 32, 33, 32, 31, 30, 31, 32, 33, 32, 31, 30, 31, 32, 32, 31, 30, 31, 32, 33, 32, 31, 30, 31, 32, 32, 31, 30, 31],
    humidity: [72, 74, 76, 75, 78, 80, 82, 79, 77, 76, 78, 81, 83, 84, 82, 80, 79, 78, 81, 83, 85, 84, 82, 80, 79, 81, 83, 85, 84, 82],
    wind: [18, 20, 19, 21, 22, 20, 18, 19, 21, 23, 22, 20, 19, 18, 21, 22, 20, 19, 18, 21, 23, 22, 20, 18, 19, 21, 22, 23, 21, 20],
    conditions: ["Humid", "Cloudy", "Cloudy", "Humid", "Rainy", "Rainy", "Rainy", "Cloudy", "Humid", "Cloudy", "Rainy", "Rainy", "Rainy", "Rainy", "Cloudy", "Cloudy", "Humid", "Cloudy", "Rainy", "Rainy", "Rainy", "Cloudy", "Humid", "Cloudy", "Cloudy", "Rainy", "Rainy", "Rainy", "Cloudy", "Humid"]
  },
  bangalore: {
    name: "Bangalore",
    temperatures: [27, 28, 29, 28, 27, 26, 27, 28, 29, 28, 27, 26, 27, 28, 29, 28, 27, 26, 27, 28, 29, 28, 27, 26, 27, 28, 29, 28, 27, 26],
    humidity: [58, 60, 62, 64, 63, 61, 59, 58, 60, 62, 65, 66, 64, 62, 61, 59, 58, 60, 63, 65, 66, 64, 62, 60, 58, 59, 61, 63, 64, 62],
    wind: [12, 13, 14, 12, 11, 13, 15, 14, 12, 11, 13, 14, 15, 13, 12, 11, 13, 14, 15, 13, 12, 11, 13, 15, 14, 12, 11, 13, 14, 15],
    conditions: ["Clear", "Cloudy", "Cloudy", "Light Rain", "Cloudy", "Clear", "Clear", "Cloudy", "Cloudy", "Light Rain", "Cloudy", "Clear", "Clear", "Cloudy", "Cloudy", "Clear", "Clear", "Cloudy", "Light Rain", "Cloudy", "Cloudy", "Clear", "Clear", "Cloudy", "Cloudy", "Clear", "Clear", "Cloudy", "Light Rain", "Cloudy"]
  }
};

// These variables store the HTML elements that JavaScript will update.
const citySelect = document.getElementById("citySelect");
const selectedCity = document.getElementById("selectedCity");
const todayCondition = document.getElementById("todayCondition");
const todayTemperature = document.getElementById("todayTemperature");
const avgTemperature = document.getElementById("avgTemperature");
const avgHumidity = document.getElementById("avgHumidity");
const avgWind = document.getElementById("avgWind");
const forecastGrid = document.getElementById("forecastGrid");
const weatherAdvice = document.getElementById("weatherAdvice");

// This function finds the average of any number array.
function getAverage(values) {
  let total = 0;

  for (let index = 0; index < values.length; index++) {
    total = total + values[index];
  }

  return Math.round(total / values.length);
}

// This checks whether recent temperature is going up, down, or staying normal.
function getTemperatureTrend(temperatures) {
  const previousWeek = temperatures.slice(16, 23);
  const recentWeek = temperatures.slice(23, 30);
  const previousAverage = getAverage(previousWeek);
  const recentAverage = getAverage(recentWeek);

  return recentAverage - previousAverage;
}

// This creates a condition using simple rules.
function decideCondition(temperature, humidity) {
  if (humidity >= 80) {
    return "Rainy";
  }

  if (humidity >= 65) {
    return "Cloudy";
  }

  if (temperature >= 36) {
    return "Sunny";
  }

  return "Clear";
}

// This builds forecast data for the next 7 days using averages and trend.
function createForecast(cityData) {
  const forecast = [];
  const recentTemperatures = cityData.temperatures.slice(23, 30);
  const recentHumidity = cityData.humidity.slice(23, 30);
  const recentWind = cityData.wind.slice(23, 30);

  const baseTemperature = getAverage(recentTemperatures);
  const baseHumidity = getAverage(recentHumidity);
  const baseWind = getAverage(recentWind);
  const trend = getTemperatureTrend(cityData.temperatures);

  for (let day = 1; day <= 7; day++) {
    const temperatureChange = trend > 0 ? day * 0.4 : day * -0.2;
    const forecastTemperature = Math.round(baseTemperature + temperatureChange);
    const forecastHumidity = Math.min(90, Math.round(baseHumidity + day));
    const forecastWind = Math.round(baseWind + (day % 3));

    forecast.push({
      day: "Day " + day,
      temperature: forecastTemperature,
      humidity: forecastHumidity,
      wind: forecastWind,
      condition: decideCondition(forecastTemperature, forecastHumidity)
    });
  }

  return forecast;
}

// This shows the 7 forecast cards on the page.
function showForecast(forecast) {
  forecastGrid.innerHTML = "";

  for (let index = 0; index < forecast.length; index++) {
    const day = forecast[index];
    const card = document.createElement("article");

    card.className = "forecast-card";
    card.innerHTML = `
      <h3>${day.day}</h3>
      <p class="forecast-temp">${day.temperature}&deg;C</p>
      <p>${day.condition}</p>
      <p>${day.humidity}% humidity</p>
      <p>${day.wind} km/h wind</p>
    `;

    forecastGrid.appendChild(card);
  }
}

// This creates simple advice that a beginner can explain easily.
function createAdvice(cityData) {
  const averageTemperature = getAverage(cityData.temperatures);
  const averageHumidity = getAverage(cityData.humidity);
  const trend = getTemperatureTrend(cityData.temperatures);

  if (averageHumidity >= 78) {
    return cityData.name + " has high humidity, so there can be cloudy or rainy days. Carry an umbrella if you go outside.";
  }

  if (averageTemperature >= 35 && trend >= 0) {
    return cityData.name + " is showing warm weather with a rising temperature trend. Drink water and avoid too much afternoon heat.";
  }

  if (trend < 0) {
    return cityData.name + " is becoming slightly cooler compared to the previous week. The next few days should feel comfortable.";
  }

  return cityData.name + " has stable weather based on last month data. It should be a normal week for outdoor plans.";
}

// This main function updates the full dashboard when city changes.
function updateDashboard(cityKey) {
  const cityData = weatherData[cityKey];
  const lastIndex = cityData.temperatures.length - 1;
  const forecast = createForecast(cityData);

  selectedCity.textContent = cityData.name;
  todayCondition.textContent = cityData.conditions[lastIndex];
  todayTemperature.textContent = cityData.temperatures[lastIndex];

  avgTemperature.innerHTML = getAverage(cityData.temperatures) + "&deg;C";
  avgHumidity.textContent = getAverage(cityData.humidity) + "%";
  avgWind.textContent = getAverage(cityData.wind) + " km/h";

  showForecast(forecast);
  weatherAdvice.textContent = createAdvice(cityData);
}

// This runs when the user selects another city.
citySelect.addEventListener("change", function () {
  updateDashboard(citySelect.value);
});

// This loads Delhi data when the page opens for the first time.
updateDashboard("delhi");

