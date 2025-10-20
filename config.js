// WhatsApp Events Tracker - Archivo de Configuración
// Modifica estos valores para personalizar el comportamiento de la extensión

const CONFIG = {
  // Configuración general
  general: {
    // Habilitar modo debug (muestra más información en consola)
    debugMode: true, // Habilitado para debugging
    
    // Habilitar notificaciones del sistema
    enableNotifications: true,
    
    // Máximo número de eventos a mantener en almacenamiento
    maxEvents: 1000,
    
      // Umbral mínimo de confianza para guardar eventos (0.0 - 1.0)
      confidenceThreshold: 0.1, // Reducido para ser más flexible
    
    // Habilitar limpieza automática de eventos antiguos
    enableAutoCleanup: true,
    
    // Días después de los cuales limpiar eventos automáticamente
    cleanupDays: 30,
    
    // Máximo número de notificaciones por día
    maxNotificationsPerDay: 10
  },

  // Configuración de detección de eventos
  detection: {
    // Longitud mínima de mensaje para procesar
    minMessageLength: 10,
    
    // Longitud máxima de mensaje para procesar
    maxMessageLength: 2000,
    
    // Habilitar detección de eventos en mensajes históricos
    enableHistoricalDetection: true,
    
    // Tamaño de lote para procesamiento de mensajes
    batchSize: 50,
    
    // Pausa entre lotes de procesamiento (ms)
    batchDelay: 100
  },

  // Configuración de rendimiento
  performance: {
    // Habilitar modo de rendimiento (reduce logging y operaciones costosas)
    enablePerformanceMode: false,
    
    // Intervalo de actualización de métricas (ms)
    metricsUpdateInterval: 5000,
    
    // Máximo número de intentos de inicialización
    maxInitializationAttempts: 5,
    
    // Tiempo de espera entre intentos de inicialización (ms)
    initializationDelay: 2000
  },

  // Configuración de selectores CSS
  selectors: {
    // Selectores principales para contenedor de mensajes
    messageContainer: [
      '[data-testid="conversation-panel-messages"]',
      'div[data-testid="conversation-panel-messages"]',
      '#main div[role="application"]',
      'div[role="application"]'
    ],
    
    // Selectores para mensajes individuales
    messageElements: [
      '[data-testid="msg-container"]',
      'div[data-testid="msg-container"]',
      'div[role="listitem"]',
      '.copyable-text',
      'div[data-testid*="msg"]'
    ],
    
    // Selectores para texto del mensaje
    messageText: [
      '[data-testid="msg-container"] span[dir="ltr"]',
      '[data-testid="msg-container"] span',
      'span[dir="ltr"]',
      '.copyable-text span',
      'span'
    ],
    
    // Selectores para nombre del chat
    chatName: [
      '[data-testid="conversation-header"] span[title]',
      '[data-testid="conversation-header"] span',
      'div[role="banner"] span',
      'header span'
    ]
  },

  // Configuración de patrones de eventos
  eventPatterns: {
    // Patrones de fechas adicionales
    customDatePatterns: [
      /(\d{1,2})\s+de\s+(\w+)\s+de\s+(\d{4})/g, // "15 de diciembre de 2024"
      /(\w+)\s+(\d{1,2})/g, // "diciembre 15"
      /(\d{1,2})\s+(\w+)/g, // "15 diciembre"
    ],
    
    // Patrones de tiempo adicionales
    customTimePatterns: [
      /a\s+las\s+(\d{1,2}):(\d{2})/gi, // "a las 10:00"
      /a\s+las\s+(\d{1,2})/gi, // "a las 10"
      /(\d{1,2})\s+horas?/gi, // "10 horas"
      /(\d{1,2})\s+hs/gi, // "10 hs"
    ],
    
    // Palabras clave adicionales para tipos de eventos
    customEventKeywords: {
      deportes: ['partido', 'entrenamiento', 'gym', 'ejercicio', 'running', 'fútbol', 'futbol', 'voley', 'volley', 'voleibol', 'básquet', 'basquet', 'basketball', 'basket', 'handball', 'rugby', 'hockey', 'paddle', 'pádel', 'padel', 'golf', 'boxeo', 'karate', 'taekwondo', 'yoga', 'pilates', 'crossfit', 'spinning', 'zumba', 'danza', 'baile'],
      estudios: ['examen', 'prueba', 'tarea', 'proyecto', 'clase', 'universidad', 'colegio'],
      familia: ['familia', 'padres', 'hermanos', 'abuelos', 'reunión familiar', 'tía', 'tío'],
      compras: ['compras', 'shopping', 'tienda', 'supermercado', 'mercado', 'centro comercial'],
      salud: ['médico', 'doctor', 'dentista', 'hospital', 'clínica', 'consulta', 'cita médica'],
      transporte: ['taxi', 'uber', 'bus', 'metro', 'tren', 'avión', 'aeropuerto', 'estación'],
      comida: ['asado', 'asados', 'parrilla', 'barbacoa', 'bbq', 'pizza', 'hamburguesa', 'sushi', 'pasta', 'empanadas', 'choripán', 'choripan', 'milanesa', 'pollo', 'carne', 'pescado', 'mariscos', 'ensalada', 'postre', 'torta', 'tarta', 'helado', 'dulce', 'salado'],
      juntadas: ['juntada', 'juntadas', 'reunión', 'reunion', 'encuentro', 'encuentros', 'quedada', 'quedadas', 'salida', 'salidas', 'paseo', 'paseos', 'excursión', 'excursion', 'excursiones', 'actividad', 'actividades', 'plan', 'planes', 'programa', 'programas'],
      bares: ['bar', 'bars', 'pub', 'pubs', 'discoteca', 'discotecas', 'bailar', 'bailando', 'música', 'musica', 'banda', 'bandas', 'concierto', 'conciertos', 'show', 'shows', 'karaoke', 'pool', 'billar', 'mesa', 'mesas', 'copa', 'copas', 'trago', 'tragos', 'cerveza', 'cervezas', 'vino', 'vinos', 'whisky', 'vodka', 'ron', 'gin', 'tequila', 'mojito', 'caipirinha', 'margarita', 'martini', 'cóctel', 'coctel', 'cocteles'],
      viajes: ['viaje', 'trip', 'vacaciones', 'vacation', 'vuelo', 'hotel', 'avión', 'aeropuerto', 'reserva', 'booking', 'alojamiento', 'destino', 'turismo', 'excursión', 'excursion', 'paseo', 'salida', 'viajar', 'turismo', 'destino', 'ciudad', 'país', 'pais']
    },
    
    // Palabras temporales adicionales
    customTemporalWords: [
      'mañana', 'hoy', 'ayer', 'pasado mañana', 'esta semana', 'próxima semana',
      'el lunes', 'el martes', 'el miércoles', 'el jueves', 'el viernes', 
      'el sábado', 'el domingo', 'lunes', 'martes', 'miércoles', 'jueves', 
      'viernes', 'sábado', 'domingo', 'por la mañana', 'por la tarde', 'por la noche',
      'en la mañana', 'en la tarde', 'en la noche', 'al mediodía', 'temprano', 'tarde'
    ]
  },

  // Configuración de filtros
  filters: {
    // Chats a procesar (array de nombres o patrones)
    allowedChats: [], // Vacío = procesar todos
    
    // Chats a ignorar (array de nombres o patrones)
    ignoredChats: ['WhatsApp', 'Sistema', 'Bot'],
    
    // Remitentes a ignorar (array de nombres o patrones)
    ignoredSenders: ['WhatsApp', 'Sistema', 'Bot'],
    
    // Tipos de eventos a procesar (array de tipos)
    allowedEventTypes: [], // Vacío = procesar todos
    
    // Tipos de eventos a ignorar (array de tipos)
    ignoredEventTypes: []
  },

  // Configuración de exportación
  export: {
    // Formato por defecto para exportación
    defaultFormat: 'json', // 'json' o 'csv'
    
    // Incluir métricas de rendimiento en exportación
    includeMetrics: true,
    
    // Incluir configuración en exportación
    includeConfig: false,
    
    // Comprimir archivos de exportación
    compressExport: false
  }
};

// Función para obtener configuración con valores por defecto
function getConfig() {
  return CONFIG;
}

// Función para actualizar configuración
function updateConfig(newConfig) {
  Object.assign(CONFIG, newConfig);
  console.log('Configuración actualizada:', CONFIG);
}

// Función para resetear configuración a valores por defecto
function resetConfig() {
  // Recargar la configuración por defecto
  location.reload();
}

// Exportar configuración para uso en otros archivos
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CONFIG, getConfig, updateConfig, resetConfig };
} else if (typeof window !== 'undefined') {
  window.CONFIG = CONFIG;
  window.getConfig = getConfig;
  window.updateConfig = updateConfig;
  window.resetConfig = resetConfig;
}

console.log('Configuración de WhatsApp Events Tracker cargada');
