# 🔍 Debug de WhatsBot - Herramientas de diagnóstico

## 🛠️ Comandos de debug para la consola

### 1. **Verificar que la extensión esté cargada:**
```javascript
// En la consola de WhatsApp Web (F12):
console.log('WhatsApp Tracker:', window.whatsAppTracker);
```

### 2. **Verificar elementos del DOM:**
```javascript
// Buscar contenedor de mensajes
console.log('Contenedor de mensajes:', document.querySelector('[data-testid="conversation-panel-messages"]'));

// Buscar mensajes individuales
console.log('Mensajes encontrados:', document.querySelectorAll('[data-testid="msg-container"]').length);

// Buscar con selectores alternativos
console.log('Mensajes .message-in:', document.querySelectorAll('.message-in').length);
console.log('Mensajes .message-out:', document.querySelectorAll('.message-out').length);
console.log('Mensajes .copyable-text:', document.querySelectorAll('.copyable-text').length);
```

### 3. **Verificar eventos guardados:**
```javascript
// Ver eventos en almacenamiento local
chrome.storage.local.get(['events'], (result) => {
  console.log('Eventos guardados:', result.events);
  console.log('Total de eventos:', result.events ? result.events.length : 0);
});
```

### 4. **Probar detección manual:**
```javascript
// Probar detección en un mensaje específico
const testMessage = "Reunión mañana a las 10:00 AM";
if (window.whatsAppTracker) {
  const events = window.whatsAppTracker.detectEvents(testMessage, "Test", new Date().toISOString(), "Test Chat");
  console.log('Eventos detectados:', events);
}
```

### 5. **Verificar estructura del DOM:**
```javascript
// Ver todos los elementos con data-testid
const elements = document.querySelectorAll('[data-testid]');
console.log('Elementos con data-testid:', Array.from(elements).map(el => el.getAttribute('data-testid')));

// Ver estructura de mensajes
const messages = document.querySelectorAll('[data-testid="msg-container"]');
if (messages.length > 0) {
  console.log('Estructura del primer mensaje:', messages[0]);
  console.log('Texto del primer mensaje:', messages[0].textContent);
}
```

## 🐛 Errores comunes y soluciones:

### **Error: "No se encontró el contenedor de mensajes"**
**Causa:** WhatsApp Web cambió la estructura del DOM
**Solución:**
1. Ejecuta en la consola:
```javascript
// Ver qué selectores funcionan
console.log('conversation-panel-messages:', document.querySelector('[data-testid="conversation-panel-messages"]'));
console.log('msg-container:', document.querySelectorAll('[data-testid="msg-container"]').length);
console.log('message-in:', document.querySelectorAll('.message-in').length);
```

2. Si no encuentra elementos, recarga WhatsApp Web
3. Asegúrate de estar en un chat con mensajes

### **Error: "No se encontraron mensajes"**
**Causa:** No hay mensajes visibles o selectores incorrectos
**Solución:**
1. Abre un chat con mensajes
2. Haz scroll para cargar mensajes
3. Ejecuta en consola:
```javascript
// Contar mensajes con diferentes selectores
const selectors = [
  '[data-testid="msg-container"]',
  '.message-in',
  '.message-out',
  '.copyable-text'
];

selectors.forEach(selector => {
  const count = document.querySelectorAll(selector).length;
  console.log(`${selector}: ${count} elementos`);
});
```

### **Error: "WhatsApp Events Tracker iniciado" pero no funciona**
**Causa:** El tracker se inicializa pero no encuentra elementos
**Solución:**
1. Espera a que WhatsApp Web cargue completamente
2. Abre un chat específico
3. Verifica que haya mensajes visibles

## 📊 Información para reportar bugs:

### **Incluye esta información:**
1. **URL actual:** `window.location.href`
2. **Elementos encontrados:**
```javascript
console.log('URL:', window.location.href);
console.log('Conversation panel:', !!document.querySelector('[data-testid="conversation-panel-messages"]'));
console.log('Msg containers:', document.querySelectorAll('[data-testid="msg-container"]').length);
console.log('Message-in:', document.querySelectorAll('.message-in').length);
console.log('Message-out:', document.querySelectorAll('.message-out').length);
```

3. **Estructura del DOM:**
```javascript
// Ver estructura de mensajes
const messages = document.querySelectorAll('[data-testid="msg-container"]');
if (messages.length > 0) {
  console.log('Primer mensaje:', messages[0].outerHTML.substring(0, 200));
}
```

## 🔧 Soluciones rápidas:

### **1. Reiniciar completamente:**
1. Cierra Chrome
2. Abre Chrome
3. Ve a WhatsApp Web
4. Recarga la extensión en `chrome://extensions/`

### **2. Verificar permisos:**
1. Ve a `chrome://extensions/`
2. Busca WhatsBot
3. Haz clic en "Detalles"
4. Verifica que tenga acceso a `web.whatsapp.com`

### **3. Limpiar almacenamiento:**
```javascript
// Limpiar eventos guardados
chrome.storage.local.clear(() => {
  console.log('Almacenamiento limpiado');
});
```

---

**¡Usa estos comandos para diagnosticar problemas!** 🔍
