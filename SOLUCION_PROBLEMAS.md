# 🔧 Solución de problemas - WhatsBot

## ❌ Error: "Error al escanear mensajes"

### Posibles causas y soluciones:

### 1. **WhatsApp Web no está completamente cargado**
**Síntomas:** Error "Could not establish connection"
**Solución:**
- Espera a que WhatsApp Web cargue completamente
- Recarga la página (F5)
- Asegúrate de estar logueado en WhatsApp Web

### 2. **La extensión no está activa en WhatsApp Web**
**Síntomas:** Error "No se pudo obtener la pestaña activa"
**Solución:**
- Ve a `chrome://extensions/`
- Verifica que la extensión esté habilitada
- Recarga la extensión (botón de recarga)
- Reinicia Chrome

### 3. **Permisos insuficientes**
**Síntomas:** Error de permisos
**Solución:**
- Ve a `chrome://extensions/`
- Haz clic en "Detalles" de WhatsBot
- Verifica que tenga permisos para "Acceder a datos de sitios web"
- Acepta todos los permisos necesarios

### 4. **Content script no se carga**
**Síntomas:** No hay respuesta del content script
**Solución:**
- Abre las herramientas de desarrollador (F12)
- Ve a la pestaña "Console"
- Busca errores relacionados con WhatsBot
- Recarga WhatsApp Web

## 🔍 Pasos para diagnosticar:

### 1. **Verificar que la extensión esté funcionando:**
```javascript
// En la consola de WhatsApp Web (F12):
console.log('WhatsApp Tracker:', window.whatsAppTracker);
```

### 2. **Verificar mensajes en el chat:**
- Asegúrate de tener mensajes visibles en el chat
- Los mensajes deben contener fechas/horas y palabras clave
- Prueba con un mensaje como: "Reunión mañana a las 10:00 AM"

### 3. **Verificar permisos:**
- Ve a `chrome://extensions/`
- Busca WhatsBot
- Verifica que esté habilitado
- Haz clic en "Detalles" y revisa permisos

## 🚀 Solución paso a paso:

### **Paso 1: Reinstalar la extensión**
1. Ve a `chrome://extensions/`
2. Elimina WhatsBot
3. Haz clic en "Cargar extensión sin empaquetar"
4. Selecciona `D:\Desarrollo\Extensiones\WhatsBot`
5. Acepta todos los permisos

### **Paso 2: Verificar WhatsApp Web**
1. Ve a `web.whatsapp.com`
2. Inicia sesión completamente
3. Abre cualquier chat con mensajes
4. Espera a que cargue completamente

### **Paso 3: Probar la extensión**
1. Haz clic en el icono de WhatsBot
2. Haz clic en "📖 Escanear Todo"
3. Si sigue fallando, revisa la consola (F12)

## 🐛 Errores comunes y soluciones:

### **"Could not establish connection"**
- WhatsApp Web no está cargado
- Recarga la página
- Espera a que aparezcan los mensajes

### **"No se pudo obtener la pestaña activa"**
- No tienes WhatsApp Web abierto
- Ve a `web.whatsapp.com` primero
- Asegúrate de estar en la pestaña correcta

### **"WhatsApp no está completamente cargado"**
- Los elementos de WhatsApp no están disponibles
- Espera más tiempo
- Recarga la página

### **"No se recibió respuesta del content script"**
- El content script no se ejecutó
- Revisa la consola para errores
- Reinstala la extensión

## 📊 Verificar funcionamiento:

### **1. Consola de desarrollador (F12):**
```javascript
// Deberías ver estos mensajes:
"WhatsApp Events Tracker iniciado"
"Content script recibió mensaje: {type: 'SCAN_ALL_MESSAGES'}"
"Encontrados X mensajes para escanear"
"Escaneo completado: X mensajes procesados"
```

### **2. Almacenamiento local:**
```javascript
// En la consola:
chrome.storage.local.get(['events'], (result) => {
  console.log('Eventos guardados:', result.events);
});
```

### **3. Elementos del DOM:**
```javascript
// Verificar que existan los elementos de WhatsApp:
document.querySelector('[data-testid="conversation-panel-messages"]')
document.querySelectorAll('[data-testid="msg-container"]')
```

## 🔄 Reinicio completo:

Si nada funciona:

1. **Cierra Chrome completamente**
2. **Reinicia Chrome**
3. **Ve a `chrome://extensions/`**
4. **Elimina WhatsBot**
5. **Recarga la extensión desde `D:\Desarrollo\Extensiones\WhatsBot`**
6. **Ve a WhatsApp Web**
7. **Prueba el escaneo**

## 📞 Información para reportar errores:

Si sigues teniendo problemas, incluye:
- Mensaje de error exacto
- Pasos que seguiste
- Captura de pantalla de la consola (F12)
- Versión de Chrome
- Sistema operativo

---

**¡La mayoría de errores se resuelven reinstalando la extensión!** 🔧
