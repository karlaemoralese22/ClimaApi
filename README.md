# 🌤️ Weather API - Aplicación de Clima

Una aplicación web moderna y elegante para consultar el clima de diferentes ciudades alrededor del mundo. Desarrollada con HTML5, CSS3 y JavaScript vanilla, utilizando la API de OpenWeatherMap.

![Diseño Rosa Pastel Moderno](https://img.shields.io/badge/Diseño-Rosa%20Pastel-pink)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Instalación](#-instalación)
- [Configuración](#-configuración)
- [Uso](#-uso)
- [Funcionalidades](#-funcionalidades)
- [Diseño](#-diseño)
- [API Utilizada](#-api-utilizada)
- [Autor](#-autor)

## ✨ Características

- 🔍 **Búsqueda de Clima**: Busca el clima de cualquier ciudad del mundo
- 📱 **Diseño Responsive**: Interfaz adaptable a diferentes tamaños de pantalla
- 💾 **Almacenamiento Local**: Guarda tus ciudades favoritas en el navegador
- 🎴 **Tarjetas Interactivas**: Tarjetas con efecto flip al pasar el mouse
- 🌡️ **Ciudad Más Caliente**: Muestra automáticamente la ciudad con mayor temperatura
- 🎨 **Diseño Moderno**: Paleta de colores rosa pastel con efectos glassmorphism
- ⚡ **Actualización en Tiempo Real**: Datos actualizados desde OpenWeatherMap
- 🗑️ **Gestión de Ciudades**: Agrega y elimina ciudades fácilmente

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica del documento
- **CSS3**: Estilos modernos con gradientes, animaciones y efectos visuales
- **JavaScript (ES6+)**: Lógica de la aplicación y manipulación del DOM
- **OpenWeatherMap API**: Servicio de datos meteorológicos
- **LocalStorage**: Almacenamiento persistente en el navegador

## 📁 Estructura del Proyecto

```
WheatherApi-main/
│
├── index.html          # Archivo principal HTML
├── README.md          # Documentación del proyecto
│
├── css/
│   └── style.css      # Estilos principales con diseño rosa pastel
│
├── js/
│   └── script.js      # Lógica de la aplicación
│
└── img/
    ├── Banner.png
    ├── calor-hermosillo.png
    ├── clouds.jpg
    └── monte.jpeg
```

## 🚀 Instalación

1. **Clona o descarga el repositorio**
   ```bash
   git clone [url-del-repositorio]
   cd WheatherApi-main
   ```

2. **Abre el proyecto en tu editor de código favorito**

3. **Configura tu API Key** (ver sección de Configuración)

4. **Abre `index.html` en tu navegador**
   - Puedes usar un servidor local como Live Server en VS Code
   - O simplemente abrir el archivo directamente en el navegador

## ⚙️ Configuración

### Obtener API Key de OpenWeatherMap

1. Visita [OpenWeatherMap](https://openweathermap.org/api)
2. Crea una cuenta gratuita
3. Obtén tu API Key desde el panel de control
4. Abre el archivo `js/script.js`
5. Reemplaza la API Key en la línea 1:
   ```javascript
   const apiKey = "TU_API_KEY_AQUI";
   ```

### Configurar Ciudades Predeterminadas

Puedes modificar las ciudades predeterminadas en `js/script.js` (líneas 8-15):

```javascript
const storedCities = JSON.parse(localStorage.getItem("cities")) || [
  "Guaymas",
  "Russia",
  "Navojoa",
  "Hermosillo",
  "San luis potosí",
  "Veracruz",
];
```

## 📖 Uso

### Búsqueda de Clima

1. Ingresa el nombre de una ciudad en el campo de búsqueda
2. Haz clic en el botón "Buscar"
3. La información del clima se mostrará en el banner principal

### Agregar Ciudad

1. Haz clic en el botón "Agregar Ciudad" en la sección de ciudades
2. Ingresa el nombre de la ciudad en el modal
3. Haz clic en "Agregar ciudad"
4. La nueva ciudad aparecerá como una tarjeta en la sección de ciudades

### Eliminar Ciudad

1. Pasa el mouse sobre la tarjeta de la ciudad que deseas eliminar
2. La tarjeta se volteará mostrando el botón "Eliminar"
3. Haz clic en "Eliminar"
4. La ciudad se eliminará de tu lista

### Ver Ciudad Más Caliente

La aplicación automáticamente detecta y muestra la ciudad con la temperatura más alta entre todas las ciudades guardadas en la sección "Ciudad más caliente".

## 🎯 Funcionalidades Detalladas

### 1. Búsqueda Principal
- Campo de búsqueda en el banner principal
- Muestra información detallada: temperatura, condición, humedad, viento, sensación térmica
- Botón para cambiar de ciudad

### 2. Gestión de Ciudades
- **Agregar**: Modal para agregar nuevas ciudades
- **Eliminar**: Eliminación mediante tarjetas interactivas
- **Persistencia**: Las ciudades se guardan en LocalStorage

### 3. Tarjetas de Clima
- Efecto flip 3D al pasar el mouse
- Información completa del clima
- Diseño moderno con gradientes rosa pastel

### 4. Banner de Ciudad Más Caliente
- Cálculo automático de la ciudad con mayor temperatura
- Actualización dinámica cuando se agregan o eliminan ciudades

## 🎨 Diseño

### Paleta de Colores

La aplicación utiliza una paleta de colores rosa pastel moderna:

- **Rosa Pastel Principal**: `#FFB6C1` (Light Pink)
- **Rosa Secundario**: `#FFC0CB` (Pink)
- **Rosa Acento**: `#FF69B4` (Hot Pink)
- **Rosa Intenso**: `#FF1493` (Deep Pink)
- **Fondo**: `#FFF0F5` (Lavender Blush)
- **Texto**: `#4A4A4A` (Gris oscuro)

### Efectos Visuales

- **Gradientes**: Gradientes suaves en botones y textos
- **Glassmorphism**: Efectos de vidrio esmerilado con `backdrop-filter`
- **Sombras Suaves**: Sombras en tonos rosa para profundidad
- **Animaciones**: Transiciones suaves en hover y interacciones
- **Bordes Redondeados**: Border-radius de 20-25px para un look moderno

### Componentes de Diseño

- **Navegación**: Barra fija con gradiente rosa y efecto blur
- **Banner Principal**: Imagen de fondo con overlay rosa pastel
- **Tarjetas**: Fondo blanco/rosa translúcido con sombras
- **Modales**: Diseño glassmorphism con bordes redondeados
- **Botones**: Gradientes rosa con efectos hover

## 🌐 API Utilizada

### OpenWeatherMap API

La aplicación utiliza la API de OpenWeatherMap para obtener datos meteorológicos:

- **Endpoint**: `https://api.openweathermap.org/data/2.5/weather`
- **Parámetros**:
  - `q`: Nombre de la ciudad
  - `appid`: Tu API Key
  - `units`: metric (para Celsius)
  - `lang`: es (para español)

### Datos Obtenidos

- Nombre de la ciudad y país
- Temperatura actual
- Condición del clima (descripción)
- Ícono del clima
- Humedad
- Velocidad del viento
- Sensación térmica

## 📝 Código

### Funciones Principales

#### `fetchWeather(city)`
Obtiene los datos del clima de una ciudad desde la API.

```javascript
function fetchWeather(city) {
  // Realiza petición a OpenWeatherMap API
  // Retorna objeto con datos del clima
}
```

#### `renderWeatherCard(weatherData)`
Crea y renderiza una tarjeta de clima en el DOM.

```javascript
function renderWeatherCard(weatherData) {
  // Crea elemento HTML de tarjeta
  // Agrega eventos de interacción
  // Inserta en el contenedor
}
```

#### `displayHottestCity()`
Encuentra y muestra la ciudad con mayor temperatura.

```javascript
function displayHottestCity() {
  // Compara temperaturas de todas las ciudades
  // Muestra la ciudad más caliente en el banner
}
```

## 🔧 Personalización

### Cambiar Colores

Los colores están definidos como variables CSS en `css/style.css`:

```css
:root {
  --Primary-Color: #FFB6C1;
  --Secondary-Color: #FFC0CB;
  --Accent-Color: #FF69B4;
  /* ... más variables */
}
```

### Modificar Imágenes de Fondo

Reemplaza las imágenes en la carpeta `img/`:
- `monte.jpeg`: Banner principal
- `calor-hermosillo.png`: Banner de ciudad más caliente

### Ajustar Animaciones

Las animaciones están en `css/style.css`. Puedes modificar:
- Duración de transiciones
- Efectos hover
- Animaciones de entrada

## 🐛 Solución de Problemas

### La API no funciona
- Verifica que tu API Key sea válida
- Asegúrate de tener conexión a internet
- Revisa la consola del navegador para errores

### Las ciudades no se guardan
- Verifica que LocalStorage esté habilitado en tu navegador
- Limpia el LocalStorage si hay datos corruptos

### Los estilos no se aplican
- Verifica que la ruta del archivo CSS sea correcta
- Asegúrate de que el navegador soporte las características CSS modernas

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal y educativo.

## 👤 Autor

**Karla Morales**

- Proyecto desarrollado como práctica de desarrollo web
- Diseño moderno con enfoque en UX/UI

## 🙏 Agradecimientos

- [OpenWeatherMap](https://openweathermap.org/) por proporcionar la API de clima
- Comunidad de desarrolladores web por inspiración y recursos

---

⭐ Si te gusta este proyecto, ¡dale una estrella!
