# Instrucciones para Probar la Extensión Mejorada

## 🚀 Pasos para Cargar la Extensión

1. **Abrir Chrome/Edge** y ir a `chrome://extensions/` o `edge://extensions/`

2. **Activar el Modo Desarrollador** (toggle en la esquina superior derecha)

3. **Hacer clic en "Cargar extensión sin empaquetar"**

4. **Seleccionar la carpeta** `D:\Desarrollo\Extensiones\WhatsBot`

5. **Verificar que la extensión aparezca** en la lista con el nombre "WhatsApp Events Tracker"

## 🔧 Mejoras Implementadas

### ✅ Problemas Corregidos
- **Error `00:NaN`**: Corregido el parsing de horas inválidas
- **Detección de eventos mejorada**: Criterios más flexibles (2 de 5 criterios)
- **Patrones expandidos**: Más palabras clave y patrones de tiempo/fecha
- **Modo debug habilitado**: Para ver qué está pasando en la consola

### 🎯 Nuevos Criterios de Detección
La extensión ahora detecta eventos si cumple **al menos 2 de estos 5 criterios**:

1. **Palabra clave de evento** (reunión, cita, fiesta, etc.)
2. **Información temporal** (fechas, horas, palabras temporales)
3. **Palabras de acción** (quedar, salir, comer, etc.)
4. **Palabras de ubicación** (casa, oficina, restaurante, etc.)
5. **Palabras de pregunta** (cuándo, dónde, qué hora, etc.)

### 📊 Tipos de Eventos Detectados
- **Reuniones**: meeting, zoom, teams, conferencia, etc.
- **Cumpleaños**: birthday, fiesta, celebración, etc.
- **Citas**: médico, dentista, terapia, etc.
- **Eventos**: concierto, show, festival, etc.
- **Viajes**: vuelo, hotel, vacaciones, etc.
- **Trabajo**: proyecto, deadline, entrevista, etc.
- **Personal**: cita romántica, aniversario, etc.
- **Deportes**: partido, gimnasio, entrenamiento, etc.
- **Educación**: clase, examen, universidad, etc.
- **Social**: quedar, salir, café, restaurante, etc.

## 🧪 Cómo Probar

### 1. **Abrir WhatsApp Web**
- Ir a `web.whatsapp.com`
- Escanear el código QR
- Esperar a que cargue completamente

### 2. **Verificar Inicialización**
- Abrir **DevTools** (F12)
- Ir a la pestaña **Console**
- Deberías ver mensajes como:
  ```
  🚀 WhatsApp Events Tracker iniciado
  ✅ WhatsApp Web está listo
  📊 Métricas iniciales: {...}
  ```

### 3. **Probar Detección de Eventos**
Envía o busca mensajes que contengan:

**Ejemplos que DEBERÍAN detectarse:**
- "¿Quedamos mañana a las 10?"
- "Reunión el viernes en la oficina"
- "Cita con el médico el 15/12"
- "Fiesta de cumpleaños el sábado"
- "¿A qué hora sales del trabajo?"
- "Vamos a comer al restaurante"
- "Clase de yoga mañana por la mañana"

**Ejemplos que NO deberían detectarse:**
- "Hola, ¿cómo estás?"
- "Gracias por el mensaje"
- "Te llamo después"
- "Calle gronnegade" (solo ubicación)

### 4. **Verificar en el Popup**
- Hacer clic en el **icono de la extensión**
- Deberías ver:
  - Estado: "Conectado a WhatsApp Web"
  - Eventos detectados
  - Métricas de rendimiento

### 5. **Probar Escaneo Completo**
- En el popup, hacer clic en **"Escanear Todos los Mensajes"**
- Debería procesar mensajes históricos
- Ver métricas de procesamiento

## 🔍 Debugging

### Consola del Navegador
Con el modo debug habilitado, verás mensajes detallados:

```
🔍 Analizando mensaje: "¿Quedamos mañana a las 10?"
📅 Fechas detectadas: []
🕐 Horas detectadas: ["10:00"]
🎯 Tipo de evento detectado: null
⏰ Tiene contexto temporal: true
✅ Criterios: keyword=false, time=true, action=true, location=false, question=true
🎉 EVENTO DETECTADO: {...}
```

### Métricas de Rendimiento
- **Mensajes procesados**: Total de mensajes analizados
- **Eventos detectados**: Eventos encontrados
- **Tiempo de procesamiento**: Último tiempo de procesamiento

## 🐛 Solución de Problemas

### Si no se detectan eventos:
1. **Verificar modo debug**: Debe estar habilitado
2. **Revisar criterios**: El mensaje debe cumplir al menos 2 de 5 criterios
3. **Verificar patrones**: Los patrones pueden necesitar ajuste

### Si hay errores en consola:
1. **Recargar WhatsApp Web**: F5 en la página
2. **Recargar extensión**: En chrome://extensions/
3. **Verificar permisos**: La extensión necesita acceso a WhatsApp Web

### Si la extensión no se inicializa:
1. **Esperar más tiempo**: WhatsApp Web puede tardar en cargar
2. **Verificar selectores**: Los selectores CSS pueden haber cambiado
3. **Revisar errores**: Buscar errores en la consola

## 📈 Próximos Pasos

1. **Probar con diferentes tipos de mensajes**
2. **Ajustar patrones** si es necesario
3. **Personalizar configuración** en `config.js`
4. **Reportar problemas** encontrados

## 🎉 ¡Listo para Probar!

La extensión ahora debería detectar muchos más eventos con los criterios flexibles implementados. ¡Pruébala y cuéntame qué tal funciona!
