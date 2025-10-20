# 📋 Instrucciones de Instalación - WhatsApp Events Tracker

## Paso a paso para instalar la extensión

### 1. Preparar los archivos
- Descarga o copia todos los archivos de la carpeta `whatsapp-events-tracker`
- Asegúrate de que todos los archivos estén en la misma carpeta

### 2. Crear iconos (opcional)
Si no tienes iconos, puedes crear iconos simples:
- **icon16.png**: 16x16 píxeles
- **icon48.png**: 48x48 píxeles  
- **icon128.png**: 128x128 píxeles

O puedes usar iconos temporales de cualquier imagen redimensionándolos.

### 3. Instalar en Chrome/Edge
1. Abre tu navegador Chrome o Edge
2. Ve a `chrome://extensions/` (o `edge://extensions/` en Edge)
3. Activa el **"Modo de desarrollador"** (Developer mode) en la esquina superior derecha
4. Haz clic en **"Cargar extensión sin empaquetar"** (Load unpacked)
5. Selecciona la carpeta `whatsapp-events-tracker`
6. La extensión aparecerá en tu lista de extensiones

### 4. Instalar en Firefox
1. Abre Firefox
2. Ve a `about:debugging`
3. Haz clic en **"Este Firefox"** (This Firefox)
4. Haz clic en **"Cargar complemento temporal"** (Load Temporary Add-on)
5. Selecciona el archivo `manifest.json` de la carpeta `whatsapp-events-tracker`

### 5. Verificar la instalación
- Deberías ver el icono de la extensión en la barra de herramientas
- Haz clic en el icono para abrir el popup
- Si ves la interfaz, ¡la instalación fue exitosa!

## 🚀 Primer uso

1. **Abre WhatsApp Web** en tu navegador
2. **Inicia sesión** en tu cuenta de WhatsApp
3. **Abre algunos chats** para que la extensión pueda detectar mensajes
4. **Envía o recibe mensajes** que contengan eventos (fechas, horas, palabras clave)
5. **Haz clic en el icono** de la extensión para ver los eventos detectados

## 🔧 Configuración inicial

### Permisos requeridos
La extensión solicita estos permisos:
- **storage**: Para guardar eventos localmente
- **activeTab**: Para acceder a WhatsApp Web
- **host_permissions**: Para leer contenido de web.whatsapp.com

### Configuración recomendada
- Mantén WhatsApp Web abierto en una pestaña
- Usa la extensión regularmente para que aprenda tus patrones de chat
- Revisa periódicamente los eventos detectados para ajustar la precisión

## 🎯 Ejemplos de mensajes que detectará

### Reuniones
- "Tenemos reunión mañana a las 10:00 AM"
- "Meeting el viernes 15/12 a las 2:30 PM"
- "Llamada con el cliente el lunes"

### Cumpleaños
- "Mi cumpleaños es el 25/12"
- "Fiesta de cumpleaños el sábado"
- "Birthday party next week"

### Citas médicas
- "Cita con el doctor el 20/12 a las 3:00 PM"
- "Consulta médica mañana"
- "Appointment con el dentista"

### Eventos
- "Evento de graduación el 30/12"
- "Fiesta de fin de año"
- "Celebración de aniversario"

## 🛠️ Solución de problemas

### La extensión no detecta eventos
1. **Verifica** que WhatsApp Web esté completamente cargado
2. **Recarga** la página de WhatsApp Web
3. **Revisa** que los mensajes contengan fechas/horas y palabras clave
4. **Prueba** enviando un mensaje de prueba con formato: "Reunión mañana a las 10:00 AM"

### El popup no se abre
1. **Verifica** que la extensión esté habilitada en `chrome://extensions/`
2. **Recarga** la extensión haciendo clic en el botón de recarga
3. **Reinicia** el navegador si es necesario

### No aparecen estadísticas
1. **Espera** unos minutos para que se detecten eventos
2. **Envía** algunos mensajes de prueba con eventos
3. **Haz clic** en "Actualizar" en el popup

### Problemas de rendimiento
1. **Limpia** eventos antiguos usando el botón "Limpiar"
2. **Reinicia** la extensión si notas lentitud
3. **Cierra** otras extensiones innecesarias

## 📞 Soporte

Si encuentras problemas:
1. **Revisa** la consola del navegador (F12) para errores
2. **Verifica** que todos los archivos estén presentes
3. **Prueba** reinstalando la extensión
4. **Reporta** el problema con detalles específicos

---

¡Disfruta usando WhatsApp Events Tracker! 🎉
