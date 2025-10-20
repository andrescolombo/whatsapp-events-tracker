// WhatsApp Events Tracker - Content Script Mejorado
class WhatsAppEventsTracker {
  constructor() {
    this.processedMessages = new Set();
    this.eventPatterns = this.initializeEventPatterns();
    this.config = this.loadConfiguration();
    this.performanceMetrics = {
      messagesProcessed: 0,
      eventsDetected: 0,
      lastProcessTime: 0
    };
    this.init();
  }

  loadConfiguration() {
    // Configuración por defecto que se puede personalizar
    return {
      enableNotifications: true,
      maxEvents: 1000,
      confidenceThreshold: 0.1, // Reducido para ser más flexible
      enableAutoCleanup: true,
      cleanupDays: 30,
      enablePerformanceMode: false,
      debugMode: true // Habilitado para debugging
    };
  }

  initializeEventPatterns() {
    return {
      // Patrones de fechas mejorados
      datePatterns: [
        /(\d{1,2})\/(\d{1,2})\/(\d{4})/g, // DD/MM/YYYY
        /(\d{1,2})-(\d{1,2})-(\d{4})/g, // DD-MM-YYYY
        /(\d{1,2})\/(\d{1,2})/g, // DD/MM
        /(\d{1,2})-(\d{1,2})/g, // DD-MM
        /(\d{1,2})\s+de\s+(\w+)\s+de\s+(\d{4})/g, // "15 de diciembre de 2024"
        /(\w+)\s+(\d{1,2})/g, // "diciembre 15"
        /(\d{1,2})\s+(\w+)/g, // "15 diciembre"
        /(\d{1,2})\s+de\s+(\w+)/g, // "15 de diciembre"
        /(\w+)\s+(\d{1,2})\s+de\s+(\d{4})/g, // "diciembre 15 de 2024"
      ],
      
      // Patrones de tiempo mejorados
      timePatterns: [
        /(\d{1,2}):(\d{2})\s*(am|pm)?/gi, // HH:MM AM/PM
        /(\d{1,2})\s*(am|pm)/gi, // H AM/PM
        /a\s+las\s+(\d{1,2}):(\d{2})/gi, // "a las 10:00"
        /a\s+las\s+(\d{1,2})/gi, // "a las 10"
        /(\d{1,2}):(\d{2})/gi, // HH:MM simple
        /(\d{1,2})\s+horas?/gi, // "10 horas"
        /(\d{1,2})\s+hs/gi, // "10 hs"
        /(\d{1,2})\s+pm/gi, // "10 pm"
        /(\d{1,2})\s+am/gi, // "10 am"
        /(\d{1,2})\s+de\s+la\s+(mañana|tarde|noche)/gi, // "10 de la mañana"
        /(\d{1,2})\s+(mañana|tarde|noche)/gi, // "10 mañana"
        /(\d{1,2})\s+en\s+la\s+(mañana|tarde|noche)/gi, // "10 en la mañana"
      ],

      // Palabras clave de eventos expandidas
      eventKeywords: {
        reuniones: ['reunión', 'reunion', 'meeting', 'junta', 'conferencia', 'llamada', 'videollamada', 'call', 'videocall', 'zoom', 'teams', 'skype', 'hangout', 'webinar', 'presentación', 'presentacion', 'exposición', 'exposicion'],
        cumpleanos: ['cumpleaños', 'cumple', 'birthday', 'fiesta', 'celebración', 'party', 'celebrar', 'aniversario', 'boda', 'casamiento', 'graduación', 'graduacion', 'despedida', 'bienvenida', 'tkm', 'tkm fiesta'],
        citas: ['cita', 'appointment', 'consulta', 'médico', 'doctor', 'dentista', 'hospital', 'clínica', 'clinica', 'terapia', 'psicólogo', 'psicologo', 'fisioterapia', 'masaje', 'peluquería', 'peluqueria', 'barbería', 'barberia'],
        eventos: ['evento', 'event', 'fiesta', 'party', 'celebración', 'ceremonia', 'show', 'concierto', 'festival', 'exposición', 'exposicion', 'feria', 'mercado', 'torneo', 'competencia', 'concurso', 'gala', 'banquete'],
        viajes: ['viaje', 'trip', 'vacaciones', 'vacation', 'vuelo', 'hotel', 'avión', 'aeropuerto', 'aeropuerto', 'reserva', 'booking', 'alojamiento', 'destino', 'turismo', 'excursión', 'excursion', 'paseo', 'salida', 'viajar', 'turismo', 'destino', 'ciudad', 'país', 'pais'],
        trabajo: ['trabajo', 'work', 'oficina', 'proyecto', 'deadline', 'entrega', 'jefe', 'cliente', 'reunión', 'meeting', 'presentación', 'presentacion', 'entrevista', 'capacitación', 'capacitacion', 'curso', 'taller', 'seminario'],
        personal: ['cita', 'date', 'romántico', 'romantico', 'aniversario', 'graduación', 'graduacion', 'boda', 'casamiento', 'compromiso', 'noviazgo', 'relación', 'relacion', 'amor', 'pareja'],
        deportes: ['deporte', 'sport', 'fútbol', 'futbol', 'futbol', 'tenis', 'natación', 'natacion', 'ciclismo', 'running', 'correr', 'gimnasio', 'gym', 'entrenamiento', 'partido', 'competencia', 'torneo', 'maratón', 'maraton', 'copada', 'gente', 'voley', 'volley', 'voleibol', 'básquet', 'basquet', 'basketball', 'basket', 'handball', 'rugby', 'hockey', 'paddle', 'pádel', 'padel', 'golf', 'boxeo', 'karate', 'taekwondo', 'yoga', 'pilates', 'crossfit', 'spinning', 'zumba', 'danza', 'baile'],
        educacion: ['clase', 'curso', 'taller', 'seminario', 'conferencia', 'charla', 'presentación', 'presentacion', 'examen', 'prueba', 'evaluación', 'evaluacion', 'tarea', 'proyecto', 'trabajo', 'estudio', 'biblioteca', 'universidad', 'colegio', 'escuela'],
        social: ['quedar', 'encontrar', 'ver', 'salir', 'tomar', 'café', 'cafe', 'comer', 'cenar', 'almorzar', 'desayunar', 'beber', 'copas', 'bar', 'restaurante', 'cine', 'teatro', 'museo', 'parque', 'plaza', 'centro', 'shopping', 'compras'],
        comida: ['comer', 'cenar', 'almorzar', 'desayunar', 'restaurante', 'café', 'cafe', 'bar', 'comida', 'cena', 'almuerzo', 'desayuno', 'pastisseria', 'pastelería', 'pasteleria', 'asado', 'asados', 'parrilla', 'barbacoa', 'bbq', 'pizza', 'hamburguesa', 'sushi', 'pasta', 'empanadas', 'choripán', 'choripan', 'milanesa', 'pollo', 'carne', 'pescado', 'mariscos', 'ensalada', 'postre', 'torta', 'tarta', 'helado', 'dulce', 'salado'],
        seguros: ['seguros', 'hogar', 'vida', 'ahorro', 'seguro', 'póliza', 'poliza', 'cobertura', 'aseguradora'],
        grupos: ['grupo', 'grupos', 'invitación', 'invitacion', 'invitar', 'unirse', 'agregar', 'añadir', 'añadir'],
        juntadas: ['juntada', 'juntadas', 'reunión', 'reunion', 'encuentro', 'encuentros', 'quedada', 'quedadas', 'salida', 'salidas', 'paseo', 'paseos', 'excursión', 'excursion', 'excursiones', 'actividad', 'actividades', 'plan', 'planes', 'programa', 'programas'],
        bares: ['bar', 'bars', 'pub', 'pubs', 'discoteca', 'discotecas', 'bailar', 'bailando', 'música', 'musica', 'banda', 'bandas', 'concierto', 'conciertos', 'show', 'shows', 'karaoke', 'pool', 'billar', 'mesa', 'mesas', 'copa', 'copas', 'trago', 'tragos', 'cerveza', 'cervezas', 'vino', 'vinos', 'whisky', 'vodka', 'ron', 'gin', 'tequila', 'mojito', 'caipirinha', 'margarita', 'martini', 'cóctel', 'coctel', 'cocteles'],
        
        // NUEVAS CATEGORÍAS EXPANDIDAS
        celebraciones: ['cumple', 'cumpleaños', 'birthday', 'fiesta', 'party', 'celebración', 'celebrar', 'aniversario', 'boda', 'casamiento', 'graduación', 'graduacion', 'despedida', 'bienvenida', 'tkm', 'tkm fiesta', 'festejo', 'festejar', 'brindis', 'brindar', 'champagne', 'champán', 'champan', 'torta', 'tarta', 'regalo', 'regalar', 'sorpresa', 'sorprender'],
        actividades: ['actividad', 'actividades', 'plan', 'planes', 'programa', 'programas', 'evento', 'event', 'actividad', 'actividades', 'plan', 'planes', 'programa', 'programas', 'actividad', 'actividades', 'plan', 'planes', 'programa', 'programas'],
        deportes_especificos: ['voley', 'volley', 'voleibol', 'fútbol', 'futbol', 'futbol', 'tenis', 'natación', 'natacion', 'ciclismo', 'running', 'correr', 'gimnasio', 'gym', 'entrenamiento', 'partido', 'competencia', 'torneo', 'maratón', 'maraton', 'copada', 'gente', 'básquet', 'basquet', 'basketball', 'basket', 'handball', 'rugby', 'hockey', 'paddle', 'pádel', 'padel', 'golf', 'boxeo', 'karate', 'taekwondo', 'yoga', 'pilates', 'crossfit', 'spinning', 'zumba', 'danza', 'baile'],
        comida_especifica: ['asado', 'asados', 'parrilla', 'barbacoa', 'bbq', 'pizza', 'hamburguesa', 'sushi', 'pasta', 'empanadas', 'choripán', 'choripan', 'milanesa', 'pollo', 'carne', 'pescado', 'mariscos', 'ensalada', 'postre', 'torta', 'tarta', 'helado', 'dulce', 'salado', 'pastisseria', 'pastelería', 'pasteleria', 'restaurante', 'café', 'cafe', 'bar', 'comida', 'cena', 'almuerzo', 'desayuno'],
               lugares: ['casa', 'oficina', 'trabajo', 'universidad', 'colegio', 'escuela', 'hospital', 'clínica', 'clinica', 'restaurante', 'bar', 'café', 'cafe', 'cine', 'teatro', 'museo', 'parque', 'plaza', 'centro', 'mall', 'aeropuerto', 'estación', 'estacion', 'terminal', 'hotel', 'hostal', 'playa', 'montaña', 'montana', 'ciudad', 'pueblo', 'barrio', 'zona', 'calle', 'avenida', 'plaza', 'esquina', 'cerca', 'lejos', 'aquí', 'aqui', 'allí', 'alli', 'donde', 'dónde', 'ubicación', 'ubicacion', 'dirección', 'direccion', 'club', 'discoteca', 'pub', 'bailar', 'pacha', 'sweet', 'exchange', 'mazzoni', 'conde', 'nici'],
        acciones: ['quedar', 'encontrar', 'ver', 'salir', 'tomar', 'comer', 'cenar', 'almorzar', 'desayunar', 'beber', 'ir', 'venir', 'llegar', 'salir', 'entrar', 'visitar', 'conocer', 'reunir', 'juntar', 'organizar', 'planificar', 'coordinar', 'reservar', 'comprar', 'vender', 'regalar', 'celebrar', 'festejar', 'invitar', 'llamar', 'escribir', 'enviar', 'recibir', 'confirmar', 'cancelar', 'posponer', 'cambiar', 'modificar', 'actualizar', 'jugar', 'practicar', 'entrenar', 'competir', 'participar', 'asistir', 'acudir', 'presentarse', 'llegar', 'salir', 'volver', 'regresar']
      },

      // Palabras de contexto temporal expandidas
      temporalWords: [
        'mañana', 'hoy', 'ayer', 'pasado mañana', 'esta semana', 'próxima semana', 'proxima semana',
        'el lunes', 'el martes', 'el miércoles', 'el jueves', 'el viernes', 
        'el sábado', 'el domingo', 'lunes', 'martes', 'miércoles', 'jueves', 
        'viernes', 'sábado', 'domingo', 'tomorrow', 'today', 'yesterday',
        'next week', 'this week', 'monday', 'tuesday', 'wednesday', 'thursday',
        'friday', 'saturday', 'sunday', 'por la mañana', 'por la tarde', 'por la noche',
        'en la mañana', 'en la tarde', 'en la noche', 'al mediodía', 'al mediodia',
        'esta tarde', 'esta noche', 'esta mañana', 'próxima semana', 'proxima semana',
        'la próxima semana', 'la proxima semana', 'el próximo', 'el proximo',
        'el próximo lunes', 'el proximo lunes', 'el próximo martes', 'el proximo martes',
        'el próximo miércoles', 'el proximo miercoles', 'el próximo jueves', 'el proximo jueves',
        'el próximo viernes', 'el proximo viernes', 'el próximo sábado', 'el proximo sabado',
        'el próximo domingo', 'el proximo domingo', 'el fin de semana', 'fin de semana',
        'este fin de semana', 'próximo fin de semana', 'proximo fin de semana',
        
        // NUEVAS PALABRAS TEMPORALES EXPANDIDAS
        'próximo', 'proximo', 'próxima', 'proxima', 'próximos', 'proximos', 'próximas', 'proximas',
        'siguiente', 'siguientes', 'que viene', 'que vienen', 'el que viene', 'la que viene',
        'este', 'esta', 'estos', 'estas', 'actual', 'actuales', 'corriente', 'corrientes',
        'pasado', 'pasada', 'pasados', 'pasadas', 'anterior', 'anteriores', 'último', 'ultimo',
        'última', 'ultima', 'últimos', 'ultimos', 'últimas', 'ultimas', 'reciente', 'recientes',
        'temprano', 'tarde', 'noche', 'madrugada', 'amanecer', 'atardecer', 'anochecer',
        'mediodía', 'mediodia', 'medianoche', 'alba', 'crepúsculo', 'crepusculo',
        'inmediatamente', 'ahora', 'ya', 'pronto', 'después', 'despues', 'luego', 'más tarde', 'mas tarde',
        'antes', 'previamente', 'anteriormente', 'desde', 'hasta', 'durante', 'mientras',
        'cuando', 'cuándo', 'siempre', 'nunca', 'jamás', 'jamas', 'a veces', 'ocasionalmente',
        'frecuentemente', 'regularmente', 'diariamente', 'semanalmente', 'mensualmente',
        'anualmente', 'cada día', 'cada semana', 'cada mes', 'cada año', 'cada año',
        'todos los días', 'todas las semanas', 'todos los meses', 'todos los años',
        'cada lunes', 'cada martes', 'cada miércoles', 'cada jueves', 'cada viernes',
        'cada sábado', 'cada domingo', 'los lunes', 'los martes', 'los miércoles',
        'los jueves', 'los viernes', 'los sábados', 'los domingos'
      ]
    };
  }

