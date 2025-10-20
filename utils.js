// WhatsApp Events Tracker - Utilidades y Manejo de Errores
class ErrorHandler {
  constructor() {
    this.errorCount = 0;
    this.maxErrors = 100;
    this.errorLog = [];
  }

  // Manejar errores de forma centralizada
  handleError(error, context = '', severity = 'medium') {
    this.errorCount++;
    
    const errorInfo = {
      timestamp: new Date().toISOString(),
      message: error.message || error.toString(),
      stack: error.stack,
      context: context,
      severity: severity,
      count: this.errorCount
    };
    
    this.errorLog.push(errorInfo);
    
    // Mantener solo los últimos errores
    if (this.errorLog.length > this.maxErrors) {
      this.errorLog.shift();
    }
    
    // Log según severidad
    switch (severity) {
      case 'low':
        console.warn(`⚠️ [${context}] ${errorInfo.message}`);
        break;
      case 'medium':
        console.error(`❌ [${context}] ${errorInfo.message}`);
        break;
      case 'high':
        console.error(`🚨 [${context}] ${errorInfo.message}`);
        console.error('Stack trace:', error.stack);
        break;
      default:
        console.error(`❌ [${context}] ${errorInfo.message}`);
    }
    
    return errorInfo;
  }

  // Obtener estadísticas de errores
  getErrorStats() {
    const stats = {
      totalErrors: this.errorCount,
      recentErrors: this.errorLog.slice(-10),
      errorTypes: {},
      severityCount: { low: 0, medium: 0, high: 0 }
    };
    
    this.errorLog.forEach(error => {
      // Contar por tipo de error
      const errorType = error.message.split(':')[0];
      stats.errorTypes[errorType] = (stats.errorTypes[errorType] || 0) + 1;
      
      // Contar por severidad
      stats.severityCount[error.severity]++;
    });
    
    return stats;
  }

  // Limpiar log de errores
  clearErrorLog() {
    this.errorLog = [];
    this.errorCount = 0;
    console.log('Log de errores limpiado');
  }
}

class PerformanceMonitor {
  constructor() {
    this.metrics = {
      startTime: performance.now(),
      operations: {},
      memoryUsage: [],
      lastUpdate: null
    };
  }

  // Iniciar medición de operación
  startOperation(operationName) {
    this.metrics.operations[operationName] = {
      startTime: performance.now(),
      count: 0,
      totalTime: 0,
      averageTime: 0
    };
  }

  // Finalizar medición de operación
  endOperation(operationName) {
    const operation = this.metrics.operations[operationName];
    if (operation) {
      const duration = performance.now() - operation.startTime;
      operation.count++;
      operation.totalTime += duration;
      operation.averageTime = operation.totalTime / operation.count;
    }
  }

  // Obtener métricas de rendimiento
  getMetrics() {
    const currentTime = performance.now();
    const uptime = currentTime - this.metrics.startTime;
    
    return {
      uptime: uptime,
      operations: this.metrics.operations,
      memoryUsage: this.metrics.memoryUsage,
      lastUpdate: this.metrics.lastUpdate
    };
  }

  // Actualizar métricas de memoria
  updateMemoryUsage() {
    if (performance.memory) {
      this.metrics.memoryUsage.push({
        timestamp: Date.now(),
        used: performance.memory.usedJSHeapSize,
        total: performance.memory.totalJSHeapSize,
        limit: performance.memory.jsHeapSizeLimit
      });
      
      // Mantener solo los últimos 100 registros
      if (this.metrics.memoryUsage.length > 100) {
        this.metrics.memoryUsage.shift();
      }
    }
  }
}

class ValidationUtils {
  // Validar configuración
  static validateConfig(config) {
    const errors = [];
    
    if (config.maxEvents && (config.maxEvents < 1 || config.maxEvents > 10000)) {
      errors.push('maxEvents debe estar entre 1 y 10000');
    }
    
    if (config.confidenceThreshold && (config.confidenceThreshold < 0 || config.confidenceThreshold > 1)) {
      errors.push('confidenceThreshold debe estar entre 0 y 1');
    }
    
    if (config.cleanupDays && (config.cleanupDays < 1 || config.cleanupDays > 365)) {
      errors.push('cleanupDays debe estar entre 1 y 365');
    }
    
    return errors;
  }

