// WhatsApp Events Tracker - Background Script Mejorado
class BackgroundManager {
  constructor() {
    this.config = this.loadConfiguration();
    this.performanceMetrics = {
      eventsProcessed: 0,
      notificationsSent: 0,
      lastCleanup: null
    };
    this.init();
  }

  loadConfiguration() {
    // Configuración por defecto que se puede personalizar
    return {
      enableNotifications: true,
      maxEvents: 1000,
      cleanupDays: 30,
      enableAutoCleanup: true,
      maxNotificationsPerDay: 10,
      debugMode: false
    };
  }

  init() {
    console.log('WhatsApp Events Tracker Background iniciado');
    
    // Escuchar mensajes del content script
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      this.handleMessage(message, sender, sendResponse);
      return true; // Mantener el canal abierto para respuestas asíncronas
    });

    // Configurar alarmas para limpieza periódica
    this.setupPeriodicCleanup();
  }

  async handleMessage(message, sender, sendResponse) {
    try {
      switch (message.type) {
        case 'EVENTS_DETECTED':
          await this.handleEventsDetected(message.events);
          sendResponse({ success: true });
          break;
        
        case 'GET_EVENTS':
          const events = await this.getEvents();
          sendResponse({ events });
          break;
        
        case 'CLEAR_EVENTS':
          await this.clearEvents();
          sendResponse({ success: true });
          break;
        
        case 'GET_METRICS':
          sendResponse({ 
            success: true, 
            metrics: this.getPerformanceMetrics() 
          });
          break;
        
        case 'UPDATE_CONFIG':
          this.updateConfig(message.config);
          sendResponse({ success: true });
          break;
        
        default:
          sendResponse({ error: 'Tipo de mensaje no reconocido' });
      }
    } catch (error) {
      console.error('Error en background script:', error);
      sendResponse({ error: error.message });
    }
  }

  async handleEventsDetected(events) {
    if (this.config.debugMode) {
      console.log(`Background: ${events.length} eventos detectados`);
    }
    
    // Actualizar métricas de rendimiento
    this.performanceMetrics.eventsProcessed += events.length;
    
    // Aquí podrías añadir lógica adicional como:
    // - Enviar notificaciones
    // - Sincronizar con servicios externos
    // - Aplicar filtros adicionales
    
    // Ejemplo: Notificar si se detecta un evento de alta confianza
    if (this.config.enableNotifications) {
      const highConfidenceEvents = events.filter(event => event.confidence > 0.8);
      if (highConfidenceEvents.length > 0) {
        await this.showNotification(highConfidenceEvents);
      }
    }
  }

  async getEvents() {
    const result = await chrome.storage.local.get(['events']);
    return result.events || [];
  }

  async clearEvents() {
    await chrome.storage.local.remove(['events']);
  }

  async showNotification(events) {
    try {
      // Verificar límite de notificaciones por día
      const today = new Date().toDateString();
      const lastNotificationDate = await chrome.storage.local.get(['lastNotificationDate', 'notificationsToday']);
      
      if (lastNotificationDate.lastNotificationDate !== today) {
        // Nuevo día, resetear contador
        await chrome.storage.local.set({ 
          lastNotificationDate: today, 
          notificationsToday: 0 
        });
      }
      
      const notificationsToday = lastNotificationDate.notificationsToday || 0;
      if (notificationsToday >= this.config.maxNotificationsPerDay) {
        if (this.config.debugMode) {
          console.log('Límite de notificaciones diarias alcanzado');
        }
        return;
      }
      
      // Crear notificación
      if (events.length === 1) {
        const event = events[0];
        await chrome.notifications.create({
          type: 'basic',
          iconUrl: 'icons/icon48.png',
          title: 'Evento detectado en WhatsApp',
          message: `${event.type}: ${event.text.substring(0, 50)}...`,
          priority: 1
        });
      } else {
        await chrome.notifications.create({
          type: 'basic',
          iconUrl: 'icons/icon48.png',
          title: 'Eventos detectados en WhatsApp',
          message: `Se detectaron ${events.length} eventos importantes`,
          priority: 1
        });
      }
      
      // Actualizar contador de notificaciones
      await chrome.storage.local.set({ 
        notificationsToday: notificationsToday + 1 
      });
      
      this.performanceMetrics.notificationsSent++;
      
    } catch (error) {
      console.error('Error mostrando notificación:', error);
    }
  }

  setupPeriodicCleanup() {
    if (!this.config.enableAutoCleanup) {
      return;
    }
    
    // Limpiar eventos antiguos cada semana
    chrome.alarms.create('weeklyCleanup', {
      delayInMinutes: 60 * 24 * 7, // 1 semana
      periodInMinutes: 60 * 24 * 7 // Repetir cada semana
    });

    chrome.alarms.onAlarm.addListener((alarm) => {
      if (alarm.name === 'weeklyCleanup') {
        this.cleanupOldEvents();
      }
    });
  }

  async cleanupOldEvents() {
    try {
      const result = await chrome.storage.local.get(['events']);
      const events = result.events || [];
      
      // Mantener solo eventos de los últimos días configurados
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - this.config.cleanupDays);
      
      const recentEvents = events.filter(event => 
        new Date(event.createdAt) > cutoffDate
      );
      
      if (recentEvents.length !== events.length) {
        await chrome.storage.local.set({ events: recentEvents });
        const deletedCount = events.length - recentEvents.length;
        
        if (this.config.debugMode) {
          console.log(`Limpieza: Eliminados ${deletedCount} eventos antiguos`);
        }
        
        this.performanceMetrics.lastCleanup = new Date().toISOString();
      }
    } catch (error) {
      console.error('Error en limpieza de eventos:', error);
    }
  }

  // Método para obtener métricas de rendimiento
  getPerformanceMetrics() {
    return {
      ...this.performanceMetrics,
      config: this.config
    };
  }

  // Método para actualizar configuración
  updateConfig(newConfig) {
    this.config = { ...this.config, ...newConfig };
    console.log('Configuración del background actualizada:', this.config);
  }
}

// Inicializar el background manager
new BackgroundManager();