  init() {
    console.log('🚀 WhatsApp Events Tracker iniciado');
    
    // Debugging inicial de la página
    this.debugPageStructure();
    
    // Observar cambios en el DOM para detectar nuevos mensajes
    this.observeMessages();
    
    // Procesar mensajes históricos cuando se cargan
    this.processHistoricalMessages();
  }

  debugPageStructure() {
    console.log('🔍 Analizando estructura de WhatsApp Web...');
    console.log('URL actual:', window.location.href);
    console.log('Título de la página:', document.title);
    
    // Verificar si estamos en WhatsApp Web
    if (!window.location.href.includes('web.whatsapp.com')) {
      console.log('⚠️ No estamos en WhatsApp Web');
      return;
    }
    
    console.log('✅ Estamos en WhatsApp Web');
    
    // Análisis exhaustivo de la estructura
    console.log('🔍 ANÁLISIS EXHAUSTIVO DE LA PÁGINA:');
    
    // 1. Todos los elementos con data-testid
    const allTestIds = document.querySelectorAll('[data-testid]');
    const testIdValues = [...allTestIds].map(el => el.getAttribute('data-testid')).filter((value, index, self) => self.indexOf(value) === index);
    console.log('📋 Todos los data-testid disponibles:', testIdValues);
    
    // 2. Estructura del body
    console.log('🏗️ Estructura del body:');
    this.analyzeElementStructure(document.body, 0, 3);
    
    // 3. Buscar elementos que contengan "message" o "msg"
    const messageElements = document.querySelectorAll('*[class*="message"], *[id*="message"], *[class*="msg"], *[id*="msg"]');
    console.log('💬 Elementos relacionados con mensajes:', messageElements.length);
    messageElements.forEach((el, i) => {
      if (i < 5) { // Solo mostrar los primeros 5
        console.log(`  - ${el.tagName}.${el.className}`, el.textContent?.substring(0, 50));
      }
    });
    
    // 4. Buscar divs con clases específicas
    const divsWithClasses = document.querySelectorAll('div[class]');
    const classNames = [...divsWithClasses].map(el => el.className).filter((value, index, self) => self.indexOf(value) === index);
    console.log('📦 Clases de divs encontradas:', classNames.slice(0, 20)); // Solo primeras 20
    
    // 5. Buscar elementos que puedan ser mensajes por contenido
    const allDivs = document.querySelectorAll('div');
    const potentialMessages = [...allDivs].filter(div => {
      const text = div.textContent?.trim();
      return text && text.length > 10 && text.length < 500 && 
             (text.includes(' ') || text.includes('\n')) &&
             !div.querySelector('div'); // No debe tener divs hijos (para evitar contenedores)
    });
    
    console.log('🎯 Posibles mensajes encontrados:', potentialMessages.length);
    potentialMessages.slice(0, 3).forEach((msg, i) => {
      console.log(`  Mensaje ${i+1}:`, msg.textContent?.substring(0, 100));
      console.log(`  Elemento:`, msg);
    });
    
    // 6. Buscar por atributos específicos
    const roleElements = document.querySelectorAll('[role]');
    console.log('🎭 Elementos con role:', [...roleElements].map(el => `${el.tagName}[role="${el.getAttribute('role')}"]`));
    
    // 7. Buscar elementos con aria-label
    const ariaElements = document.querySelectorAll('[aria-label]');
    console.log('🏷️ Elementos con aria-label:', [...ariaElements].map(el => el.getAttribute('aria-label')).slice(0, 10));
  }

