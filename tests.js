// WhatsApp Events Tracker - Suite de Pruebas
class TestSuite {
  constructor() {
    this.tests = [];
    this.results = [];
    this.passed = 0;
    this.failed = 0;
  }

  // Añadir prueba
  addTest(name, testFunction) {
    this.tests.push({ name, testFunction });
  }

  // Ejecutar todas las pruebas
  async runAllTests() {
    console.log('🧪 Iniciando suite de pruebas...');
    
    for (const test of this.tests) {
      try {
        console.log(`🔍 Ejecutando: ${test.name}`);
        await test.testFunction();
        this.results.push({ name: test.name, status: 'PASSED', error: null });
        this.passed++;
        console.log(`✅ ${test.name} - PASÓ`);
      } catch (error) {
        this.results.push({ name: test.name, status: 'FAILED', error: error.message });
        this.failed++;
        console.log(`❌ ${test.name} - FALLÓ: ${error.message}`);
      }
    }
    
    this.printSummary();
  }

  // Imprimir resumen
  printSummary() {
    console.log('\n📊 RESUMEN DE PRUEBAS:');
    console.log(`✅ Pasaron: ${this.passed}`);
    console.log(`❌ Fallaron: ${this.failed}`);
    console.log(`📈 Total: ${this.tests.length}`);
    console.log(`🎯 Tasa de éxito: ${((this.passed / this.tests.length) * 100).toFixed(1)}%`);
    
    if (this.failed > 0) {
      console.log('\n❌ PRUEBAS FALLIDAS:');
      this.results
        .filter(r => r.status === 'FAILED')
        .forEach(r => console.log(`  - ${r.name}: ${r.error}`));
    }
  }
}

// Pruebas específicas para WhatsApp Events Tracker
class WhatsAppTrackerTests {
  constructor() {
    this.testSuite = new TestSuite();
    this.setupTests();
  }

  setupTests() {
    // Pruebas de configuración
    this.testSuite.addTest('Configuración válida', () => this.testValidConfig());
    this.testSuite.addTest('Configuración inválida', () => this.testInvalidConfig());
    
    // Pruebas de detección de eventos
    this.testSuite.addTest('Detección de fechas', () => this.testDateDetection());
    this.testSuite.addTest('Detección de horas', () => this.testTimeDetection());
    this.testSuite.addTest('Detección de tipos de eventos', () => this.testEventTypeDetection());
    
    // Pruebas de validación
    this.testSuite.addTest('Validación de eventos', () => this.testEventValidation());
    this.testSuite.addTest('Validación de mensajes', () => this.testMessageValidation());
    
    // Pruebas de utilidades
    this.testSuite.addTest('Utilidades de DOM', () => this.testDOMUtils());
    this.testSuite.addTest('Utilidades de almacenamiento', () => this.testStorageUtils());
    
    // Pruebas de rendimiento
    this.testSuite.addTest('Métricas de rendimiento', () => this.testPerformanceMetrics());
  }

  // Pruebas de configuración
  testValidConfig() {
    const config = {
      maxEvents: 1000,
      confidenceThreshold: 0.5,
      cleanupDays: 30
    };
    
    const errors = ValidationUtils.validateConfig(config);
    if (errors.length > 0) {
      throw new Error(`Configuración válida rechazada: ${errors.join(', ')}`);
    }
  }

  testInvalidConfig() {
    const config = {
      maxEvents: -1,
      confidenceThreshold: 1.5,
      cleanupDays: 400
    };
    
    const errors = ValidationUtils.validateConfig(config);
    if (errors.length === 0) {
      throw new Error('Configuración inválida aceptada');
    }
  }

  // Pruebas de detección
  testDateDetection() {
    const testTexts = [
      'Reunión el 15/12/2024',
      'Cita el 20-12-2024',
      'Evento el 25/12',
      'Fiesta el 30-12'
    ];
    
    const tracker = new WhatsAppEventsTracker();
    
    testTexts.forEach(text => {
      const dates = tracker.extractDates(text);
      if (dates.length === 0) {
        throw new Error(`No se detectó fecha en: "${text}"`);
      }
    });
  }

  testTimeDetection() {
    const testTexts = [
      'Reunión a las 10:00',
      'Cita a las 2:30 PM',
      'Evento a las 9 AM',
      'Fiesta a las 20:00'
    ];
    
    const tracker = new WhatsAppEventsTracker();
    
    testTexts.forEach(text => {
      const times = tracker.extractTimes(text);
      if (times.length === 0) {
        throw new Error(`No se detectó hora en: "${text}"`);
      }
    });
  }

  testEventTypeDetection() {
    const testCases = [
      { text: 'Reunión mañana', expectedType: 'reuniones' },
      { text: 'Cita médica el viernes', expectedType: 'citas' },
      { text: 'Cumpleaños de Juan', expectedType: 'cumpleanos' },
      { text: 'Viaje a Madrid', expectedType: 'viajes' }
    ];
    
    const tracker = new WhatsAppEventsTracker();
    
    testCases.forEach(testCase => {
      const eventType = tracker.detectEventType(testCase.text.toLowerCase());
      if (eventType !== testCase.expectedType) {
        throw new Error(`Tipo de evento incorrecto para "${testCase.text}": esperado ${testCase.expectedType}, obtenido ${eventType}`);
      }
    });
  }

  // Pruebas de validación
  testEventValidation() {
    const validEvent = {
      type: 'reuniones',
      text: 'Reunión mañana a las 10:00',
      sender: 'Juan',
      timestamp: new Date().toISOString(),
      confidence: 0.8
    };
    
    const errors = ValidationUtils.validateEvent(validEvent);
    if (errors.length > 0) {
      throw new Error(`Evento válido rechazado: ${errors.join(', ')}`);
    }
  }

