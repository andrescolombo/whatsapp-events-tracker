# WhatsApp Events Tracker

Una extensión de navegador que detecta y registra automáticamente eventos importantes de tus chats de WhatsApp Web.

## 🚀 Características

- **Detección automática** de eventos en tiempo real
- **Múltiples tipos de eventos**: reuniones, cumpleaños, citas médicas, eventos, viajes, trabajo
- **Extracción inteligente** de fechas y horas
- **Interfaz moderna** con filtros y estadísticas
- **Exportación** de datos en JSON y CSV
- **Almacenamiento local** seguro

## 📋 Tipos de eventos detectados

- **Reuniones**: meeting, junta, conferencia, llamada, videollamada
- **Cumpleaños**: cumpleaños, cumple, birthday, fiesta, celebración
- **Citas**: cita, appointment, consulta, médico, doctor, dentista
- **Eventos**: evento, event, fiesta, party, celebración, ceremonia
- **Viajes**: viaje, trip, vacaciones, vacation, vuelo, hotel
- **Trabajo**: trabajo, work, oficina, proyecto, deadline, entrega
- **Personal**: cita, date, romántico, aniversario, graduación

## 🎯 Patrones de detección

### Fechas
- DD/MM/YYYY (ej: 15/12/2024)
- DD-MM-YYYY (ej: 15-12-2024)
- DD/MM (ej: 15/12)
- DD-MM (ej: 15-12)

### Horas
- HH:MM AM/PM (ej: 2:30 PM)
- H AM/PM (ej: 2 PM)
- HH:MM (ej: 14:30)

### Contexto temporal
- mañana, hoy, ayer, pasado mañana
- esta semana, próxima semana
- días de la semana (lunes, martes, etc.)

## 📦 Instalación

1. **Descarga** los archivos de la extensión
2. **Abre Chrome** y ve a `chrome://extensions/`
3. **Activa** el "Modo de desarrollador" (Developer mode)
4. **Haz clic** en "Cargar extensión sin empaquetar" (Load unpacked)
5. **Selecciona** la carpeta `whatsapp-events-tracker`
6. **¡Listo!** La extensión estará activa

## 🔧 Uso

1. **Abre WhatsApp Web** en tu navegador
2. **La extensión detectará automáticamente** eventos en tus chats
3. **Haz clic en el icono** de la extensión para ver los eventos detectados
4. **Filtra por tipo** de evento usando las pestañas
5. **Exporta** tus datos cuando necesites

## 📊 Funcionalidades del popup

- **Estadísticas**: Total de eventos, eventos de hoy, eventos de esta semana
- **Filtros**: Por tipo de evento (reuniones, cumpleaños, citas, etc.)
- **Exportación**: Descarga datos en formato JSON y CSV
- **Limpieza**: Elimina todos los eventos almacenados
- **Actualización**: Refresca la lista de eventos

## 🔒 Privacidad

- **Datos locales**: Todos los eventos se almacenan localmente en tu navegador
- **Sin servidores**: No se envían datos a servidores externos
- **Control total**: Puedes eliminar todos los datos cuando quieras

## 🛠️ Estructura del proyecto

```
whatsapp-events-tracker/
├── manifest.json          # Configuración de la extensión
├── content.js            # Script que lee mensajes de WhatsApp
├── popup.html            # Interfaz del popup
├── popup.js              # Lógica del popup
├── background.js         # Script de fondo
└── icons/                # Iconos de la extensión
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## 🎨 Personalización

Puedes modificar los patrones de detección editando el archivo `content.js`:

```javascript
eventKeywords: {
  reuniones: ['reunión', 'meeting', 'junta', 'conferencia'],
  cumpleanos: ['cumpleaños', 'cumple', 'birthday', 'fiesta'],
  // Añade más tipos de eventos aquí
}
```

## 🐛 Solución de problemas

- **No detecta eventos**: Asegúrate de que WhatsApp Web esté completamente cargado
- **Falsos positivos**: La extensión usa un sistema de confianza, eventos con baja confianza se pueden ignorar
- **Rendimiento**: La extensión mantiene solo los últimos 1000 eventos para optimizar el rendimiento

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Puedes:
- Reportar bugs
- Sugerir nuevas características
- Mejorar la detección de patrones
- Optimizar el rendimiento

---

**Nota**: Esta extensión es independiente y no está afiliada con WhatsApp o Meta.