  analyzeElementStructure(element, depth, maxDepth) {
    if (depth > maxDepth) return;
    
    const indent = '  '.repeat(depth);
    const children = Array.from(element.children);
    
    if (children.length > 0) {
      console.log(`${indent}${element.tagName}${element.className ? '.' + element.className.split(' ').join('.') : ''}${element.id ? '#' + element.id : ''}`);
      
      children.slice(0, 5).forEach(child => { // Solo primeros 5 hijos
        this.analyzeElementStructure(child, depth + 1, maxDepth);
      });
      
      if (children.length > 5) {
        console.log(`${indent}  ... y ${children.length - 5} elementos más`);
      }
    }
  }

  observeMessages() {
    // Intentar múltiples selectores para encontrar el contenedor de mensajes
    const chatContainer = this.findChatContainer();
    
    if (chatContainer) {
      console.log('✅ Contenedor de mensajes encontrado:', chatContainer);
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.type === 'childList') {
            mutation.addedNodes.forEach((node) => {
              if (node.nodeType === Node.ELEMENT_NODE) {
                this.processNewMessages(node);
              }
            });
          }
        });
      });

      observer.observe(chatContainer, {
        childList: true,
        subtree: true
      });
      
      // Procesar mensajes existentes una vez que encontramos el contenedor
      this.processExistingMessages();
    } else {
      console.log('⚠️ No se encontró contenedor de mensajes, reintentando en 5 segundos...');
      // Aumentar el intervalo para reducir spam en consola
      setTimeout(() => this.observeMessages(), 5000);
    }
  }

  findChatContainer() {
    // Selectores mejorados y más robustos para WhatsApp Web
    const selectors = [
      // Selectores principales - Más específicos y estables
      '[data-testid="conversation-panel-messages"]',
      'div[data-testid="conversation-panel-messages"]',
      
      // Selectores por estructura DOM más estable
      '#main div[role="application"]',
      '#main > div > div[data-testid="conversation-panel-messages"]',
      'div[data-testid="conversation-panel-messages"] div[role="application"]',
      
      // Selectores por atributos ARIA más estables
      'div[role="application"]',
      'div[aria-label*="mensaje"]',
      'div[aria-label*="message"]',
      
      // Selectores por contenido y estructura - MEJORADOS
      '#main > div > div:last-child', // Último div hijo de main
      '#main div[style*="flex"]', // Divs con flexbox
      '#main > div:last-child', // Último div hijo directo de main
      '#main > div > div', // Divs anidados en main
      '#main div[class*="flex"]', // Divs con clases flex
      
      // Selectores de respaldo más amplios
      '.message-list',
      '#main .message-list',
      '#main > div > div',
      
      // Selectores genéricos como último recurso
      '#main',
      'div[data-testid*="conversation"]',
      
      // NUEVOS: Selectores más agresivos para cuando data-testid falla
      '#main div', // Cualquier div dentro de main
      'div[class*="message"]', // Divs con clases que contengan "message"
      'div[class*="chat"]', // Divs con clases que contengan "chat"
      'div[class*="conversation"]', // Divs con clases que contengan "conversation"
      'div[style*="overflow"]', // Divs con overflow (típico de contenedores de mensajes)
      'div[style*="scroll"]' // Divs con scroll (típico de contenedores de mensajes)
    ];

    console.log('Buscando contenedor de mensajes...');

    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element) {
        console.log(`✅ Contenedor encontrado con selector: ${selector}`);
        console.log('Elemento encontrado:', element);
        return element;
      } else {
        console.log(`❌ No encontrado: ${selector}`);
      }
    }

    // Debugging adicional - análisis más detallado
    console.log('🔍 Debugging: Elementos disponibles en la página:');
    console.log('Elementos con data-testid:', document.querySelectorAll('[data-testid]'));
    console.log('Elementos en #main:', document.querySelectorAll('#main *'));
    
    // Buscar contenedores que podrían ser de mensajes por contenido
    const allDivs = document.querySelectorAll('div');
    const potentialContainers = [];
    
    for (const div of allDivs) {
      const text = div.textContent || '';
      const hasMessageContent = text.length > 100 && 
                                (text.includes(' ') || text.includes('\n')) &&
                                div.children.length > 2;
      
      if (hasMessageContent) {
        potentialContainers.push(div);
      }
    }
    
    console.log(`🔍 Contenedores potenciales encontrados: ${potentialContainers.length}`);
    if (potentialContainers.length > 0) {
      console.log('Primer contenedor potencial:', potentialContainers[0]);
      return potentialContainers[0]; // Usar el primer contenedor potencial
    }

    return null;
  }

  processExistingMessages() {
    const messages = this.findAllMessages();
    console.log(`Procesando ${messages.length} mensajes existentes`);
    messages.forEach(message => this.processMessage(message));
  }

  findAllMessages() {
    console.log('🔍 Buscando mensajes con análisis inteligente...');
    
    // Estrategia 1: Buscar por selectores específicos de WhatsApp Web actual
    const specificMessages = this.findMessagesBySpecificSelectors();
    console.log(`🎯 Mensajes encontrados por selectores específicos: ${specificMessages.length}`);
    
    // Estrategia 2: Buscar por patrones de texto que parecen mensajes
    const textBasedMessages = this.findMessagesByTextPattern();
    console.log(`📝 Mensajes encontrados por patrón de texto: ${textBasedMessages.length}`);
    
    // Estrategia 3: Buscar por estructura DOM
    const domBasedMessages = this.findMessagesByDOMStructure();
    console.log(`🏗️ Mensajes encontrados por estructura DOM: ${domBasedMessages.length}`);
    
    // Estrategia 4: Buscar por atributos específicos
    const attributeBasedMessages = this.findMessagesByAttributes();
    console.log(`🏷️ Mensajes encontrados por atributos: ${attributeBasedMessages.length}`);
    
    // Combinar todos los resultados y eliminar duplicados
    const allMessages = [...specificMessages, ...textBasedMessages, ...domBasedMessages, ...attributeBasedMessages];
    const uniqueMessages = [...new Set(allMessages)];
    
    console.log(`📊 Total de mensajes únicos encontrados: ${uniqueMessages.length}`);
    
    // Mostrar algunos ejemplos
    if (uniqueMessages.length > 0) {
      console.log('📱 Ejemplos de mensajes encontrados:');
      uniqueMessages.slice(0, 3).forEach((msg, i) => {
        console.log(`  Mensaje ${i+1}:`, msg.textContent?.substring(0, 100));
        console.log(`  Elemento:`, msg);
      });
    }
    
    return uniqueMessages;
  }

  findMessagesBySpecificSelectors() {
    const messages = [];
    
    // Selectores mejorados y más robustos para mensajes
    const selectors = [
      // Selectores principales - Más estables
      '[data-testid="msg-container"]',
      'div[data-testid="msg-container"]',
      
      // Selectores por atributos ARIA más estables
      'div[role="listitem"]',
      'div[aria-label*="mensaje"]',
      'div[aria-label*="message"]',
      
      // Selectores por estructura DOM
      '.copyable-text',
      'div.copyable-text',
      'div[data-testid*="msg"]',
      
      // Selectores por atributos específicos
      'div[data-id]', // Elementos con IDs de datos
      'div[tabindex]', // Elementos que pueden recibir foco
      'div[data-testid*="message"]',
      
      // Selectores por contenido y estructura
      'div[style*="flex"] div[style*="flex"]', // Divs anidados con flexbox
      '#main div[role="application"] > div',
      
      // Selectores de respaldo más amplios
      '.message-in',
      '.message-out',
      'div[class*="message"]',
      'div[class*="msg"]',
      
      // NUEVOS: Selectores más agresivos para cuando data-testid falla
      '#main div div', // Divs anidados dentro de main
      'div[class*="copyable"]', // Divs con clases que contengan "copyable"
      'div[class*="text"]', // Divs con clases que contengan "text"
      'div[class*="content"]', // Divs con clases que contengan "content"
      'div[class*="bubble"]', // Divs con clases que contengan "bubble"
      'div[class*="chat"]', // Divs con clases que contengan "chat"
      'div[class*="conversation"]', // Divs con clases que contengan "conversation"
      'div[style*="margin"]', // Divs con margin (típico de mensajes)
      'div[style*="padding"]', // Divs con padding (típico de mensajes)
      'div[style*="border"]', // Divs con border (típico de mensajes)
      'div[style*="background"]', // Divs con background (típico de mensajes)
      'div[style*="color"]', // Divs con color (típico de mensajes)
      'div[style*="font"]', // Divs con font (típico de mensajes)
      'div[style*="text"]', // Divs con text (típico de mensajes)
      'div[style*="line"]', // Divs con line (típico de mensajes)
      'div[style*="word"]', // Divs con word (típico de mensajes)
      'div[style*="letter"]', // Divs con letter (típico de mensajes)
      'div[style*="spacing"]', // Divs con spacing (típico de mensajes)
      'div[style*="height"]', // Divs con height (típico de mensajes)
      'div[style*="width"]', // Divs con width (típico de mensajes)
      'div[style*="overflow"]', // Divs con overflow (típico de mensajes)
      'div[style*="scroll"]', // Divs con scroll (típico de mensajes)
      'div[style*="position"]', // Divs con position (típico de mensajes)
      'div[style*="z-index"]', // Divs con z-index (típico de mensajes)
      'div[style*="opacity"]', // Divs con opacity (típico de mensajes)
      'div[style*="transform"]', // Divs con transform (típico de mensajes)
      'div[style*="transition"]', // Divs con transition (típico de mensajes)
      'div[style*="animation"]', // Divs con animation (típico de mensajes)
      'div[style*="cursor"]', // Divs con cursor (típico de mensajes)
      'div[style*="user"]', // Divs con user (típico de mensajes)
      'div[style*="select"]', // Divs con select (típico de mensajes)
      'div[style*="outline"]', // Divs con outline (típico de mensajes)
      'div[style*="box-shadow"]', // Divs con box-shadow (típico de mensajes)
      'div[style*="text-shadow"]', // Divs con text-shadow (típico de mensajes)
      'div[style*="filter"]', // Divs con filter (típico de mensajes)
      'div[style*="backdrop"]', // Divs con backdrop (típico de mensajes)
      'div[style*="mask"]', // Divs con mask (típico de mensajes)
      'div[style*="clip"]', // Divs con clip (típico de mensajes)
      'div[style*="shape"]', // Divs con shape (típico de mensajes)
      'div[style*="object"]', // Divs con object (típico de mensajes)
      'div[style*="mix"]', // Divs con mix (típico de mensajes)
      'div[style*="blend"]', // Divs con blend (típico de mensajes)
      'div[style*="isolation"]', // Divs con isolation (típico de mensajes)
      'div[style*="contain"]', // Divs con contain (típico de mensajes)
      'div[style*="will-change"]', // Divs con will-change (típico de mensajes)
      'div[style*="touch-action"]', // Divs con touch-action (típico de mensajes)
      'div[style*="scroll-behavior"]', // Divs con scroll-behavior (típico de mensajes)
      'div[style*="scroll-snap"]', // Divs con scroll-snap (típico de mensajes)
      'div[style*="overscroll"]', // Divs con overscroll (típico de mensajes)
      'div[style*="scrollbar"]', // Divs con scrollbar (típico de mensajes)
      'div[style*="caret"]', // Divs con caret (típico de mensajes)
      'div[style*="appearance"]', // Divs con appearance (típico de mensajes)
      'div[style*="accent"]', // Divs con accent (típico de mensajes)
      'div[style*="color-scheme"]', // Divs con color-scheme (típico de mensajes)
      'div[style*="forced-color"]', // Divs con forced-color (típico de mensajes)
      'div[style*="print-color"]', // Divs con print-color (típico de mensajes)
      'div[style*="page-break"]', // Divs con page-break (típico de mensajes)
      'div[style*="break"]', // Divs con break (típico de mensajes)
      'div[style*="orphans"]', // Divs con orphans (típico de mensajes)
      'div[style*="widows"]', // Divs con widows (típico de mensajes)
      'div[style*="quotes"]', // Divs con quotes (típico de mensajes)
      'div[style*="content"]', // Divs con content (típico de mensajes)
      'div[style*="counter"]', // Divs con counter (típico de mensajes)
      'div[style*="list"]', // Divs con list (típico de mensajes)
      'div[style*="table"]', // Divs con table (típico de mensajes)
      'div[style*="border-collapse"]', // Divs con border-collapse (típico de mensajes)
      'div[style*="border-spacing"]', // Divs con border-spacing (típico de mensajes)
      'div[style*="caption-side"]', // Divs con caption-side (típico de mensajes)
      'div[style*="empty-cells"]', // Divs con empty-cells (típico de mensajes)
      'div[style*="table-layout"]', // Divs con table-layout (típico de mensajes)
      'div[style*="vertical-align"]', // Divs con vertical-align (típico de mensajes)
      'div[style*="text-align"]', // Divs con text-align (típico de mensajes)
      'div[style*="text-indent"]', // Divs con text-indent (típico de mensajes)
      'div[style*="text-decoration"]', // Divs con text-decoration (típico de mensajes)
      'div[style*="text-decoration-line"]', // Divs con text-decoration-line (típico de mensajes)
      'div[style*="text-decoration-style"]', // Divs con text-decoration-style (típico de mensajes)
      'div[style*="text-decoration-color"]', // Divs con text-decoration-color (típico de mensajes)
      'div[style*="text-decoration-thickness"]', // Divs con text-decoration-thickness (típico de mensajes)
      'div[style*="text-underline-offset"]', // Divs con text-underline-offset (típico de mensajes)
      'div[style*="text-underline-position"]', // Divs con text-underline-position (típico de mensajes)
      'div[style*="text-emphasis"]', // Divs con text-emphasis (típico de mensajes)
      'div[style*="text-emphasis-style"]', // Divs con text-emphasis-style (típico de mensajes)
      'div[style*="text-emphasis-color"]', // Divs con text-emphasis-color (típico de mensajes)
      'div[style*="text-emphasis-position"]', // Divs con text-emphasis-position (típico de mensajes)
      'div[style*="text-shadow"]', // Divs con text-shadow (típico de mensajes)
      'div[style*="text-transform"]', // Divs con text-transform (típico de mensajes)
      'div[style*="text-overflow"]', // Divs con text-overflow (típico de mensajes)
      'div[style*="white-space"]', // Divs con white-space (típico de mensajes)
      'div[style*="word-spacing"]', // Divs con word-spacing (típico de mensajes)
      'div[style*="letter-spacing"]', // Divs con letter-spacing (típico de mensajes)
      'div[style*="line-height"]', // Divs con line-height (típico de mensajes)
      'div[style*="font"]', // Divs con font (típico de mensajes)
      'div[style*="font-family"]', // Divs con font-family (típico de mensajes)
      'div[style*="font-size"]', // Divs con font-size (típico de mensajes)
      'div[style*="font-weight"]', // Divs con font-weight (típico de mensajes)
      'div[style*="font-style"]', // Divs con font-style (típico de mensajes)
      'div[style*="font-variant"]', // Divs con font-variant (típico de mensajes)
      'div[style*="font-stretch"]', // Divs con font-stretch (típico de mensajes)
      'div[style*="font-size-adjust"]', // Divs con font-size-adjust (típico de mensajes)
      'div[style*="font-synthesis"]', // Divs con font-synthesis (típico de mensajes)
      'div[style*="font-kerning"]', // Divs con font-kerning (típico de mensajes)
      'div[style*="font-language-override"]', // Divs con font-language-override (típico de mensajes)
      'div[style*="font-feature-settings"]', // Divs con font-feature-settings (típico de mensajes)
      'div[style*="font-variation-settings"]', // Divs con font-variation-settings (típico de mensajes)
      'div[style*="font-optical-sizing"]', // Divs con font-optical-sizing (típico de mensajes)
      'div[style*="font-palette"]', // Divs con font-palette (típico de mensajes)
      'div[style*="font-synthesis-weight"]', // Divs con font-synthesis-weight (típico de mensajes)
      'div[style*="font-synthesis-style"]', // Divs con font-synthesis-style (típico de mensajes)
      'div[style*="font-synthesis-small-caps"]', // Divs con font-synthesis-small-caps (típico de mensajes)
      'div[style*="font-synthesis-emoji"]', // Divs con font-synthesis-emoji (típico de mensajes)
      'div[style*="font-synthesis-math"]', // Divs con font-synthesis-math (típico de mensajes)
      'div[style*="font-synthesis-prefer"]', // Divs con font-synthesis-prefer (típico de mensajes)
      'div[style*="font-synthesis-none"]', // Divs con font-synthesis-none (típico de mensajes)
      'div[style*="font-synthesis-auto"]', // Divs con font-synthesis-auto (típico de mensajes)
      'div[style*="font-synthesis-manual"]' // Divs con font-synthesis-manual (típico de mensajes)
    ];
    
    for (const selector of selectors) {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        const text = el.textContent?.trim();
        if (text && text.length >= 5 && text.length <= 2000) {
          messages.push(el);
        }
      });
    }
    
    return messages;
  }

  findMessagesByTextPattern() {
    const allDivs = document.querySelectorAll('div');
    const messages = [];
    
    for (const div of allDivs) {
      const text = div.textContent?.trim();
      
      // Criterios para considerar un div como mensaje:
      // 1. Tiene texto
      // 2. El texto tiene longitud razonable (10-1000 caracteres)
      // 3. Contiene espacios o saltos de línea (texto real, no solo números)
      // 4. No es un contenedor con muchos hijos
      // 5. No es un elemento de interfaz (botones, enlaces, etc.)
      
      if (text && 
          text.length >= 10 && 
          text.length <= 1000 && 
          (text.includes(' ') || text.includes('\n')) &&
          div.children.length <= 5 && // No muchos hijos
          !div.querySelector('button') && // No contiene botones
          !div.querySelector('a') && // No contiene enlaces
          !div.querySelector('input') && // No contiene inputs
          !div.classList.contains('button') && // No es un botón
          !div.classList.contains('link') && // No es un enlace
          !div.getAttribute('role')?.includes('button') && // No tiene role de botón
          !div.getAttribute('aria-label')?.includes('button')) { // No tiene aria-label de botón
        
        messages.push(div);
      }
    }
    
    return messages;
  }

  findMessagesByDOMStructure() {
    const messages = [];
    
    // Buscar divs que estén dentro de contenedores que parezcan chats
    const potentialContainers = document.querySelectorAll('div');
    
    for (const container of potentialContainers) {
      // Si el contenedor tiene muchos divs hijos, podría ser un chat
      const childDivs = container.querySelectorAll(':scope > div');
      if (childDivs.length >= 3) { // Al menos 3 mensajes
        childDivs.forEach(div => {
          const text = div.textContent?.trim();
          if (text && text.length >= 10 && text.length <= 500) {
            messages.push(div);
          }
        });
      }
    }
    
    return messages;
  }

  findMessagesByAttributes() {
    const messages = [];
    
    // Buscar por atributos que podrían indicar mensajes
    const selectors = [
      '[data-testid*="msg"]',
      '[data-testid*="message"]',
      '[role="listitem"]',
      '[aria-label*="message"]',
      '[aria-label*="mensaje"]',
      'div[tabindex]', // Elementos que pueden recibir foco
      'div[data-id]', // Elementos con IDs de datos
    ];
    
    for (const selector of selectors) {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        const text = el.textContent?.trim();
        if (text && text.length >= 10 && text.length <= 1000) {
          messages.push(el);
        }
      });
    }
    
    return messages;
  }

  processHistoricalMessages() {
    // Función para procesar mensajes históricos cuando se cargan
    const chatContainer = document.querySelector('[data-testid="conversation-panel-messages"]');
    
    if (chatContainer) {
      // Observar cuando se cargan mensajes históricos (scroll hacia arriba)
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.type === 'childList') {
            mutation.addedNodes.forEach((node) => {
              if (node.nodeType === Node.ELEMENT_NODE) {
                // Procesar mensajes históricos que se cargan
                const historicalMessages = node.querySelectorAll ? 
                  node.querySelectorAll('[data-testid="msg-container"]') : 
                  (node.matches && node.matches('[data-testid="msg-container"]') ? [node] : []);
                
                historicalMessages.forEach(message => this.processMessage(message));
              }
            });
          }
        });
      });

      observer.observe(chatContainer, {
        childList: true,
        subtree: true
      });

      // También procesar mensajes cuando cambias de chat
      this.observeChatChanges();
    }
  }

  observeChatChanges() {
    // Detectar cuando cambias de chat para procesar todos los mensajes
    const chatHeader = document.querySelector('[data-testid="conversation-header"]');
    
    if (chatHeader) {
      const observer = new MutationObserver(() => {
        // Cuando cambia el chat, procesar todos los mensajes visibles
        setTimeout(() => {
          this.processAllVisibleMessages();
        }, 1000); // Esperar a que se carguen los mensajes
      });

      observer.observe(chatHeader, {
        childList: true,
        subtree: true
      });
    }
  }

  processAllVisibleMessages() {
    // Procesar todos los mensajes visibles en el chat actual
    const messages = document.querySelectorAll('[data-testid="msg-container"]');
    console.log(`Procesando ${messages.length} mensajes visibles`);
    
    messages.forEach(message => this.processMessage(message));
  }

  processNewMessages(container) {
    const messages = container.querySelectorAll ? 
      container.querySelectorAll('[data-testid="msg-container"]') : 
      (container.matches && container.matches('[data-testid="msg-container"]') ? [container] : []);
    
    messages.forEach(message => this.processMessage(message));
  }

  processMessage(messageElement) {
    try {
      const startTime = performance.now();
      const messageId = this.getMessageId(messageElement);
      
      if (this.processedMessages.has(messageId)) {
        if (this.config.debugMode) {
          console.log(`⏭️ Mensaje ya procesado: ${messageId}`);
        }
        return;
      }

      const messageText = this.extractMessageText(messageElement);
      
      // Optimización: Verificar longitud mínima antes de procesar más
      if (!messageText || messageText.length < 5) {
        if (this.config.debugMode) {
          console.log(`⚠️ Mensaje muy corto o sin texto: "${messageText}"`);
        }
        return;
      }

      // Filtrar mensajes del sistema y elementos no relevantes
      const systemMessages = [
        'default-group-refreshed', 'search-refreshed', 'more-refreshed', 
        'forward-refreshed', 'wa-square-icon', 'plus-rounded', 'expressions',
        'mic-outlined', 'video-pip', 'tail-out', 'checkmark', 'tú', 'hoy', 'bien',
        'hermanites', 'jajajaja', 'salut', 'instagram', 'reel', 'maps', 'goo.gl'
      ];
      
      const lowerText = messageText.toLowerCase().trim();
      if (systemMessages.some(sys => lowerText.includes(sys))) {
        if (this.config.debugMode) {
          console.log(`🚫 Mensaje del sistema ignorado: "${messageText}"`);
        }
        return;
      }

      // Filtrar mensajes que son solo números, fechas o URLs
      if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(messageText.trim()) || 
          /^\d{1,2}:\d{2}$/.test(messageText.trim()) ||
          /^\d+$/.test(messageText.trim()) ||
          /^https?:\/\//.test(messageText.trim())) {
        if (this.config.debugMode) {
          console.log(`🚫 Mensaje numérico/fecha/URL ignorado: "${messageText}"`);
        }
        return;
      }

      const sender = this.extractSender(messageElement);
      const timestamp = this.extractTimestamp(messageElement);
      const chatName = this.extractChatName();

      if (this.config.debugMode) {
        console.log(`📱 Procesando mensaje:`, {
          id: messageId,
          text: messageText?.substring(0, 50),
          sender: sender,
          chatName: chatName
        });
      }

        const events = this.detectEvents(messageText, sender, timestamp, chatName);
        
        if (events.length > 0) {
        if (this.config.debugMode) {
          console.log(`🎉 ${events.length} eventos detectados en este mensaje`);
        }
          this.saveEvents(events);
          this.processedMessages.add(messageId);
      } else if (this.config.debugMode) {
        console.log(`❌ No se detectaron eventos en este mensaje`);
      }

      // Actualizar métricas de rendimiento
      this.performanceMetrics.messagesProcessed++;
      this.performanceMetrics.lastProcessTime = performance.now() - startTime;

    } catch (error) {
      console.error('Error procesando mensaje:', error);
    }
  }

  getMessageId(messageElement) {
    // Generar ID único basado en contenido y timestamp
    const text = messageElement.textContent || '';
    const timestamp = messageElement.querySelector('[data-testid="msg-meta"]')?.textContent || '';
    
    // Crear ID seguro para caracteres especiales
    const safeText = text.substring(0, 50).replace(/[^\x00-\x7F]/g, ''); // Solo caracteres ASCII
    const safeTimestamp = timestamp.replace(/[^\x00-\x7F]/g, ''); // Solo caracteres ASCII
    
    try {
      return btoa(safeText + safeTimestamp).substring(0, 20);
    } catch (error) {
      // Fallback si btoa falla
      return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
    }
  }

  extractMessageText(messageElement) {
    // Selectores mejorados para extraer texto del mensaje
    const selectors = [
      // Selectores principales - Más específicos y estables
      '[data-testid="msg-container"] span[dir="ltr"]',
      '[data-testid="msg-container"] span',
      'div[data-testid="msg-container"] span[dir="ltr"]',
      'div[data-testid="msg-container"] span',
      
      // Selectores por atributos ARIA más estables
      'span[dir="ltr"]',
      'span[aria-label]',
      'div[role="text"]',
      
      // Selectores por estructura DOM
      '.copyable-text span[dir="ltr"]',
      '.copyable-text span',
      '.copyable-text',
      
      // Selectores por contenido y estructura
      'div[style*="flex"] span',
      'div[data-testid*="msg"] span',
      
      // Selectores más amplios
      'span',
      'div span',
      
      // Selectores de respaldo
      '[data-testid="msg-container"] div span',
      'div[data-testid="msg-container"] div span',
      '[data-testid="conversation-panel-messages"] span',
      '.message-in span',
      '.message-out span',
      'div span'
    ];

    console.log('🔍 Extrayendo texto del mensaje...');

    for (const selector of selectors) {
      const element = messageElement.querySelector(selector);
      if (element && element.textContent && element.textContent.trim()) {
        const text = element.textContent.trim();
        console.log(`✅ Texto extraído con selector ${selector}:`, text.substring(0, 50) + '...');
        return text;
      }
    }

    // Fallback: usar el texto completo del elemento
    const text = messageElement.textContent || '';
    const trimmedText = text.trim();
    console.log(`⚠️ Usando fallback, texto extraído:`, trimmedText.substring(0, 50) + '...');
    return trimmedText;
  }

  extractSender(messageElement) {
    // Múltiples selectores para extraer el remitente
    const selectors = [
      '[data-testid="msg-container"] [data-testid="msg-meta"]',
      '[data-testid="msg-meta"]',
      '.message-in [data-testid="msg-meta"]',
      '.message-out [data-testid="msg-meta"]',
      '.copyable-text [data-testid="msg-meta"]'
    ];

    for (const selector of selectors) {
      const senderElement = messageElement.querySelector(selector);
      if (senderElement && senderElement.textContent) {
        return senderElement.textContent.split(' ')[0] || 'Desconocido';
      }
    }

    // Fallback: determinar por clase CSS
    if (messageElement.classList.contains('message-in')) {
      return 'Otro';
    } else if (messageElement.classList.contains('message-out')) {
      return 'Yo';
    }

    return 'Desconocido';
  }

  extractTimestamp(messageElement) {
    const timeElement = messageElement.querySelector('[data-testid="msg-meta"] span[title]');
    return timeElement ? timeElement.getAttribute('title') : new Date().toISOString();
  }

  extractChatName() {
    console.log('🔍 Buscando nombre del chat...');
    
    // Selectores mejorados para encontrar el nombre del chat
    const selectors = [
      // Selectores principales - Más específicos y estables
      '[data-testid="conversation-header"] span[title]',
      '[data-testid="conversation-header"] span',
      '[data-testid="conversation-header"] div span',
      
      // Selectores por atributos ARIA más estables
      'div[role="banner"] span[title]',
      'div[role="banner"] span',
      'div[role="banner"] div span',
      
      // Selectores por estructura DOM
      'header span[title]',
      'header span',
      'header div span',
      
      // Selectores por contenido y estructura
      'div[data-testid*="header"] span',
      'div[aria-label*="chat"] span',
      'div[aria-label*="conversation"] span',
      
      // Selectores más amplios
      '[data-testid="conversation-header"]',
      'div[role="banner"]',
      'header',
      
      // Selectores de respaldo
      'div[data-testid*="conversation"] span',
      'div[class*="header"] span'
    ];

    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element && element.textContent && element.textContent.trim()) {
        const chatName = element.textContent.trim();
        console.log(`✅ Nombre del chat encontrado con selector "${selector}": "${chatName}"`);
        return chatName;
      }
    }

    // Fallback: buscar en el título de la página
    const pageTitle = document.title;
    if (pageTitle && pageTitle !== 'WhatsApp') {
      console.log(`✅ Usando título de página como nombre del chat: "${pageTitle}"`);
      return pageTitle;
    }

    console.log('❌ No se pudo encontrar el nombre del chat');
    return 'Chat desconocido';
  }

  detectEvents(text, sender, timestamp, chatName) {
    const events = [];
    const lowerText = text.toLowerCase();

    // Optimización: Verificar longitud mínima antes de procesar
    if (text.length < 5) {
      return events;
    }

    if (this.config.debugMode) {
      console.log(`🔍 Analizando mensaje: "${text.substring(0, 50)}..."`);
    }

    // Detectar fechas
    const dates = this.extractDates(text);
    if (this.config.debugMode) {
      console.log(`📅 Fechas detectadas:`, dates);
    }
    
    // Detectar horas
    const times = this.extractTimes(text);
    if (this.config.debugMode) {
      console.log(`🕐 Horas detectadas:`, times);
    }
    
    // Detectar tipo de evento por palabras clave
    const eventType = this.detectEventType(lowerText);
    if (this.config.debugMode) {
      console.log(`🎯 Tipo de evento detectado:`, eventType);
    }
    
    // Verificar contexto temporal
    const hasTemporal = this.hasTemporalContext(lowerText);
    if (this.config.debugMode) {
      console.log(`⏰ Tiene contexto temporal:`, hasTemporal);
    }
    
    // Criterios más flexibles para detectar eventos
    const hasEventKeyword = eventType !== null;
    const hasTimeInfo = dates.length > 0 || times.length > 0 || hasTemporal;
    
    // Criterios adicionales para detectar eventos
    const hasActionWords = this.hasActionWords(lowerText);
    const hasLocationWords = this.hasLocationWords(lowerText);
    const hasQuestionWords = this.hasQuestionWords(lowerText);
    
    if (this.config.debugMode) {
      console.log(`✅ Criterios: keyword=${hasEventKeyword}, time=${hasTimeInfo}, action=${hasActionWords}, location=${hasLocationWords}, question=${hasQuestionWords}`);
      console.log(`📊 Criterios cumplidos: ${criteriaCount}/5`);
    }
    
    // Detectar evento si cumple al menos 1 de los siguientes criterios:
    // 1. Tiene palabra clave de evento
    // 2. Tiene información temporal
    // 3. Tiene palabras de acción
    // 4. Tiene palabras de ubicación
    // 5. Es una pregunta sobre eventos
    
    const criteriaCount = [hasEventKeyword, hasTimeInfo, hasActionWords, hasLocationWords, hasQuestionWords].filter(Boolean).length;
    
    if (criteriaCount >= 1) {
      const confidence = this.calculateConfidence(text, eventType, dates, times, hasActionWords, hasLocationWords, hasQuestionWords);
      
      if (this.config.debugMode) {
        console.log(`🎯 Confianza calculada: ${confidence.toFixed(3)} (umbral: 0.05)`);
      }
      
      // Solo guardar eventos que superen el umbral de confianza (más flexible)
      if (confidence >= 0.05) { // Reducido de 0.1 a 0.05
        const event = {
        id: Date.now() + Math.random(),
          type: eventType || 'general',
        text: text,
        sender: sender,
        chatName: chatName,
        timestamp: timestamp,
        detectedDate: dates[0] || null,
        detectedTime: times[0] || null,
          confidence: confidence,
        createdAt: new Date().toISOString()
        };
        
        if (this.config.debugMode) {
          console.log(`🎉 EVENTO DETECTADO:`, event);
        }
        events.push(event);
        this.performanceMetrics.eventsDetected++;
      } else if (this.config.debugMode) {
        console.log(`❌ Evento descartado por baja confianza: ${confidence}`);
      }
    } else if (this.config.debugMode) {
      console.log(`❌ No se detectó evento - criterios cumplidos: ${criteriaCount}/5`);
    }

    return events;
  }

  extractDates(text) {
    const dates = [];
    
    this.eventPatterns.datePatterns.forEach(pattern => {
      let match;
      while ((match = pattern.exec(text)) !== null) {
        try {
          let day, month, year = new Date().getFullYear();
          
          if (match[3]) {
            // Formato completo DD/MM/YYYY o DD-MM-YYYY
            day = parseInt(match[1]);
            month = parseInt(match[2]);
            year = parseInt(match[3]);
          } else {
            // Formato DD/MM o DD-MM
            day = parseInt(match[1]);
            month = parseInt(match[2]);
          }
          
          const date = new Date(year, month - 1, day);
          if (!isNaN(date.getTime())) {
            dates.push(date.toISOString().split('T')[0]);
          }
        } catch (error) {
          console.error('Error parsing date:', error);
        }
      }
    });
    
    return dates;
  }

  extractTimes(text) {
    const times = [];
    console.log(`🕐 Extrayendo horas del texto: "${text}"`);
    
    this.eventPatterns.timePatterns.forEach((pattern, index) => {
      let match;
      while ((match = pattern.exec(text)) !== null) {
        try {
          console.log(`🕐 Patrón ${index + 1} encontró:`, match);

          let hour, minute = 0;

          // MEJORADO: Validación más robusta de los grupos de captura
          if (match[2] !== undefined && match[2] !== null && match[2] !== '' && match[2] !== 'undefined') {
            // Formato HH:MM
            const hourStr = match[1] ? match[1].toString().trim() : '';
            const minuteStr = match[2] ? match[2].toString().trim() : '';
            
            if (hourStr && minuteStr) {
              hour = parseInt(hourStr);
              minute = parseInt(minuteStr);

              // Validar que los números sean válidos
              if (isNaN(hour) || isNaN(minute)) {
                console.log(`⚠️ Números inválidos en hora: hour="${hourStr}"->${hour}, minute="${minuteStr}"->${minute}`);
                continue;
              }
            } else {
              console.log(`⚠️ Strings vacíos en hora: hourStr="${hourStr}", minuteStr="${minuteStr}"`);
              continue;
            }
          } else {
            // Formato H (solo hora)
            const hourStr = match[1] ? match[1].toString().trim() : '';
            
            if (hourStr) {
              hour = parseInt(hourStr);
              minute = 0;

              // Validar que el número sea válido
              if (isNaN(hour)) {
                console.log(`⚠️ Número inválido en hora: hour="${hourStr}"->${hour}`);
                continue;
              }
            } else {
              console.log(`⚠️ String vacío en hora: hourStr="${hourStr}"`);
              continue;
            }
          }

          // Validar rangos de hora y minuto
          if (hour < 0 || hour > 23 || minute < 0 || minute > 59) {
            console.log(`⚠️ Hora fuera de rango: ${hour}:${minute}`);
            continue;
          }

          const ampm = match[3] ? match[3].toLowerCase().trim() : null;
          
          if (ampm === 'pm' && hour !== 12) {
            hour += 12;
          } else if (ampm === 'am' && hour === 12) {
            hour = 0;
          }
          
          const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
          console.log(`✅ Hora extraída: ${timeString}`);
          times.push(timeString);
        } catch (error) {
          console.error('Error parsing time:', error);
        }
      }
    });
    
    console.log(`🕐 Total de horas encontradas:`, times);
    return times;
  }

  detectEventType(text) {
    console.log(`🔍 Detectando tipo de evento en: "${text}"`);
    
    for (const [type, keywords] of Object.entries(this.eventPatterns.eventKeywords)) {
      for (const keyword of keywords) {
        if (text.includes(keyword)) {
          console.log(`✅ Palabra clave encontrada: "${keyword}" -> tipo: ${type}`);
          return type;
        }
      }
    }
    
    console.log(`❌ No se encontraron palabras clave`);
    return null;
  }

  hasTemporalContext(text) {
    console.log(`🔍 Verificando contexto temporal en: "${text}"`);
    
    for (const word of this.eventPatterns.temporalWords) {
      if (text.includes(word)) {
        console.log(`✅ Palabra temporal encontrada: "${word}"`);
        return true;
      }
    }
    
    console.log(`❌ No se encontraron palabras temporales`);
    return false;
  }

  hasActionWords(text) {
    const actionWords = [
      'quedar', 'encontrar', 'ver', 'salir', 'tomar', 'comer', 'cenar', 'almorzar',
      'desayunar', 'beber', 'ir', 'venir', 'llegar', 'salir', 'entrar', 'visitar',
      'conocer', 'reunir', 'juntar', 'organizar', 'planificar', 'coordinar',
      'reservar', 'comprar', 'vender', 'regalar', 'celebrar', 'festejar',
      'invitar', 'llamar', 'escribir', 'enviar', 'recibir', 'confirmar',
      'cancelar', 'posponer', 'cambiar', 'modificar', 'actualizar'
    ];
    
    for (const word of actionWords) {
      if (text.includes(word)) {
        return true;
      }
    }
    return false;
  }

  hasLocationWords(text) {
    const locationWords = [
      'casa', 'oficina', 'trabajo', 'universidad', 'colegio', 'escuela',
      'hospital', 'clínica', 'clinica', 'restaurante', 'bar', 'café', 'cafe',
      'cine', 'teatro', 'museo', 'parque', 'plaza', 'centro', 'mall',
      'aeropuerto', 'estación', 'estacion', 'terminal', 'hotel', 'hostal',
      'playa', 'montaña', 'montana', 'ciudad', 'pueblo', 'barrio', 'zona',
      'calle', 'avenida', 'plaza', 'esquina', 'cerca', 'lejos', 'aquí', 'aqui',
      'allí', 'alli', 'donde', 'dónde', 'ubicación', 'ubicacion', 'dirección', 'direccion',
      'club', 'discoteca', 'pub', 'bailar', 'pacha', 'sweet', 'exchange', 'mazzoni', 'conde', 'nici'
    ];
    
    for (const word of locationWords) {
      if (text.includes(word)) {
        return true;
      }
    }
    return false;
  }

  hasQuestionWords(text) {
    const questionWords = [
      'cuándo', 'cuando', 'dónde', 'donde', 'qué', 'que', 'cómo', 'como',
      'por qué', 'porque', 'para qué', 'para que', 'a qué hora', 'a que hora',
      'qué día', 'que dia', 'qué fecha', 'que fecha', 'cuál', 'cual',
      'cuáles', 'cuales', 'quién', 'quien', 'quiénes', 'quienes',
      'puedes', 'puedo', 'podemos', 'quieres', 'quiero', 'queremos',
      'te parece', 'te gusta', 'te interesa', 'te conviene', 'te funciona',
      'estás libre', 'estas libre', 'estoy libre', 'estamos libres',
      'tienes tiempo', 'tengo tiempo', 'tenemos tiempo', 'disponible',
      'libre', 'ocupado', 'ocupada', 'busy', 'available', 'free'
    ];
    
    for (const word of questionWords) {
      if (text.includes(word)) {
        return true;
      }
    }
    return false;
  }

  calculateConfidence(text, eventType, dates, times, hasActionWords, hasLocationWords, hasQuestionWords) {
    let confidence = 0.2; // Base confidence reducida para ser más flexible
    
    if (eventType !== null) confidence += 0.3;
    if (dates.length > 0) confidence += 0.2;
    if (times.length > 0) confidence += 0.2;
    if (this.hasTemporalContext(text.toLowerCase())) confidence += 0.1;
    if (hasActionWords) confidence += 0.1;
    if (hasLocationWords) confidence += 0.1;
    if (hasQuestionWords) confidence += 0.1;
    
    return Math.min(confidence, 1.0);
  }

  async saveEvents(events) {
    try {
      const result = await chrome.storage.local.get(['events']);
      const existingEvents = result.events || [];
      
      const updatedEvents = [...existingEvents, ...events];
      
      // Mantener solo el número máximo de eventos configurado
      if (updatedEvents.length > this.config.maxEvents) {
        updatedEvents.splice(0, updatedEvents.length - this.config.maxEvents);
      }
      
      await chrome.storage.local.set({ events: updatedEvents });
      
      if (this.config.debugMode) {
      console.log(`Guardados ${events.length} eventos nuevos`);
        console.log('Eventos guardados:', events);
        console.log('Total de eventos en storage:', updatedEvents.length);
      }
      
      // Notificar al background script solo si hay eventos
      if (events.length > 0) {
      chrome.runtime.sendMessage({
        type: 'EVENTS_DETECTED',
        events: events
      });
      }
      
    } catch (error) {
      console.error('Error guardando eventos:', error);
    }
  }

  // Método para obtener métricas de rendimiento
  getPerformanceMetrics() {
    return {
      ...this.performanceMetrics,
      processedMessagesCount: this.processedMessages.size,
      config: this.config
    };
  }

  // Método para limpiar métricas
  resetPerformanceMetrics() {
    this.performanceMetrics = {
      messagesProcessed: 0,
      eventsDetected: 0,
      lastProcessTime: 0
    };
  }

  // Método para actualizar configuración
  updateConfig(newConfig) {
    this.config = { ...this.config, ...newConfig };
    console.log('Configuración actualizada:', this.config);
  }
}

