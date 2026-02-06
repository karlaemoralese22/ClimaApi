/**
 * ============================================
 * CONFIGURACIÓN Y VARIABLES GLOBALES
 * ============================================
 */

// API Key de OpenWeatherMap - Reemplaza con tu propia API Key
// Obtén una en: https://openweathermap.org/api
const apiKey = "fa6bf441eac2e36f5854c2faca637d41";

// Referencias a elementos del DOM
const cityInput = document.getElementById("cityInput"); // Campo de entrada para buscar ciudad
const getWeatherButton = document.getElementById("getWeather"); // Botón de búsqueda
const weatherBanner = document.querySelector(".slide .content"); // Contenedor del banner principal
const citiesContainer = document.getElementById("citiesContainer"); // Contenedor para las tarjetas de ciudades

/**
 * Array de ciudades guardadas
 * Se obtiene desde LocalStorage o se usan ciudades predeterminadas
 * Las ciudades se guardan automáticamente cuando se agregan nuevas
 */
const storedCities = JSON.parse(localStorage.getItem("cities")) || [
  "Guaymas",
  "Russia",
  "Navojoa",
  "Hermosillo",
  "San luis potosí",
  "Veracruz",
];

/**
 * ============================================
 * FUNCIÓN: displayHottestCity()
 * ============================================
 * Encuentra y muestra la ciudad con la temperatura más alta
 * entre todas las ciudades guardadas.
 * 
 * @returns {void}
 * 
 * Algoritmo:
 * 1. Obtiene datos del clima de todas las ciudades en paralelo
 * 2. Compara las temperaturas
 * 3. Actualiza el DOM con la ciudad más caliente
 */
function displayHottestCity() {
  let hottestCity = null;
  let maxTemp = -Infinity;

  // Promesas para obtener los datos de clima de todas las ciudades
  const weatherPromises = storedCities.map((city) => fetchWeather(city));

  Promise.all(weatherPromises).then((weatherDataArray) => {
    weatherDataArray.forEach((weatherData) => {
      if (weatherData && parseFloat(weatherData.temperature) > maxTemp) {
        maxTemp = parseFloat(weatherData.temperature);
        hottestCity = weatherData;
      }
    });

    if (hottestCity) {
      // Mostrar la ciudad más caliente en el banner
      document.getElementById("hottestCityName").innerText =
        hottestCity.cityName;
      document.getElementById(
        "hottestCityTemp"
      ).innerText = `Temperatura: ${hottestCity.temperature}°C`;
      document.getElementById("hottestCityIcon").src =
        hottestCity.conditionIcon;
    } else {
      console.log("No se pudo determinar la ciudad más caliente.");
    }
  });
}

/**
 * ============================================
 * FUNCIÓN: fetchWeather(city)
 * ============================================
 * Obtiene los datos meteorológicos de una ciudad desde la API de OpenWeatherMap
 * 
 * @param {string} city - Nombre de la ciudad a buscar
 * @returns {Promise<Object|null>} Objeto con datos del clima o null en caso de error
 * 
 * Estructura del objeto retornado:
 * {
 *   cityName: "Ciudad, País",
 *   temperature: "25 °C",
 *   condition: "cielo despejado",
 *   conditionIcon: "http://...",
 *   humidity: "65%",
 *   wind: "10 kph",
 *   feelsLike: "27 °C"
 * }
 */
function fetchWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=es`;

  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Error en la solicitud: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      // OpenWeatherMap usa una estructura diferente, ajustamos para obtener los datos correctos
      const cityName = `${data.name}, ${data.sys.country}`; // Nombre de la ciudad y el país
      const temperature = `${data.main.temp} °C`; // Temperatura en grados Celsius
      const condition = data.weather[0].description; // Condición del clima (ej. "clear sky")
      const conditionIcon = `http://openweathermap.org/img/wn/${data.weather[0].icon}.png`; // Ícono del clima
      const humidity = `${data.main.humidity}%`; // Humedad
      const wind = `${data.wind.speed} kph`; // Velocidad del viento
      const feelsLike = `${data.main.feels_like} °C`; // Sensación térmica

      return {
        cityName,
        temperature,
        condition,
        conditionIcon,
        humidity,
        wind,
        feelsLike,
      };
    })
    .catch((error) => {
      console.error("Error al obtener el clima:", error);
      return null; // En caso de error
    });
}

