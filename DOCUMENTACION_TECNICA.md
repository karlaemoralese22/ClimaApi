# 📚 Documentación Técnica - Weather API

Documentación técnica detallada del código y la arquitectura de la aplicación Weather API.

## 📑 Índice

- [Arquitectura del Proyecto](#arquitectura-del-proyecto)
- [Estructura de Archivos](#estructura-de-archivos)
- [Documentación del Código JavaScript](#documentación-del-código-javascript)
- [Documentación del CSS](#documentación-del-css)
- [Flujo de Datos](#flujo-de-datos)
- [API y Endpoints](#api-y-endpoints)
- [Almacenamiento Local](#almacenamiento-local)
- [Eventos y Listeners](#eventos-y-listeners)

## 🏗️ Arquitectura del Proyecto

La aplicación sigue una arquitectura de **tres capas**:

1. **Capa de Presentación (HTML)**: Estructura semántica del documento
2. **Capa de Estilos (CSS)**: Diseño visual y animaciones
3. **Capa de Lógica (JavaScript)**: Funcionalidad y manipulación del DOM

### Diagrama de Flujo

```
Usuario → HTML (Interfaz) → JavaScript (Lógica) → API Externa → Respuesta → DOM
                ↓
         LocalStorage (Persistencia)
```

## 📁 Estructura de Archivos

### `index.html`
- **Propósito**: Estructura principal de la aplicación
- **Elementos clave**:
  - Navegación fija
  - Banner de búsqueda
  - Contenedor de tarjetas
  - Modales
  - Footer

### `css/style.css`
- **Propósito**: Estilos y diseño visual
- **Características**:
  - Variables CSS para colores
  - Diseño responsive
  - Animaciones y transiciones
  - Efectos glassmorphism

### `js/script.js`
- **Propósito**: Lógica de la aplicación
- **Funciones principales**:
  - `fetchWeather()`: Obtiene datos de la API
  - `renderWeatherCard()`: Crea tarjetas de clima
  - `displayHottestCity()`: Calcula ciudad más caliente

## 💻 Documentación del Código JavaScript

### Variables Globales

```javascript
// API Key de OpenWeatherMap
const apiKey = "fa6bf441eac2e36f5854c2faca637d41";

// Referencias a elementos del DOM
const cityInput = document.getElementById("cityInput");
const getWeatherButton = document.getElementById("getWeather");
const weatherBanner = document.querySelector(".slide .content");
const citiesContainer = document.getElementById("citiesContainer");

// Array de ciudades desde LocalStorage o valores predeterminados
const storedCities = JSON.parse(localStorage.getItem("cities")) || [
  "Guaymas", "Russia", "Navojoa", 
  "Hermosillo", "San luis potosí", "Veracruz"
];
```

### Función: `fetchWeather(city)`

**Propósito**: Obtiene datos meteorológicos de una ciudad desde la API de OpenWeatherMap.

**Parámetros**:
- `city` (string): Nombre de la ciudad a buscar

**Retorna**: Promise que resuelve a un objeto con datos del clima o `null` en caso de error.

**Estructura del objeto retornado**:
```javascript
{
  cityName: "Ciudad, País",
  temperature: "25 °C",
  condition: "cielo despejado",
  conditionIcon: "http://openweathermap.org/img/wn/01d.png",
  humidity: "65%",
  wind: "10 kph",
  feelsLike: "27 °C"
}
```

**Flujo**:
1. Construye URL con parámetros de la API
2. Realiza petición fetch
3. Valida respuesta
4. Extrae y formatea datos
5. Retorna objeto estructurado

**Manejo de errores**:
- Captura errores de red
- Captura errores de API
- Retorna `null` en caso de fallo

### Función: `renderWeatherCard(weatherData)`

**Propósito**: Crea y renderiza una tarjeta de clima en el DOM.

**Parámetros**:
- `weatherData` (object): Objeto con datos del clima

**Retorna**: `void`

**Funcionalidad**:
1. Crea elemento `div` con clase `weather-card`
2. Genera HTML con estructura de tarjeta (frente y reverso)
3. Agrega eventos de interacción:
   - `mouseenter`: Voltea la tarjeta
   - `mouseleave`: Restaura la tarjeta
   - `click` en botón eliminar: Elimina la ciudad
4. Inserta la tarjeta en el contenedor

**Estructura HTML generada**:
```html
<div class="weather-card">
  <div class="front">
    <!-- Información del clima -->
  </div>
  <div class="back">
    <!-- Botón de eliminar -->
  </div>
</div>
```

### Función: `displayHottestCity()`

**Propósito**: Encuentra y muestra la ciudad con mayor temperatura.

**Retorna**: `void`

**Algoritmo**:
1. Inicializa variables: `hottestCity = null`, `maxTemp = -Infinity`
2. Crea array de promesas para todas las ciudades
3. Usa `Promise.all()` para obtener todos los datos
4. Itera sobre los resultados comparando temperaturas
5. Actualiza el DOM con la ciudad más caliente

**Optimización**: Usa `Promise.all()` para realizar peticiones en paralelo.

### Event Listeners

#### Búsqueda Principal
```javascript
getWeatherButton.addEventListener("click", function () {
  // 1. Obtiene valor del input
  // 2. Valida que no esté vacío
  // 3. Llama a fetchWeather()
  // 4. Actualiza el banner
  // 5. Guarda en LocalStorage
});
```

#### Agregar Ciudad
```javascript
submitCityButton.addEventListener("click", function () {
  // 1. Obtiene nombre de ciudad
  // 2. Valida ciudad con fetchWeather()
  // 3. Renderiza nueva tarjeta
  // 4. Actualiza LocalStorage
  // 5. Recarga la página
});
```

#### Modal
```javascript
// Abrir modal
abrirModalButton.addEventListener("click", function () {
  addCityModal.style.display = "block";
});

// Cerrar modal
closeModalButton.addEventListener("click", function () {
  addCityModal.style.display = "none";
});

// Cerrar al hacer clic fuera
window.addEventListener("click", function (event) {
  if (event.target === addCityModal) {
    addCityModal.style.display = "none";
  }
});
```

### Inicialización

```javascript
document.addEventListener("DOMContentLoaded", function () {
  // 1. Muestra ciudad más caliente
  displayHottestCity();
  
  // 2. Verifica si hay ciudad guardada
  const savedCity = localStorage.getItem("city");
  if (savedCity) {
    // 3. Muestra información de la ciudad guardada
    fetchWeather(savedCity).then(/* ... */);
  }
});
```

## 🎨 Documentación del CSS

### Variables CSS (Custom Properties)

```css
:root {
  --Primary-Color: #FFB6C1;      /* Rosa pastel principal */
  --Secondary-Color: #FFC0CB;   /* Rosa secundario */
  --Text-Color: #4A4A4A;        /* Color de texto */
  --Background-Color: #FFF0F5;  /* Color de fondo */
  --Accent-Color: #FF69B4;       /* Rosa acento */
  --Shadow-Color: rgba(255, 182, 193, 0.3);
  --Gradient-Start: #FFE4E1;
  --Gradient-End: #FFB6C1;
}
```

**Ventajas**:
- Fácil personalización
- Consistencia de colores
- Mantenimiento simplificado

### Componentes Principales

#### Navegación (`.nav`)
- **Posición**: Fixed (fija en la parte superior)
- **Fondo**: Gradiente rosa con `backdrop-filter: blur(10px)`
- **Efecto**: Glassmorphism
- **Sombra**: `box-shadow` en tonos rosa

#### Banner Principal (`.slide`)
- **Altura**: 78vh (viewport height)
- **Fondo**: Imagen con overlay de gradiente rosa
- **Overlay**: Efecto blur con gradiente
- **Contenido**: Centrado vertical y horizontalmente

#### Tarjetas de Clima (`.weather-card`)
- **Dimensiones**: 280px × 400px
- **Efecto**: Flip 3D con `perspective: 1000px`
- **Transición**: 0.5s ease
- **Hover**: Elevación y sombra aumentada

**Estructura de Flip**:
```css
.weather-card .front {
  /* Contenido principal */
}

.weather-card .back {
  transform: rotateY(180deg);
  /* Opciones de la tarjeta */
}

.weather-card.flipped .front {
  transform: rotateY(180deg);
}

.weather-card.flipped .back {
  transform: rotateY(0deg);
}
```

#### Modales (`.modal`)
- **Fondo**: Overlay rosa con blur
- **Contenido**: Fondo blanco/rosa translúcido
- **Animación**: `fadeIn` al abrir
- **Bordes**: Redondeados (25px)

### Efectos Visuales

#### Glassmorphism
```css
background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 228, 225, 0.95) 100%);
backdrop-filter: blur(10px);
border: 2px solid rgba(255, 182, 193, 0.3);
```

#### Gradientes en Texto
```css
background: linear-gradient(135deg, var(--Accent-Color) 0%, #FF1493 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
```

#### Animaciones
```css
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

## 🔄 Flujo de Datos

### 1. Búsqueda de Ciudad

```
Usuario ingresa ciudad
    ↓
Click en "Buscar"
    ↓
fetchWeather(city)
    ↓
Petición a OpenWeatherMap API
    ↓
Procesamiento de datos
    ↓
Actualización del banner
    ↓
Guardado en LocalStorage
```

### 2. Carga de Ciudades Guardadas

```
Página carga
    ↓
DOMContentLoaded
    ↓
Leer LocalStorage
    ↓
Obtener ciudades guardadas
    ↓
fetchWeather() para cada ciudad
    ↓
Promise.all() - Peticiones paralelas
    ↓
renderWeatherCard() para cada resultado
    ↓
displayHottestCity()
```

### 3. Agregar Nueva Ciudad

```
Click en "Agregar Ciudad"
    ↓
Abrir modal
    ↓
Usuario ingresa ciudad
    ↓
Click en "Agregar ciudad"
    ↓
fetchWeather() - Validar ciudad
    ↓
renderWeatherCard()
    ↓
Actualizar LocalStorage
    ↓
Recargar página
```

### 4. Eliminar Ciudad

```
Hover sobre tarjeta
    ↓
Tarjeta se voltea
    ↓
Click en "Eliminar"
    ↓
Buscar ciudad en array
    ↓
Eliminar del array
    ↓
Actualizar LocalStorage
    ↓
Eliminar del DOM
    ↓
Recargar página
```

## 🌐 API y Endpoints

### OpenWeatherMap API

**Base URL**: `https://api.openweathermap.org/data/2.5/weather`

**Parámetros**:
- `q`: Nombre de la ciudad (requerido)
- `appid`: API Key (requerido)
- `units`: `metric` (Celsius)
- `lang`: `es` (Español)

**Ejemplo de URL**:
```
https://api.openweathermap.org/data/2.5/weather?q=Hermosillo&appid=TU_API_KEY&units=metric&lang=es
```

### Respuesta de la API

```json
{
  "name": "Hermosillo",
  "sys": {
    "country": "MX"
  },
  "main": {
    "temp": 25.5,
    "feels_like": 27.2,
    "humidity": 65
  },
  "weather": [
    {
      "description": "cielo despejado",
      "icon": "01d"
    }
  ],
  "wind": {
    "speed": 10
  }
}
```

### Transformación de Datos

La función `fetchWeather()` transforma la respuesta de la API en un formato más manejable:

```javascript
// De la API
data.name → cityName: "Hermosillo, MX"
data.main.temp → temperature: "25.5 °C"
data.weather[0].description → condition: "cielo despejado"
data.weather[0].icon → conditionIcon: "http://..."
```

## 💾 Almacenamiento Local

### Estructura de Datos

#### Ciudades Guardadas
**Key**: `"cities"`  
**Valor**: Array JSON de strings
```json
["Guaymas", "Hermosillo", "Navojoa"]
```

#### Ciudad de Búsqueda Actual
**Key**: `"city"`  
**Valor**: String
```json
"Hermosillo"
```

### Operaciones

#### Leer
```javascript
const cities = JSON.parse(localStorage.getItem("cities")) || [];
```

#### Escribir
```javascript
localStorage.setItem("cities", JSON.stringify(cities));
```

#### Eliminar
```javascript
localStorage.removeItem("city");
```

### Persistencia

- Los datos persisten entre sesiones
- Se mantienen incluso después de cerrar el navegador
- Se pueden limpiar desde las herramientas de desarrollador

## 🎯 Eventos y Listeners

### Eventos del DOM

| Evento | Elemento | Función |
|--------|----------|---------|
| `click` | `#getWeather` | Buscar clima |
| `click` | `#abrirModal` | Abrir modal |
| `click` | `#closeModal` | Cerrar modal |
| `click` | `#submitCity` | Agregar ciudad |
| `click` | `.delete-btn` | Eliminar ciudad |
| `mouseenter` | `.weather-card` | Voltear tarjeta |
| `mouseleave` | `.weather-card` | Restaurar tarjeta |
| `click` | `window` (fuera modal) | Cerrar modal |
| `DOMContentLoaded` | `document` | Inicializar |

### Eventos Personalizados

No se utilizan eventos personalizados en esta versión, pero podrían implementarse para:
- Notificaciones de cambios
- Actualizaciones en tiempo real
- Sincronización entre componentes

## 🔧 Optimizaciones Implementadas

### 1. Peticiones Paralelas
```javascript
Promise.all(weatherPromises)
```
- Todas las ciudades se consultan simultáneamente
- Reduce tiempo de carga

### 2. Ordenamiento
```javascript
storedCities.sort((a, b) => a.localeCompare(b))
```
- Ciudades ordenadas alfabéticamente
- Mejor experiencia de usuario

### 3. Validación de Datos
- Verificación de respuestas de API
- Manejo de errores robusto
- Validación de inputs

### 4. Caché Local
- LocalStorage para persistencia
- Evita recargas innecesarias
- Mejora rendimiento

## 🐛 Manejo de Errores

### Errores de API
```javascript
.catch((error) => {
  console.error("Error al obtener el clima:", error);
  return null;
});
```

### Validación de Inputs
```javascript
if (city) {
  // Procesar
} else {
  alert("Por favor, ingresa una ciudad.");
}
```

### Errores de LocalStorage
- Uso de valores predeterminados si falla
- `JSON.parse()` con manejo de errores

## 📊 Rendimiento

### Métricas Esperadas

- **Tiempo de carga inicial**: < 2s
- **Tiempo de respuesta API**: 200-500ms
- **Renderizado de tarjetas**: < 100ms por tarjeta
- **Tamaño total**: ~50KB (sin imágenes)

### Optimizaciones Futuras

1. **Lazy Loading**: Cargar imágenes bajo demanda
2. **Debounce**: En búsquedas de texto
3. **Service Worker**: Para caché offline
4. **Compresión**: Minificar CSS y JS

## 🔐 Seguridad

### Consideraciones

1. **API Key**: Actualmente visible en el código
   - **Recomendación**: Usar variables de entorno o backend proxy

2. **Validación de Inputs**: Implementada básicamente
   - **Recomendación**: Sanitizar inputs del usuario

3. **XSS**: No hay riesgo directo
   - Los datos de la API son confiables

## 📝 Notas de Desarrollo

### Mejoras Futuras

1. **Responsive Design**: Mejorar para móviles
2. **PWA**: Convertir en Progressive Web App
3. **Gráficos**: Agregar gráficos de temperatura
4. **Pronóstico**: Mostrar pronóstico extendido
5. **Mapas**: Integrar mapas con ubicaciones

### Dependencias

- **Ninguna**: Proyecto vanilla JavaScript
- **API Externa**: OpenWeatherMap (requiere API Key)

---

**Última actualización**: 2025  
**Versión**: 1.0.0  
**Autor**: Karla Morales