// Manejar mensajes del popup
chrome.runtime.onMessage.addListener(async (message, sender, sendResponse) => {
  console.log('📨 Content script recibió mensaje:', message);
  
  if (message.type === 'PING') {
    console.log('🏓 Respondiendo PING - Content script está listo');
    sendResponse({ 
      status: 'ready', 
      timestamp: new Date().toISOString(),
      metrics: window.whatsAppTracker ? window.whatsAppTracker.getPerformanceMetrics() : null
    });
    return true;
  }
  
  if (message.type === 'GET_METRICS') {
    if (window.whatsAppTracker) {
      sendResponse({ 
        success: true, 
        metrics: window.whatsAppTracker.getPerformanceMetrics() 
      });
    } else {
      sendResponse({ success: false, error: 'Tracker no inicializado' });
    }
    return true;
  }
  
  if (message.type === 'UPDATE_CONFIG') {
    if (window.whatsAppTracker) {
      window.whatsAppTracker.updateConfig(message.config);
      sendResponse({ success: true });
    } else {
      sendResponse({ success: false, error: 'Tracker no inicializado' });
    }
    return true;
  }
  
  if (message.type === 'RESET_METRICS') {
    if (window.whatsAppTracker) {
      window.whatsAppTracker.resetPerformanceMetrics();
      sendResponse({ success: true });
    } else {
      sendResponse({ success: false, error: 'Tracker no inicializado' });
    }
    return true;
  }
  
  if (message.type === 'SCAN_ALL_MESSAGES') {
    console.log('🔍 Iniciando escaneo completo de mensajes...');
    console.log('📊 Estado del tracker:', window.whatsAppTracker ? 'Inicializado' : 'No inicializado');
    
    try {
      // Verificar que el tracker esté inicializado
      if (!window.whatsAppTracker) {
        console.log('❌ Tracker no inicializado, inicializando...');
        window.whatsAppTracker = new WhatsAppEventsTracker();
        await window.whatsAppTracker.waitForWhatsAppLoad();
        await window.whatsAppTracker.initializeTracker();
      }
      
      // Función auxiliar mejorada para encontrar mensajes
      function findAllMessages() {
        const selectors = [
          // Selectores principales mejorados
          '[data-testid="msg-container"]',
          'div[data-testid="msg-container"]',
          
          // Selectores por atributos ARIA más estables
          'div[role="listitem"]',
          'div[aria-label*="mensaje"]',
          'div[aria-label*="message"]',
          
          // Selectores por estructura DOM
          '.copyable-text',
          'div.copyable-text',
          'div[data-testid*="msg"]',
          
          // Selectores por atributos específicos
          'div[data-id]',
          'div[tabindex]',
          'div[data-testid*="message"]',
          
          // Selectores de respaldo
          '.message-in',
          '.message-out',
          'div[class*="message"]',
          'div[class*="msg"]'
        ];

        let allMessages = [];
        
        for (const selector of selectors) {
          const messages = document.querySelectorAll(selector);
          if (messages.length > 0) {
            console.log(`Encontrados ${messages.length} mensajes con selector: ${selector}`);
            allMessages = [...allMessages, ...messages];
          }
        }

        // Eliminar duplicados usando Set
        const uniqueMessages = [...new Set(allMessages)];
        console.log(`Total de mensajes únicos: ${uniqueMessages.length}`);
        
        return uniqueMessages;
      }

      // Función mejorada para hacer scroll automático y cargar todos los mensajes
      async function loadAllMessages() {
        console.log('🔄 Iniciando carga de todos los mensajes históricos...');
        
        // Encontrar el contenedor de mensajes usando selectores mejorados
        const messageContainer = document.querySelector('[data-testid="conversation-panel-messages"]') || 
                                document.querySelector('[data-testid="msg-container"]') ||
                                document.querySelector('div[role="application"]') ||
                                document.querySelector('#main') ||
                                document.body;
        
        if (!messageContainer) {
          console.log('❌ No se encontró contenedor de mensajes');
          return;
        }
        
        console.log('✅ Contenedor de mensajes encontrado:', messageContainer);
        
        let previousMessageCount = 0;
        let currentMessageCount = 0;
        let scrollAttempts = 0;
        const maxScrollAttempts = 20; // Reducir intentos para mejor rendimiento
        
        // Función mejorada para contar mensajes actuales
        function countMessages() {
          const selectors = [
            '[data-testid="msg-container"]',
            '.copyable-text',
            'div[role="listitem"]',
            'div[data-id]',
            'div[tabindex]'
          ];
          
          let totalMessages = 0;
          for (const selector of selectors) {
            totalMessages += document.querySelectorAll(selector).length;
          }
          return totalMessages;
        }
        
        // Scroll hacia arriba para cargar mensajes históricos
        while (scrollAttempts < maxScrollAttempts) {
          previousMessageCount = currentMessageCount;
          currentMessageCount = countMessages();
          
          console.log(`📊 Intento ${scrollAttempts + 1}: ${currentMessageCount} mensajes encontrados`);
          
          // Si no hay más mensajes nuevos después de varios intentos, salir del bucle
          if (currentMessageCount === previousMessageCount && scrollAttempts > 2) {
            console.log('✅ No se encontraron más mensajes nuevos');
            break;
          }
          
          // Scroll hacia arriba de forma más gradual
          const scrollHeight = messageContainer.scrollHeight;
          messageContainer.scrollTop = 0;
          
          // Esperar un poco para que carguen los mensajes
          await new Promise(resolve => setTimeout(resolve, 1500));
          
          // Verificar si realmente se cargaron nuevos mensajes
          const newScrollHeight = messageContainer.scrollHeight;
          if (newScrollHeight === scrollHeight && scrollAttempts > 1) {
            console.log('📄 No hay más contenido para cargar');
            break;
          }
          
          scrollAttempts++;
        }
        
        console.log(`🎉 Carga completada: ${currentMessageCount} mensajes totales encontrados`);
        return currentMessageCount;
      }
      
      // Cargar todos los mensajes históricos primero
      await loadAllMessages();
      
      // Procesar todos los mensajes usando el método mejorado
      const messages = findAllMessages();
      console.log(`Encontrados ${messages.length} mensajes para escanear`);
      
      if (messages.length === 0) {
        sendResponse({ success: false, error: 'No se encontraron mensajes en WhatsApp Web' });
        return;
      }
      
      let processedCount = 0;
      let errorCount = 0;
      
      // Procesar mensajes en lotes para mejor rendimiento
      const batchSize = 50;
      for (let i = 0; i < messages.length; i += batchSize) {
        const batch = messages.slice(i, i + batchSize);
        
        batch.forEach(message => {
        try {
          if (window.whatsAppTracker) {
            window.whatsAppTracker.processMessage(message);
            processedCount++;
          }
        } catch (error) {
          console.error('Error procesando mensaje individual:', error);
            errorCount++;
          }
        });
        
        // Pequeña pausa entre lotes para no sobrecargar el navegador
        if (i + batchSize < messages.length) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      }
      
      console.log(`✅ Escaneo completado: ${processedCount} mensajes procesados, ${errorCount} errores`);
      console.log('📤 Enviando respuesta al popup...');
      
      const response = { 
        success: true, 
        processed: processedCount, 
        errors: errorCount,
        total: messages.length
      };
      
      console.log('📤 Respuesta enviada:', response);
      sendResponse(response);
      
    } catch (error) {
      console.error('❌ Error en escaneo completo:', error);
      console.log('📤 Enviando respuesta de error al popup...');
      const errorResponse = { success: false, error: error.message };
      console.log('📤 Respuesta de error enviada:', errorResponse);
      sendResponse(errorResponse);
    }
  }
  
  return true; // Mantener el canal abierto para respuestas asíncronas
});

