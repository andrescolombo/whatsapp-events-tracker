# WhatsApp Events Tracker - Documentación Mejorada

## Descripción
WhatsApp Events Tracker es una extensión de Chrome que detecta automáticamente eventos importantes en tus conversaciones de WhatsApp Web, como reuniones, citas, cumpleaños, viajes y más.

## Características Principales

### 🎯 Detección Inteligente de Eventos
- **Reuniones**: Detecta reuniones, llamadas, videollamadas
- **Citas**: Identifica citas médicas, consultas, citas personales
- **Cumpleaños**: Detecta celebraciones y fiestas de cumpleaños
- **Viajes**: Identifica planes de viaje, vuelos, hoteles
- **Eventos**: Detecta fiestas, conciertos, ceremonias
- **Trabajo**: Identifica deadlines, entregas, proyectos

### 📊 Análisis Avanzado
- **Confianza**: Cada evento tiene un nivel de confianza (0-100%)
- **Fechas**: Extrae fechas automáticamente de los mensajes
- **Horas**: Detecta horas específicas mencionadas
- **Contexto**: Analiza el contexto temporal de los mensajes

### 🚀 Rendimiento Optimizado
- **Procesamiento en lotes**: Procesa mensajes de forma eficiente
- **Métricas en tiempo real**: Monitorea el rendimiento
- **Limpieza automática**: Elimina eventos antiguos automáticamente
- **Modo debug**: Para desarrolladores y usuarios avanzados

### 📱 Interfaz Intuitiva
- **Filtros por tipo**: Ve solo los eventos que te interesan
- **Estadísticas**: Resumen de eventos por día/semana
- **Exportación**: Exporta eventos en JSON o CSV
- **Notificaciones**: Recibe notificaciones de eventos importantes

## Instalación

### Método 1: Instalación Manual
1. Descarga o clona este repositorio
2. Abre Chrome y ve a `chrome://extensions/`
3. Activa el "Modo de desarrollador"
4. Haz clic en "Cargar extensión sin empaquetar"
5. Selecciona la carpeta del proyecto

### Método 2: Desde Chrome Web Store
*Próximamente disponible*

## Uso

### Primer Uso
1. Abre WhatsApp Web en tu navegador
2. Haz clic en el icono de la extensión
3. La extensión se inicializará automáticamente
4. Los eventos se detectarán en tiempo real

### Escaneo Completo
1. Abre WhatsApp Web
2. Haz clic en el icono de la extensión
3. Haz clic en "Escanear Todo"
4. La extensión cargará todos los mensajes históricos
5. Procesará miles de mensajes automáticamente

### Filtrado de Eventos
- **Todos**: Muestra todos los eventos
- **Reuniones**: Solo reuniones y llamadas
- **Citas**: Solo citas médicas y personales
- **Cumpleaños**: Solo celebraciones
- **Eventos**: Solo fiestas y eventos
- **Viajes**: Solo planes de viaje
- **Trabajo**: Solo eventos laborales
- **Personal**: Solo eventos personales

## Configuración

### Archivo de Configuración
Modifica `config.js` para personalizar el comportamiento:

```javascript
const CONFIG = {
  general: {
    debugMode: false,           // Modo debug
    enableNotifications: true,  // Notificaciones
    maxEvents: 1000,           // Máximo eventos
    confidenceThreshold: 0.3    // Umbral de confianza
  },
  // ... más opciones
};
```

### Configuración Avanzada
- **Selectores CSS**: Personaliza cómo se detectan los mensajes
- **Patrones de eventos**: Añade nuevos tipos de eventos
- **Filtros**: Configura qué chats procesar
- **Rendimiento**: Ajusta parámetros de rendimiento

## API

### Content Script
```javascript
// Obtener métricas de rendimiento
const metrics = await chrome.tabs.sendMessage(tabId, { type: 'GET_METRICS' });

// Actualizar configuración
await chrome.tabs.sendMessage(tabId, { 
  type: 'UPDATE_CONFIG', 
  config: { debugMode: true } 
});

// Escanear todos los mensajes
await chrome.tabs.sendMessage(tabId, { type: 'SCAN_ALL_MESSAGES' });
```

### Background Script
```javascript
// Obtener eventos
const events = await chrome.storage.local.get(['events']);

// Limpiar eventos
await chrome.storage.local.remove(['events']);
```

## Estructura del Proyecto

```
WhatsBot/
├── manifest.json          # Configuración de la extensión
├── background.js          # Script de fondo
├── content.js            # Script de contenido
├── popup.html            # Interfaz del popup
├── popup.js              # Lógica del popup
├── config.js             # Configuración personalizable
├── utils.js              # Utilidades y manejo de errores
├── personalizacion.js    # Ejemplos de personalización
├── icons/                # Iconos de la extensión
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── docs/                 # Documentación
    ├── README.md
    ├── INSTALACION.md
    └── SOLUCION_PROBLEMAS.md
```

## Solución de Problemas

### La extensión no detecta mensajes
1. Verifica que estés en WhatsApp Web
2. Recarga la página de WhatsApp Web
3. Haz clic en "Reintentar" en el popup
4. Activa el modo debug para más información

### Rendimiento lento
1. Reduce el número máximo de eventos en la configuración
2. Habilita el modo de rendimiento
3. Limpia eventos antiguos manualmente
4. Verifica que no haya demasiadas pestañas abiertas

### Errores de comunicación
1. Recarga WhatsApp Web
2. Reinicia la extensión
3. Verifica la conectividad a internet
4. Revisa la consola del navegador para errores

## Desarrollo

### Requisitos
- Node.js (opcional, para herramientas de desarrollo)
- Chrome o navegador basado en Chromium
- Conocimientos básicos de JavaScript

### Estructura del Código
- **Content Script**: Detecta y procesa mensajes
- **Background Script**: Maneja almacenamiento y notificaciones
- **Popup Script**: Interfaz de usuario
- **Utils**: Utilidades compartidas
- **Config**: Configuración personalizable

### Contribuir
1. Fork el repositorio
2. Crea una rama para tu feature
3. Implementa los cambios
4. Prueba exhaustivamente
5. Envía un pull request

## Licencia
MIT License - Ver archivo LICENSE para más detalles

## Changelog

### v2.0.0 (Actual)
- ✅ Selectores CSS mejorados y más robustos
- ✅ Rendimiento optimizado con procesamiento en lotes
- ✅ Métricas de rendimiento en tiempo real
- ✅ Manejo de errores mejorado
- ✅ Configuración personalizable
- ✅ Utilidades y validaciones
- ✅ Documentación completa

### v1.0.0 (Anterior)
- ✅ Detección básica de eventos
- ✅ Interfaz de popup simple
- ✅ Exportación de eventos
- ✅ Filtros básicos

## Soporte
- **Issues**: Reporta problemas en GitHub Issues
- **Discusiones**: Únete a las discusiones en GitHub
- **Email**: Contacta al desarrollador

## Roadmap
- [ ] Integración con calendarios (Google Calendar, Outlook)
- [ ] Detección de eventos en otros idiomas
- [ ] Machine Learning para mejor detección
- [ ] Sincronización en la nube
- [ ] API REST para integraciones
- [ ] Aplicación móvil complementaria

---

**Desarrollado con ❤️ para mejorar tu productividad en WhatsApp**
