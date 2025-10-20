# 📖 Cómo usar WhatsBot - Guía completa

## 🎯 ¿Qué detecta la extensión?

### 📅 Tipos de eventos que identifica:

1. **REUNIONES** 🏢
   - Palabras clave: "reunión", "meeting", "junta", "conferencia", "llamada", "videollamada"
   - Ejemplos: "Reunión mañana a las 10:00 AM", "Meeting el viernes"

2. **CUMPLEAÑOS** 🎂
   - Palabras clave: "cumpleaños", "cumple", "birthday", "fiesta", "celebración"
   - Ejemplos: "Mi cumpleaños es el 25/12", "Fiesta de cumpleaños"

3. **CITAS** 🏥
   - Palabras clave: "cita", "appointment", "consulta", "médico", "doctor", "dentista"
   - Ejemplos: "Cita con el doctor el 20/12", "Consulta médica mañana"

4. **EVENTOS** 🎉
   - Palabras clave: "evento", "event", "fiesta", "party", "celebración", "ceremonia"
   - Ejemplos: "Evento de graduación", "Fiesta de fin de año"

5. **VIAJES** ✈️
   - Palabras clave: "viaje", "trip", "vacaciones", "vacation", "vuelo", "hotel"
   - Ejemplos: "Viaje a Madrid el 15/12", "Vuelo a las 8:00 AM"

6. **TRABAJO** 💼
   - Palabras clave: "trabajo", "work", "oficina", "proyecto", "deadline", "entrega"
   - Ejemplos: "Entrega del proyecto mañana", "Trabajo desde casa"

7. **PERSONAL** 💕
   - Palabras clave: "cita", "date", "romántico", "aniversario", "graduación"
   - Ejemplos: "Cita romántica el sábado", "Aniversario de bodas"

## 📅 Formatos de fecha que detecta:

- **DD/MM/YYYY**: 15/12/2024
- **DD-MM-YYYY**: 15-12-2024  
- **DD/MM**: 15/12
- **DD-MM**: 15-12

## ⏰ Formatos de hora que detecta:

- **HH:MM AM/PM**: 2:30 PM, 10:00 AM
- **H AM/PM**: 2 PM, 10 AM
- **HH:MM**: 14:30, 10:00

## 🚀 Cómo usar la extensión:

### 1. **Instalación**
- Instala la extensión en Chrome/Edge
- Ve a WhatsApp Web
- La extensión se activa automáticamente

### 2. **Detección automática**
- **Nuevos mensajes**: Se detectan automáticamente
- **Cambio de chat**: Procesa mensajes visibles
- **Scroll histórico**: Detecta mensajes antiguos cuando los cargas

### 3. **Escaneo manual completo**
- Haz clic en el icono de la extensión
- Presiona **"📖 Escanear Todo"**
- Esto procesará TODOS los mensajes visibles en el chat actual

### 4. **Ver eventos detectados**
- Abre el popup de la extensión
- Ve estadísticas: Total, Hoy, Esta semana
- Filtra por tipo de evento
- Exporta datos en JSON/CSV

## 💡 Consejos para mejor detección:

### ✅ Mensajes que SÍ detecta bien:
- "Reunión mañana a las 10:00 AM"
- "Mi cumpleaños es el 25/12/2024"
- "Cita con el doctor el viernes a las 3:00 PM"
- "Fiesta de graduación el sábado"
- "Viaje a Madrid el 15/12"

### ❌ Mensajes que NO detecta:
- "Nos vemos luego" (sin fecha/hora específica)
- "¿Qué tal?" (sin contexto de evento)
- "Gracias" (sin información temporal)

### 🎯 Para mejorar la detección:
1. **Incluye fechas específicas**: "15/12" en lugar de "pronto"
2. **Menciona horas**: "10:00 AM" en lugar de "por la mañana"
3. **Usa palabras clave**: "reunión", "cita", "fiesta", etc.
4. **Da contexto**: "Reunión de trabajo mañana a las 10:00 AM"

## 🔧 Funcionalidades avanzadas:

### **Sistema de confianza**
- **Alta confianza (80%+)**: Fecha + hora + palabra clave
- **Media confianza (50-79%)**: Fecha O hora + palabra clave  
- **Baja confianza (30-49%)**: Solo palabra clave + contexto temporal

### **Filtros inteligentes**
- Filtra por tipo de evento
- Ve solo eventos de hoy/semana
- Ordena por fecha de detección

### **Exportación**
- **JSON**: Datos completos para análisis
- **CSV**: Para Excel/Google Sheets
- Incluye: tipo, texto, remitente, chat, fecha, hora, confianza

## 🛠️ Personalización:

Puedes modificar `content.js` para:
- Añadir nuevos tipos de eventos
- Cambiar palabras clave
- Ajustar niveles de confianza
- Añadir soporte para otros idiomas

## 📊 Ejemplo de uso:

1. **Envías**: "Reunión de trabajo mañana a las 10:00 AM"
2. **La extensión detecta**: Tipo "reuniones", confianza 90%
3. **Se guarda**: Con fecha de mañana, hora 10:00 AM
4. **Aparece en popup**: En la sección "Reuniones"
5. **Puedes exportar**: Para tu calendario o análisis

---

**¡WhatsBot hace que nunca pierdas un evento importante!** 🎉
