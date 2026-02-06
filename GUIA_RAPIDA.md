# 🚀 Guía Rápida de Inicio - Weather API

Guía rápida para comenzar a usar la aplicación Weather API en menos de 5 minutos.

## ⚡ Inicio Rápido

### Paso 1: Obtener API Key (2 minutos)

1. Ve a [OpenWeatherMap](https://openweathermap.org/api)
2. Crea una cuenta gratuita (toma menos de 1 minuto)
3. Ve a "API keys" en tu panel
4. Copia tu API Key

### Paso 2: Configurar la Aplicación (1 minuto)

1. Abre el archivo `js/script.js`
2. En la línea 1, reemplaza la API Key:
   ```javascript
   const apiKey = "TU_API_KEY_AQUI";
   ```
3. Guarda el archivo

### Paso 3: Abrir la Aplicación (30 segundos)

1. Abre `index.html` en tu navegador
   - Opción 1: Doble clic en el archivo
   - Opción 2: Usa Live Server en VS Code
   - Opción 3: Arrastra el archivo al navegador

2. ¡Listo! La aplicación debería cargar con las ciudades predeterminadas

## 📖 Uso Básico

### Buscar Clima de una Ciudad

1. Escribe el nombre de una ciudad en el campo de búsqueda
2. Haz clic en "Buscar"
3. Verás la información del clima en el banner

### Agregar Ciudad a la Lista

1. Haz clic en "Agregar Ciudad"
2. Escribe el nombre de la ciudad
3. Haz clic en "Agregar ciudad"
4. La ciudad aparecerá como una tarjeta

### Eliminar Ciudad

1. Pasa el mouse sobre la tarjeta de la ciudad
2. La tarjeta se volteará
3. Haz clic en "Eliminar"

## 🎨 Personalización Rápida

### Cambiar Ciudades Predeterminadas

Edita el array en `js/script.js` (líneas 8-15):

```javascript
const storedCities = JSON.parse(localStorage.getItem("cities")) || [
  "Tu Ciudad 1",
  "Tu Ciudad 2",
  "Tu Ciudad 3",
];
```

### Cambiar Colores

Edita las variables en `css/style.css` (líneas 1-8):

```css
:root {
  --Primary-Color: #TU_COLOR;
  --Accent-Color: #TU_COLOR;
}
```

## ❓ Problemas Comunes

### La API no funciona
- ✅ Verifica que tu API Key sea correcta
- ✅ Asegúrate de tener internet
- ✅ Revisa la consola del navegador (F12)

### No se guardan las ciudades
- ✅ Verifica que LocalStorage esté habilitado
- ✅ Prueba en otro navegador

### Los estilos no se ven bien
- ✅ Verifica que el archivo CSS esté en la ruta correcta
- ✅ Limpia la caché del navegador (Ctrl+F5)

## 📚 Más Información

- **Documentación Completa**: Ver `README.md`
- **Documentación Técnica**: Ver `DOCUMENTACION_TECNICA.md`
- **Código Comentado**: Revisa los archivos `.js` y `.html`

## 🎯 Próximos Pasos

1. Personaliza las ciudades predeterminadas
2. Experimenta con los colores
3. Agrega más funcionalidades
4. Comparte tu versión mejorada

---

**¿Necesitas ayuda?** Revisa la documentación completa en `README.md`