/**
 * ============================================
 * FUNCIÓN: renderWeatherCard(weatherData)
 * ============================================
 * Crea y renderiza una tarjeta de clima en el DOM
 * 
 * @param {Object} weatherData - Objeto con datos del clima
 * @returns {void}
 * 
 * Funcionalidad:
 * 1. Crea elemento HTML de tarjeta con efecto flip
 * 2. Agrega eventos de interacción (hover, click)
 * 3. Inserta la tarjeta en el contenedor
 * 
 * Eventos agregados:
 * - mouseenter: Voltea la tarjeta para mostrar opciones
 * - mouseleave: Restaura la tarjeta a su estado original
 * - click en delete-btn: Elimina la ciudad del array y del DOM
 */
function renderWeatherCard(weatherData) {
  if (!weatherData) return; // Si no hay datos, no renderizamos nada

  const card = document.createElement("div");
  card.classList.add("weather-card");

  // Crear el contenido de la tarjeta
  card.innerHTML = `
        <div class="front">
            <h2>${weatherData.cityName}</h2>
            <p class="temp">${weatherData.temperature}</p>
            <div class="condition">
                <img src="${weatherData.conditionIcon}" alt="Icono del clima">
                <p class="cielo">${weatherData.condition}</p>
            </div>
            <div class="details">
                <p><strong>Sensación:</strong> ${weatherData.feelsLike}</p>
                <p><strong>Humedad:</strong> ${weatherData.humidity}</p>
                <p><strong>Viento:</strong> ${weatherData.wind}</p>
            </div>
        </div>
        <div class="back">
            <h2>Opciones</h2>
            <button class="delete-btn">Eliminar</button>
        </div>
    `;

  // Evento para voltear la tarjeta al pasar el mouse
  card.addEventListener("mouseenter", function () {
    card.classList.add("flipped"); 
  });

  card.addEventListener("mouseleave", function () {
    card.classList.remove("flipped"); 
  });

  // Manejar el evento de clic en el botón "Eliminar"
  card.querySelector(".delete-btn").addEventListener("click", function () {
    // Obtener solo el nombre de la ciudad (eliminar el país y asegurarse de que coincida sin importar mayúsculas/minúsculas)
    const cityName = weatherData.cityName.split(",")[0].trim().toLowerCase(); 
    const index = storedCities.findIndex(
      (city) => city.trim().toLowerCase() === cityName
    ); // Buscar el índice de la ciudad sin importar mayúsculas/minúsculas

    if (index > -1) {
      storedCities.splice(index, 1); // Eliminar la ciudad del array
      localStorage.setItem("cities", JSON.stringify(storedCities)); // Actualizar Local Storage
      citiesContainer.removeChild(card); // Eliminar la tarjeta del DOM
      window.location.reload();
    } else {
      console.error("Ciudad no encontrada:", cityName); // Para depurar si no coincide
    }
  });

  // Añadir la tarjeta al contenedor de ciudades
  citiesContainer.appendChild(card);
}

/**
 * ============================================
 * CARGA INICIAL DE CIUDADES
 * ============================================
 * Al cargar la página, se obtienen y muestran las ciudades guardadas
 * Las ciudades se ordenan alfabéticamente para mejor presentación
 */

// Array temporal para almacenar los datos antes de renderizar
const weatherCards = [];

// Obtener y mostrar el clima para las ciudades del Local Storage en orden alfabético
storedCities
  .sort((a, b) => a.localeCompare(b))
  .forEach((city) => {
    fetchWeather(city).then((weatherData) => {
      // Agregar la tarjeta al array temporal en lugar de agregarla directamente al DOM
      weatherCards.push(weatherData);

      // Una vez que todas las tarjetas están en el array, renderizarlas en el orden correcto
      if (weatherCards.length === storedCities.length) {
        // Ordenar las tarjetas por el nombre de la ciudad
        weatherCards.sort((a, b) => a.cityName.localeCompare(b.cityName));

        // Renderizar todas las tarjetas en el contenedor de ciudades
        weatherCards.forEach((weatherData) => renderWeatherCard(weatherData));
      }
    });
  });

/**
 * ============================================
 * EVENT LISTENER: Búsqueda Principal
 * ============================================
 * Maneja la búsqueda de clima desde el banner principal
 */