// Función mejorada para esperar a que WhatsApp Web esté completamente cargado
function waitForWhatsAppLoad() {
  return new Promise((resolve) => {
    let attempts = 0;
    const maxAttempts = 20; // Reducir intentos para mejor rendimiento
    
    const checkWhatsAppReady = () => {
      attempts++;
      
      // Verificar indicadores más básicos de que WhatsApp está listo
      const hasMainElement = document.querySelector('#main');
      const hasAnyDivs = document.querySelectorAll('div').length > 10;
      const hasTextContent = document.body.textContent && document.body.textContent.length > 100;
      const hasWhatsAppContent = document.body.textContent.includes('WhatsApp') || 
                                 document.body.textContent.includes('Chats') ||
                                 document.body.textContent.includes('Buscar');
      
      console.log(`🔍 Verificando estado de WhatsApp Web (intento ${attempts}/${maxAttempts})...`);
      console.log('- Elemento #main:', !!hasMainElement);
      console.log('- Divs encontrados:', document.querySelectorAll('div').length);
      console.log('- Contenido de texto:', document.body.textContent?.length || 0);
      console.log('- Contenido de WhatsApp:', hasWhatsAppContent);
      
      // WhatsApp está listo si tiene contenido suficiente
      if ((hasMainElement && hasAnyDivs && hasTextContent) || 
          (hasAnyDivs && hasTextContent && hasWhatsAppContent) ||
          attempts >= maxAttempts) {
        
        if (attempts >= maxAttempts) {
          console.log('⚠️ Tiempo máximo alcanzado, inicializando de todas formas');
} else {
          console.log('✅ WhatsApp Web está listo');
        }
        resolve();
      } else {
        console.log('⏳ WhatsApp Web aún cargando, esperando...');
        setTimeout(checkWhatsAppReady, 2000);
      }
    };
    
    checkWhatsAppReady();
  });
}