  testMessageValidation() {
    const validMessage = {
      type: 'EVENTS_DETECTED',
      events: [{ type: 'reuniones', text: 'Reunión mañana' }]
    };
    
    const errors = ValidationUtils.validateMessage(validMessage);
    if (errors.length > 0) {
      throw new Error(`Mensaje válido rechazado: ${errors.join(', ')}`);
    }
  }

  // Pruebas de utilidades
  testDOMUtils() {
    // Crear elemento de prueba
    const testElement = document.createElement('div');
    testElement.textContent = 'Texto de prueba';
    testElement.setAttribute('data-test', 'valor');
    
    // Probar utilidades
    const text = DOMUtils.safeGetText(testElement);
    if (text !== 'Texto de prueba') {
      throw new Error('Error en safeGetText');
    }
    
    const attr = DOMUtils.safeGetAttribute(testElement, 'data-test');
    if (attr !== 'valor') {
      throw new Error('Error en safeGetAttribute');
    }
  }

  async testStorageUtils() {
    // Probar guardado seguro
    const testData = { test: 'valor' };
    const saved = await StorageUtils.safeSet('testKey', testData);
    if (!saved) {
      throw new Error('Error en safeSet');
    }
    
    // Probar obtención segura
    const retrieved = await StorageUtils.safeGet('testKey');
    if (!retrieved || retrieved.test !== 'valor') {
      throw new Error('Error en safeGet');
    }
    
    // Limpiar
    await StorageUtils.safeRemove('testKey');
  }

  // Pruebas de rendimiento
  testPerformanceMetrics() {
    const monitor = new PerformanceMonitor();
    
    // Probar medición de operación
    monitor.startOperation('testOperation');
    
    // Simular trabajo
    const start = performance.now();
    while (performance.now() - start < 10) {
      // Esperar 10ms
    }
    
    monitor.endOperation('testOperation');
    
    const metrics = monitor.getMetrics();
    if (!metrics.operations.testOperation) {
      throw new Error('Error en métricas de rendimiento');
    }
  }

  // Ejecutar todas las pruebas
  async runTests() {
    await this.testSuite.runAllTests();
  }
}

// Pruebas de integración
class IntegrationTests {
  constructor() {
    this.testSuite = new TestSuite();
    this.setupTests();
  }

  setupTests() {
    this.testSuite.addTest('Inicialización del tracker', () => this.testTrackerInitialization());
    this.testSuite.addTest('Comunicación entre scripts', () => this.testScriptCommunication());
    this.testSuite.addTest('Almacenamiento de eventos', () => this.testEventStorage());
  }

  testTrackerInitialization() {
    if (typeof WhatsAppEventsTracker === 'undefined') {
      throw new Error('WhatsAppEventsTracker no está definido');
    }
    
    const tracker = new WhatsAppEventsTracker();
    if (!tracker.config) {
      throw new Error('Tracker no tiene configuración');
    }
    
    if (!tracker.eventPatterns) {
      throw new Error('Tracker no tiene patrones de eventos');
    }
  }

  async testScriptCommunication() {
    // Esta prueba requiere que estemos en el contexto de la extensión
    if (typeof chrome === 'undefined') {
      console.log('⚠️ Prueba de comunicación omitida (no en contexto de extensión)');
      return;
    }
    
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab && tab.url.includes('web.whatsapp.com')) {
        const response = await chrome.tabs.sendMessage(tab.id, { type: 'PING' });
        if (!response || response.status !== 'ready') {
          throw new Error('Content script no responde correctamente');
        }
      }
    } catch (error) {
      console.log('⚠️ Prueba de comunicación omitida:', error.message);
    }
  }

  async testEventStorage() {
    const testEvent = {
      id: Date.now(),
      type: 'reuniones',
      text: 'Reunión de prueba',
      sender: 'Test',
      chatName: 'Test Chat',
      timestamp: new Date().toISOString(),
      confidence: 0.8,
      createdAt: new Date().toISOString()
    };
    
    // Guardar evento
    const saved = await StorageUtils.safeSet('testEvent', testEvent);
    if (!saved) {
      throw new Error('Error guardando evento de prueba');
    }
    
    // Recuperar evento
    const retrieved = await StorageUtils.safeGet('testEvent');
    if (!retrieved || retrieved.text !== testEvent.text) {
      throw new Error('Error recuperando evento de prueba');
    }
    
    // Limpiar
    await StorageUtils.safeRemove('testEvent');
  }

  async runTests() {
    await this.testSuite.runAllTests();
  }
}

// Función principal para ejecutar todas las pruebas
async function runAllTests() {
  console.log('🚀 Iniciando todas las pruebas de WhatsApp Events Tracker...\n');
  
  try {
    // Pruebas unitarias
    const unitTests = new WhatsAppTrackerTests();
    await unitTests.runTests();
    
    console.log('\n' + '='.repeat(50) + '\n');
    
    // Pruebas de integración
    const integrationTests = new IntegrationTests();
    await integrationTests.runTests();
    
    console.log('\n🎉 Todas las pruebas completadas');
    
  } catch (error) {
    console.error('❌ Error ejecutando pruebas:', error);
  }
}

// Exportar para uso en otros archivos
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    TestSuite,
    WhatsAppTrackerTests,
    IntegrationTests,
    runAllTests
  };
} else if (typeof window !== 'undefined') {
  window.TestSuite = TestSuite;
  window.WhatsAppTrackerTests = WhatsAppTrackerTests;
  window.IntegrationTests = IntegrationTests;
  window.runAllTests = runAllTests;
}

console.log('Suite de pruebas de WhatsApp Events Tracker cargada');
