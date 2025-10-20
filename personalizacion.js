// Ejemplo de personalización para WhatsApp Events Tracker
// Modifica estos valores en content.js para adaptar la extensión a tus necesidades

const CUSTOMIZATION_EXAMPLES = {
  
  // 1. Añadir nuevos tipos de eventos
  newEventTypes: {
    deportes: ['partido', 'entrenamiento', 'gym', 'ejercicio', 'running', 'fútbol'],
    estudios: ['examen', 'prueba', 'tarea', 'proyecto', 'clase', 'universidad'],
    familia: ['familia', 'padres', 'hermanos', 'abuelos', 'reunión familiar'],
    compras: ['compras', 'shopping', 'tienda', 'supermercado', 'mercado']
  },

  // 2. Personalizar patrones de fecha
  customDatePatterns: [
    /(\d{1,2})\s+de\s+(\w+)\s+de\s+(\d{4})/g, // "15 de diciembre de 2024"
    /(\w+)\s+(\d{1,2})/g, // "diciembre 15"
    /(\d{1,2})\s+(\w+)/g, // "15 diciembre"
  ],

  // 3. Añadir palabras en otros idiomas
  multilingualKeywords: {
    reuniones: ['reunión', 'meeting', 'junta', 'conferencia', 'llamada', 'videollamada', 'appuntamento', 'riunione'],
    cumpleanos: ['cumpleaños', 'cumple', 'birthday', 'fiesta', 'celebración', 'compleanno', 'festa'],
    citas: ['cita', 'appointment', 'consulta', 'médico', 'doctor', 'dentista', 'appuntamento', 'visita']
  },

  // 4. Personalizar contexto temporal
  customTemporalWords: [
    'mañana', 'hoy', 'ayer', 'pasado mañana', 'esta semana', 'próxima semana',
    'el lunes', 'el martes', 'el miércoles', 'el jueves', 'el viernes', 
    'el sábado', 'el domingo', 'lunes', 'martes', 'miércoles', 'jueves', 
    'viernes', 'sábado', 'domingo', 'domani', 'oggi', 'ieri', 'questa settimana'
  ],

  // 5. Configurar niveles de confianza
  confidenceSettings: {
    highConfidence: 0.8,    // Eventos con alta confianza
    mediumConfidence: 0.5,  // Eventos con confianza media
    lowConfidence: 0.3,     // Eventos con baja confianza
    minimumConfidence: 0.2  // Confianza mínima para guardar evento
  },

  // 6. Personalizar notificaciones
  notificationSettings: {
    enableNotifications: true,
    notifyHighConfidence: true,
    notifyMediumConfidence: false,
    notifyLowConfidence: false,
    maxNotificationsPerDay: 10
  },

  // 7. Configurar almacenamiento
  storageSettings: {
    maxEvents: 1000,        // Máximo número de eventos a mantener
    cleanupDays: 30,        // Días después de los cuales limpiar eventos
    enableAutoCleanup: true // Limpieza automática habilitada
  }
};

// Ejemplo de cómo modificar el código en content.js:

/*
// En la función initializeEventPatterns(), reemplaza:
eventKeywords: {
  reuniones: ['reunión', 'meeting', 'junta', 'conferencia', 'llamada', 'videollamada'],
  cumpleanos: ['cumpleaños', 'cumple', 'birthday', 'fiesta', 'celebración'],
  citas: ['cita', 'appointment', 'consulta', 'médico', 'doctor', 'dentista'],
  eventos: ['evento', 'event', 'fiesta', 'party', 'celebración', 'ceremonia'],
  viajes: ['viaje', 'trip', 'vacaciones', 'vacation', 'vuelo', 'hotel'],
  trabajo: ['trabajo', 'work', 'oficina', 'proyecto', 'deadline', 'entrega'],
  personal: ['cita', 'date', 'romántico', 'aniversario', 'graduación']
},

// Por:
eventKeywords: {
  reuniones: ['reunión', 'meeting', 'junta', 'conferencia', 'llamada', 'videollamada'],
  cumpleanos: ['cumpleaños', 'cumple', 'birthday', 'fiesta', 'celebración'],
  citas: ['cita', 'appointment', 'consulta', 'médico', 'doctor', 'dentista'],
  eventos: ['evento', 'event', 'fiesta', 'party', 'celebración', 'ceremonia'],
  viajes: ['viaje', 'trip', 'vacaciones', 'vacation', 'vuelo', 'hotel'],
  trabajo: ['trabajo', 'work', 'oficina', 'proyecto', 'deadline', 'entrega'],
  personal: ['cita', 'date', 'romántico', 'aniversario', 'graduación'],
  deportes: ['partido', 'entrenamiento', 'gym', 'ejercicio', 'running', 'fútbol'],
  estudios: ['examen', 'prueba', 'tarea', 'proyecto', 'clase', 'universidad'],
  familia: ['familia', 'padres', 'hermanos', 'abuelos', 'reunión familiar']
},
*/

// Ejemplo de función personalizada para detectar eventos específicos
function detectCustomEvents(text, sender, timestamp, chatName) {
  const customEvents = [];
  
  // Detectar eventos de trabajo remoto
  if (text.toLowerCase().includes('home office') || text.toLowerCase().includes('trabajo desde casa')) {
    customEvents.push({
      type: 'trabajo_remoto',
      text: text,
      sender: sender,
      chatName: chatName,
      timestamp: timestamp,
      confidence: 0.9
    });
  }
  
  // Detectar eventos de entrega
  if (text.toLowerCase().includes('entrega') && text.toLowerCase().includes('paquete')) {
    customEvents.push({
      type: 'entrega',
      text: text,
      sender: sender,
      chatName: chatName,
      timestamp: timestamp,
      confidence: 0.8
    });
  }
  
  return customEvents;
}

// Ejemplo de función para calcular confianza personalizada
function calculateCustomConfidence(text, eventType, dates, times) {
  let confidence = 0.3; // Base confidence
  
  // Aumentar confianza si hay fecha específica
  if (dates.length > 0) confidence += 0.3;
  
  // Aumentar confianza si hay hora específica
  if (times.length > 0) confidence += 0.2;
  
  // Aumentar confianza si hay contexto temporal
  if (hasTemporalContext(text.toLowerCase())) confidence += 0.2;
  
  // Aumentar confianza para ciertos tipos de eventos
  const highConfidenceTypes = ['citas', 'reuniones'];
  if (highConfidenceTypes.includes(eventType)) confidence += 0.1;
  
  // Aumentar confianza si el mensaje es largo (más contexto)
  if (text.length > 50) confidence += 0.1;
  
  return Math.min(confidence, 1.0);
}

// Ejemplo de función para filtrar eventos por chat
function shouldProcessChat(chatName) {
  // Solo procesar chats importantes
  const importantChats = ['Familia', 'Trabajo', 'Amigos'];
  return importantChats.some(chat => chatName.includes(chat));
}

// Ejemplo de función para filtrar eventos por remitente
function shouldProcessSender(sender) {
  // Ignorar mensajes de grupos o bots
  const ignoredSenders = ['WhatsApp', 'Sistema', 'Bot'];
  return !ignoredSenders.some(ignored => sender.includes(ignored));
}

console.log('Ejemplos de personalización cargados. Modifica content.js según tus necesidades.');