// Inicializar el tracker cuando WhatsApp Web esté completamente cargado
async function initializeTracker() {
  try {
    console.log('🚀 Iniciando WhatsApp Events Tracker...');
    
    // Esperar a que WhatsApp Web esté completamente cargado
    await waitForWhatsAppLoad();
    
    // Esperar un poco más para asegurar que todo esté listo
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Inicializar el tracker
  window.whatsAppTracker = new WhatsAppEventsTracker();
    
    console.log('✅ WhatsApp Events Tracker inicializado correctamente');
    
    // Mostrar métricas iniciales
    const metrics = window.whatsAppTracker.getPerformanceMetrics();
    console.log('📊 Métricas iniciales:', metrics);
    
  } catch (error) {
    console.error('❌ Error inicializando tracker:', error);
    
    // Fallback: intentar inicializar de todas formas después de un tiempo
    console.log('🔄 Intentando inicialización alternativa...');
    setTimeout(() => {
      try {
        window.whatsAppTracker = new WhatsAppEventsTracker();
        console.log('✅ WhatsApp Events Tracker inicializado con fallback');
      } catch (fallbackError) {
        console.error('❌ Error en inicialización fallback:', fallbackError);
      }
    }, 3000);
  }
}

// Función alternativa de inicialización más agresiva
function initializeTrackerAlternative() {
  console.log('🔄 Inicialización alternativa del tracker...');
  
  // Verificar si ya existe
  if (window.whatsAppTracker) {
    console.log('✅ Tracker ya existe');
    return;
  }
  
  try {
    window.whatsAppTracker = new WhatsAppEventsTracker();
    console.log('✅ WhatsApp Events Tracker inicializado alternativamente');
    
    // Mostrar métricas
    const metrics = window.whatsAppTracker.getPerformanceMetrics();
    console.log('📊 Métricas alternativas:', metrics);
    
  } catch (error) {
    console.error('❌ Error en inicialización alternativa:', error);
  }
}

// Inicializar cuando la página esté lista
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeTracker);
} else {
  initializeTracker();
}

// Intentos adicionales de inicialización más espaciados
setTimeout(initializeTrackerAlternative, 8000); // Después de 8 segundos
setTimeout(initializeTrackerAlternative, 15000); // Después de 15 segundos
setTimeout(initializeTrackerAlternative, 25000); // Después de 25 segundos

// Escuchar cambios en el DOM para intentar inicializar cuando aparezcan elementos
const observer = new MutationObserver(() => {
  if (!window.whatsAppTracker && document.querySelector('#main')) {
    console.log('🔄 Elemento #main detectado, intentando inicializar...');
    initializeTrackerAlternative();
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});
