// WhatsApp Events Tracker - Popup Script Mejorado
class PopupManager {
  constructor() {
    this.events = [];
    this.currentFilter = 'all';
    this.config = this.loadConfiguration();
    this.performanceMetrics = null;
    this.init();
  }

  loadConfiguration() {
    // Configuración por defecto
    return {
      enableNotifications: true,
      maxEvents: 1000,
      confidenceThreshold: 0.3,
      enableAutoCleanup: true,
      cleanupDays: 30,
      debugMode: false
    };
  }

  async init() {
    await this.loadEvents();
    this.setupEventListeners();
    this.updateStats();
    await this.checkWhatsAppStatus();
    await this.loadPerformanceMetrics();
    this.renderEvents();
  }

  async checkWhatsAppStatus() {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (!tab || !tab.url.includes('web.whatsapp.com')) {
        this.showWhatsAppNotOpen();
        return;
      }

      // Verificar si el content script está funcionando
      try {
        const response = await chrome.tabs.sendMessage(tab.id, { type: 'PING' });
        if (response && response.status === 'ready') {
          console.log('✅ WhatsApp Web está listo y funcionando');
          if (response.metrics) {
            this.performanceMetrics = response.metrics;
          }
        }
      } catch (error) {
        console.log('⚠️ Content script no responde:', error.message);
        this.showWhatsAppLoading();
      }
      
    } catch (error) {
      console.error('Error verificando estado:', error);
    }
  }

  async loadPerformanceMetrics() {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (tab && tab.url.includes('web.whatsapp.com')) {
        try {
          const response = await chrome.tabs.sendMessage(tab.id, { type: 'GET_METRICS' });
          if (response && response.success) {
            this.performanceMetrics = response.metrics;
            console.log('📊 Métricas de rendimiento cargadas:', this.performanceMetrics);
          }
        } catch (error) {
          console.log('⚠️ No se pudieron cargar las métricas:', error.message);
        }
      }
    } catch (error) {
      console.error('Error cargando métricas:', error);
    }
  }

  showWhatsAppNotOpen() {
    const container = document.getElementById('eventsContainer');
    container.innerHTML = `
      <div class="no-events">
        <div class="no-events-icon">🌐</div>
        <div>Abre WhatsApp Web para usar la extensión</div>
        <div style="font-size: 11px; margin-top: 5px; opacity: 0.7;">
          Ve a web.whatsapp.com primero
        </div>
        <button onclick="window.open('https://web.whatsapp.com', '_blank')" style="margin-top: 10px; padding: 5px 10px; background: #25D366; color: white; border: none; border-radius: 3px; cursor: pointer;">
          🚀 Abrir WhatsApp Web
        </button>
      </div>
    `;
  }

  showWhatsAppLoading() {
    const container = document.getElementById('eventsContainer');
    container.innerHTML = `
      <div class="no-events">
        <div class="no-events-icon">⏳</div>
        <div>WhatsApp Web se está cargando...</div>
        <div style="font-size: 11px; margin-top: 5px; opacity: 0.7;">
          Espera unos segundos y vuelve a intentar
        </div>
        <button onclick="location.reload()" style="margin-top: 10px; padding: 5px 10px; background: #25D366; color: white; border: none; border-radius: 3px; cursor: pointer;">
          🔄 Reintentar
        </button>
      </div>
    `;
  }

  async loadEvents() {
    try {
      const result = await chrome.storage.local.get(['events']);
      this.events = result.events || [];
      this.events.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } catch (error) {
      console.error('Error cargando eventos:', error);
      this.events = [];
    }
  }

  setupEventListeners() {
    // Botón de actualizar
    document.getElementById('refreshBtn').addEventListener('click', () => {
      this.refreshEvents();
    });

    // Botón de escanear todo
    document.getElementById('scanAllBtn').addEventListener('click', () => {
      this.scanAllMessages();
    });

    // Botón de exportar
    document.getElementById('exportBtn').addEventListener('click', () => {
      this.exportEvents();
    });

    // Botón de limpiar
    document.getElementById('clearBtn').addEventListener('click', () => {
      this.clearEvents();
    });

    // Filtros
    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        this.setFilter(e.target.dataset.filter);
      });
    });
  }

  async refreshEvents() {
    const loadingContainer = document.getElementById('eventsContainer');
    loadingContainer.innerHTML = `
      <div class="loading">
        <div class="spinner"></div>
        <div>Actualizando eventos...</div>
      </div>
    `;

    await this.loadEvents();
    await this.loadPerformanceMetrics();
    this.updateStats();
    this.renderEvents();
  }

  async scanAllMessages() {
    const loadingContainer = document.getElementById('eventsContainer');
    loadingContainer.innerHTML = `
      <div class="loading">
        <div class="spinner"></div>
        <div>Cargando todos los mensajes históricos...</div>
        <div style="font-size: 11px; margin-top: 5px; opacity: 0.7;">
          Haciendo scroll automático para cargar miles de mensajes<br>
          Esto puede tomar 1-2 minutos dependiendo de la cantidad
        </div>
      </div>
    `;

    try {
      // Obtener la pestaña activa
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (!tab) {
        throw new Error('No se pudo obtener la pestaña activa');
      }

      if (!tab.url.includes('web.whatsapp.com')) {
        loadingContainer.innerHTML = `
          <div class="no-events">
            <div class="no-events-icon">⚠️</div>
            <div>Abre WhatsApp Web para escanear mensajes</div>
            <div style="font-size: 11px; margin-top: 5px; opacity: 0.7;">
              Ve a web.whatsapp.com primero
            </div>
          </div>
        `;
        return;
      }

      // Intentar comunicación con reintentos
      console.log('📤 Enviando mensaje SCAN_ALL_MESSAGES a tab:', tab.id);
      const response = await this.sendMessageWithRetry(tab.id, { type: 'SCAN_ALL_MESSAGES' });
      console.log('📥 Respuesta recibida:', response);
      
      if (response && response.success) {
        loadingContainer.innerHTML = `
          <div class="loading">
            <div class="spinner"></div>
            <div>Procesando ${response.processed || 0} mensajes encontrados...</div>
            <div style="font-size: 11px; margin-top: 5px; opacity: 0.7;">
              Analizando eventos en todos los mensajes cargados
            </div>
            ${response.errors > 0 ? `
              <div style="font-size: 11px; margin-top: 5px; color: #ff6b6b;">
                ⚠️ ${response.errors} errores durante el procesamiento
              </div>
            ` : ''}
          </div>
        `;
        
        // Esperar y actualizar
        setTimeout(async () => {
          await this.loadEvents();
          await this.loadPerformanceMetrics();
          this.updateStats();
          this.renderEvents();
        }, 2000);
      } else {
        throw new Error('No se recibió respuesta del content script');
      }
      
    } catch (error) {
      console.error('❌ Error escaneando mensajes:', error);
      console.log('📊 Detalles del error:', {
        message: error.message,
        stack: error.stack,
        tabId: tab?.id,
        tabUrl: tab?.url
      });
      
      // Mostrar mensaje de error más específico con opciones de solución
      let errorMessage = 'Error al escanear mensajes';
      let solutionMessage = 'Recarga WhatsApp Web e intenta de nuevo';
      
      if (error.message.includes('Could not establish connection')) {
        errorMessage = 'WhatsApp Web no está completamente cargado';
        solutionMessage = 'Espera a que WhatsApp Web termine de cargar y vuelve a intentar';
      } else if (error.message.includes('No se pudo obtener')) {
        errorMessage = 'No se pudo acceder a la pestaña';
        solutionMessage = 'Asegúrate de estar en WhatsApp Web';
      } else if (error.message.includes('timeout')) {
        errorMessage = 'La operación tardó demasiado';
        solutionMessage = 'WhatsApp Web puede estar sobrecargado, intenta de nuevo';
      }
      
      loadingContainer.innerHTML = `
        <div class="no-events">
          <div class="no-events-icon">❌</div>
          <div>${errorMessage}</div>
          <div style="font-size: 11px; margin-top: 5px; opacity: 0.7;">
            ${solutionMessage}
          </div>
          <button onclick="location.reload()" style="margin-top: 10px; padding: 5px 10px; background: #25D366; color: white; border: none; border-radius: 3px; cursor: pointer;">
            🔄 Reintentar
          </button>
        </div>
      `;
    }
  }

  async sendMessageWithRetry(tabId, message, maxRetries = 3) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`🔄 Intento ${attempt}/${maxRetries} de comunicación con WhatsApp Web`);
        
        const response = await chrome.tabs.sendMessage(tabId, message);
        console.log('✅ Comunicación exitosa:', response);
        return response;
        
      } catch (error) {
        console.log(`❌ Intento ${attempt} falló:`, error.message);
        
        if (attempt === maxRetries) {
          throw error;
        }
        
        // Esperar antes del siguiente intento
        await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
      }
    }
  }

  setFilter(filter) {
    this.currentFilter = filter;
    
    // Actualizar tabs activos
    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.classList.remove('active');
    });
    document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
    
    this.renderEvents();
  }

  updateStats() {
    const totalEvents = this.events.length;
    const today = new Date().toDateString();
    const todayEvents = this.events.filter(event => 
      new Date(event.createdAt).toDateString() === today
    ).length;
    
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const weekEvents = this.events.filter(event => 
      new Date(event.createdAt) >= weekStart
    ).length;

    document.getElementById('totalEvents').textContent = totalEvents;
    document.getElementById('todayEvents').textContent = todayEvents;
    document.getElementById('weekEvents').textContent = weekEvents;

    // Mostrar métricas de rendimiento si están disponibles
    if (this.performanceMetrics) {
      this.displayPerformanceMetrics();
    }
  }

  displayPerformanceMetrics() {
    // Crear o actualizar elemento de métricas
    let metricsElement = document.getElementById('performanceMetrics');
    if (!metricsElement) {
      metricsElement = document.createElement('div');
      metricsElement.id = 'performanceMetrics';
      metricsElement.className = 'performance-metrics';
      document.querySelector('.stats').appendChild(metricsElement);
    }

    const metrics = this.performanceMetrics;
    metricsElement.innerHTML = `
      <div class="metrics-title">📊 Rendimiento</div>
      <div class="metrics-grid">
        <div class="metric-item">
          <span class="metric-label">Mensajes procesados:</span>
          <span class="metric-value">${metrics.messagesProcessed || 0}</span>
        </div>
        <div class="metric-item">
          <span class="metric-label">Eventos detectados:</span>
          <span class="metric-value">${metrics.eventsDetected || 0}</span>
        </div>
        <div class="metric-item">
          <span class="metric-label">Último procesamiento:</span>
          <span class="metric-value">${metrics.lastProcessTime ? metrics.lastProcessTime.toFixed(2) + 'ms' : 'N/A'}</span>
        </div>
        <div class="metric-item">
          <span class="metric-label">Modo debug:</span>
          <span class="metric-value">${metrics.config?.debugMode ? '✅' : '❌'}</span>
        </div>
      </div>
    `;
  }

  renderEvents() {
    const container = document.getElementById('eventsContainer');
    
    let filteredEvents = this.events;
    if (this.currentFilter !== 'all') {
      filteredEvents = this.events.filter(event => event.type === this.currentFilter);
    }

    if (filteredEvents.length === 0) {
      container.innerHTML = `
        <div class="no-events">
          <div class="no-events-icon">📭</div>
          <div>No hay eventos ${this.currentFilter === 'all' ? '' : `de tipo ${this.currentFilter}`}</div>
          <div style="font-size: 11px; margin-top: 5px; opacity: 0.7;">
            Los eventos se detectan automáticamente en WhatsApp Web
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = filteredEvents.map(event => this.renderEvent(event)).join('');
  }

  renderEvent(event) {
    const eventDate = event.detectedDate ? 
      new Date(event.detectedDate).toLocaleDateString('es-ES') : 
      'Sin fecha';
    
    const eventTime = event.detectedTime || 'Sin hora';
    
    const confidencePercentage = Math.round(event.confidence * 100);
    
    const typeLabels = {
      reuniones: 'Reunión',
      cumpleanos: 'Cumpleaños',
      citas: 'Cita',
      eventos: 'Evento',
      viajes: 'Viaje',
      trabajo: 'Trabajo',
      personal: 'Personal'
    };

    return `
      <div class="event-item ${event.type}">
        <div class="event-header">
          <span class="event-type">${typeLabels[event.type] || event.type}</span>
          <span class="event-confidence">${confidencePercentage}%</span>
        </div>
        <div class="event-text">${this.escapeHtml(event.text)}</div>
        <div class="event-meta">
          <span class="event-date">${eventDate} ${eventTime}</span>
          <span>${event.sender} • ${event.chatName}</span>
        </div>
      </div>
    `;
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  exportEvents() {
    const dataToExport = {
      exportDate: new Date().toISOString(),
      totalEvents: this.events.length,
      events: this.events.map(event => ({
        tipo: event.type,
        texto: event.text,
        remitente: event.sender,
        chat: event.chatName,
        fechaDetectada: event.detectedDate,
        horaDetectada: event.detectedTime,
        confianza: Math.round(event.confidence * 100) + '%',
        timestamp: event.timestamp,
        fechaCreacion: event.createdAt
      }))
    };

    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], {
      type: 'application/json'
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `whatsapp-events-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    // También crear versión CSV
    this.exportCSV();
  }

  exportCSV() {
    const headers = [
      'Tipo', 'Texto', 'Remitente', 'Chat', 'Fecha Detectada', 
      'Hora Detectada', 'Confianza', 'Timestamp', 'Fecha Creación'
    ];

    const csvContent = [
      headers.join(','),
      ...this.events.map(event => [
        event.type,
        `"${event.text.replace(/"/g, '""')}"`,
        event.sender,
        event.chatName,
        event.detectedDate || '',
        event.detectedTime || '',
        Math.round(event.confidence * 100) + '%',
        event.timestamp,
        event.createdAt
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `whatsapp-events-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  async clearEvents() {
    if (confirm('¿Estás seguro de que quieres eliminar todos los eventos?')) {
      await chrome.storage.local.remove(['events']);
      this.events = [];
      this.updateStats();
      this.renderEvents();
    }
  }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  new PopupManager();
});