  // Validar evento
  static validateEvent(event) {
    const errors = [];
    
    if (!event.type) {
      errors.push('El evento debe tener un tipo');
    }
    
    if (!event.text || event.text.length < 5) {
      errors.push('El evento debe tener texto válido');
    }
    
    if (!event.sender) {
      errors.push('El evento debe tener un remitente');
    }
    
    if (!event.timestamp) {
      errors.push('El evento debe tener un timestamp');
    }
    
    if (event.confidence && (event.confidence < 0 || event.confidence > 1)) {
      errors.push('La confianza debe estar entre 0 y 1');
    }
    
    return errors;
  }

  // Validar mensaje
  static validateMessage(message) {
    const errors = [];
    
    if (!message || typeof message !== 'object') {
      errors.push('El mensaje debe ser un objeto válido');
      return errors;
    }
    
    if (!message.type) {
      errors.push('El mensaje debe tener un tipo');
    }
    
    if (!message.data && !message.events) {
      errors.push('El mensaje debe tener datos o eventos');
    }
    
    return errors;
  }
}

class StorageUtils {
  // Guardar datos de forma segura
  static async safeSet(key, value) {
    try {
      await chrome.storage.local.set({ [key]: value });
      return true;
    } catch (error) {
      console.error('Error guardando datos:', error);
      return false;
    }
  }

  // Obtener datos de forma segura
  static async safeGet(key, defaultValue = null) {
    try {
      const result = await chrome.storage.local.get([key]);
      return result[key] !== undefined ? result[key] : defaultValue;
    } catch (error) {
      console.error('Error obteniendo datos:', error);
      return defaultValue;
    }
  }

  // Limpiar datos de forma segura
  static async safeRemove(key) {
    try {
      await chrome.storage.local.remove([key]);
      return true;
    } catch (error) {
      console.error('Error eliminando datos:', error);
      return false;
    }
  }

  // Obtener tamaño de almacenamiento usado
  static async getStorageSize() {
    try {
      const result = await chrome.storage.local.get();
      const size = JSON.stringify(result).length;
      return size;
    } catch (error) {
      console.error('Error obteniendo tamaño de almacenamiento:', error);
      return 0;
    }
  }
}

class NetworkUtils {
  // Verificar conectividad
  static async checkConnectivity() {
    try {
      const response = await fetch('https://web.whatsapp.com', { 
        method: 'HEAD',
        mode: 'no-cors'
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  // Verificar si WhatsApp Web está disponible
  static async checkWhatsAppWeb() {
    try {
      const response = await fetch('https://web.whatsapp.com', { 
        method: 'HEAD',
        mode: 'no-cors'
      });
      return true;
    } catch (error) {
      return false;
    }
  }
}

class DOMUtils {
  // Buscar elemento de forma segura
  static safeQuerySelector(selector, parent = document) {
    try {
      return parent.querySelector(selector);
    } catch (error) {
      console.error('Error en querySelector:', error);
      return null;
    }
  }

  // Buscar elementos de forma segura
  static safeQuerySelectorAll(selector, parent = document) {
    try {
      return parent.querySelectorAll(selector);
    } catch (error) {
      console.error('Error en querySelectorAll:', error);
      return [];
    }
  }

  // Obtener texto de elemento de forma segura
  static safeGetText(element) {
    try {
      return element ? element.textContent?.trim() : '';
    } catch (error) {
      console.error('Error obteniendo texto:', error);
      return '';
    }
  }

  // Obtener atributo de elemento de forma segura
  static safeGetAttribute(element, attribute) {
    try {
      return element ? element.getAttribute(attribute) : null;
    } catch (error) {
      console.error('Error obteniendo atributo:', error);
      return null;
    }
  }
}

// Instancias globales
const errorHandler = new ErrorHandler();
const performanceMonitor = new PerformanceMonitor();

// Exportar utilidades
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ErrorHandler,
    PerformanceMonitor,
    ValidationUtils,
    StorageUtils,
    NetworkUtils,
    DOMUtils,
    errorHandler,
    performanceMonitor
  };
} else if (typeof window !== 'undefined') {
  window.ErrorHandler = ErrorHandler;
  window.PerformanceMonitor = PerformanceMonitor;
  window.ValidationUtils = ValidationUtils;
  window.StorageUtils = StorageUtils;
  window.NetworkUtils = NetworkUtils;
  window.DOMUtils = DOMUtils;
  window.errorHandler = errorHandler;
  window.performanceMonitor = performanceMonitor;
}

console.log('Utilidades de WhatsApp Events Tracker cargadas');