getWeatherButton.addEventListener("click", function () {
  const city = cityInput.value;
  if (city) {
    fetchWeather(city).then((weatherData) => {
      // Actualizar el banner
      weatherBanner.innerHTML = `
                <div class="weather-info">
                    <h1>${weatherData.cityName}</h1>
                    <p class="temp">${weatherData.temperature}</p>
                    <div class="condition">
                        <img src="${weatherData.conditionIcon}" alt="Icono del clima">
                        <p>${weatherData.condition}</p>
                    </div>
                    <div class="details">
                        <div>
                            <p class="label">Sensación:</p>
                            <p>${weatherData.feelsLike}</p>
                        </div>
                        <div>
                            <p class="label">Humedad:</p>
                            <p>${weatherData.humidity}</p>
                        </div>
                        <div>
                            <p class="label">Viento:</p>
                            <p>${weatherData.wind}</p>
                        </div>
                    </div>
                    <button class="change-city-btn" id="changeCityBtn">Cambiar Ciudad</button>
                </div>
            `;

      // Evento para el botón "Cambiar Ciudad"
      document
        .getElementById("changeCityBtn")
        .addEventListener("click", function () {
          localStorage.removeItem("city"); // Eliminar la ciudad del localStorage
          window.location.reload(); // Recargar la página para buscar una nueva ciudad
        });
    });
    localStorage.setItem("city", city); // Guardar la ciudad en LocalStorage
  } else {
    alert("Por favor, ingresa una ciudad.");
  }
});

/**
 * ============================================
 * INICIALIZACIÓN AL CARGAR LA PÁGINA
 * ============================================
 * Se ejecuta cuando el DOM está completamente cargado
 * - Muestra la ciudad más caliente
 * - Verifica si hay una ciudad guardada de búsqueda anterior
 */
document.addEventListener("DOMContentLoaded", function () {
  displayHottestCity();
  const savedCity = localStorage.getItem("city");
  if (savedCity) {
    fetchWeather(savedCity).then((weatherData) => {
      // Actualizar el banner
      weatherBanner.innerHTML = `
                <div class="weather-info">
                    <h1>${weatherData.cityName}</h1>
                    <p class="temp">${weatherData.temperature}</p>
                    <div class="condition">
                        <img src="${weatherData.conditionIcon}" alt="Icono del clima">
                        <p>${weatherData.condition}</p>
                    </div>
                    <div class="details">
                        <div>
                            <p class="label">Sensación:</p>
                            <p>${weatherData.feelsLike}</p>
                        </div>
                        <div>
                            <p class="label">Humedad:</p>
                            <p>${weatherData.humidity}</p>
                        </div>
                        <div>
                            <p class="label">Viento:</p>
                            <p>${weatherData.wind}</p>
                        </div>
                    </div>
                    <button class="change-city-btn" id="changeCityBtn">Cambiar Ciudad</button>
                </div>
            `;

      // Evento para el botón "Cambiar Ciudad"
      document
        .getElementById("changeCityBtn")
        .addEventListener("click", function () {
          localStorage.removeItem("city"); // Eliminar la ciudad del localStorage
          window.location.reload(); // Recargar la página para buscar una nueva ciudad
        });
    });
  }
});

/**
 * ============================================
 * FUNCIONALIDAD DE MODAL PARA AGREGAR CIUDAD
 * ============================================
 */

// Referencias a elementos del modal
const abrirModalButton = document.getElementById("abrirModal");
const addCityModal = document.getElementById("addCityModal");
const closeModalButton = document.getElementById("closeModal");
const newCityInput = document.getElementById("newCityInput");
const submitCityButton = document.getElementById("submitCity");

/**
 * Abrir modal al hacer clic en "Agregar Ciudad"
 */
abrirModalButton.addEventListener("click", function () {
  addCityModal.style.display = "block"; // Muestra la modal
});

/**
 * Cerrar modal al hacer clic en el botón de cerrar
 */
closeModalButton.addEventListener("click", function () {
  addCityModal.style.display = "none";
});

/**
 * Cerrar modal al hacer clic fuera del contenido
 */
window.addEventListener("click", function (event) {
  if (event.target === addCityModal) {
    addCityModal.style.display = "none";
  }
});

/**
 * Agregar nueva ciudad al hacer clic en "Agregar ciudad"
 * - Valida que la ciudad exista en la API
 * - Renderiza nueva tarjeta
 * - Actualiza LocalStorage
 * - Recarga la página para actualizar la ciudad más caliente
 */
submitCityButton.addEventListener("click", function () {
  const newCity = newCityInput.value.trim(); // Obtener la ciudad ingresada
  if (newCity) {
    fetchWeather(newCity).then((weatherData) => {
      if (weatherData) {
        renderWeatherCard(weatherData); // Renderiza la nueva tarjeta

        storedCities.push(weatherData.cityName.split(",")[0].trim()); // Guarda solo el nombre de la ciudad
        localStorage.setItem("cities", JSON.stringify(storedCities));

        // Limpiar el input y cerrar la modal
        newCityInput.value = "";
        addCityModal.style.display = "none";
        window.location.reload();
      } else {
        alert("No se pudo obtener el clima para la ciudad ingresada.");
      }
    });
  } else {
    alert("Por favor, ingresa una ciudad.");
  }
});
