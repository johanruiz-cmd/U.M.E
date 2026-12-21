// =========================================================================
// U.M.E. (El Portal de la Zona Maya) - Módulo Asistente IA ("Hey U.M.E.")
// =========================================================================
// Envía las preguntas del turista al backend seguro (POST /api/ai/preguntar)
// para proteger tu API Key privada. Si no hay conexión, responde en modo offline.

/**
 * Envía una pregunta al asistente IA en el idioma activo del usuario.
 * @param {string} pregunta - Texto escrito por el usuario
 * @param {string} [idioma='ES'] - 'ES' | 'MAYA' | 'EN'
 * @returns {Promise<{ ok: boolean, respuesta: string, origen: string }>}
 */
async function preguntarAsistenteUME(pregunta, idioma = 'ES') {
  const textoLimpio = (pregunta || '').trim();
  if (!textoLimpio) {
    return { ok: false, respuesta: 'Escribe una pregunta para comenzar.', origen: 'validacion' };
  }

  try {
    const baseUrl = (typeof UME_CONFIG !== 'undefined' && UME_CONFIG.API_BASE_URL)
      ? UME_CONFIG.API_BASE_URL
      : 'http://localhost:3000/api';

    const respuesta = await fetch(`${baseUrl}/ai/preguntar`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pregunta: textoLimpio, idioma })
    });

    const data = await respuesta.json();
    if (!respuesta.ok) {
      throw new Error(data.error || `HTTP ${respuesta.status}`);
    }

    return {
      ok: true,
      respuesta: data.respuesta,
      origen: data.origen || 'backend'
    };
  } catch (error) {
    console.warn('Sin conexión con backend de IA. Usando respuesta local offline.');
    return {
      ok: true,
      origen: 'offline-local',
      respuesta: generarRespuestaOffline(textoLimpio, idioma)
    };
  }
}

/**
 * Respuesta básica de respaldo cuando no hay señal celular en la Zona Maya.
 */
function generarRespuestaOffline(pregunta, idioma) {
  const q = pregunta.toLowerCase();

  if (q.includes('miel') || q.includes('tienda') || q.includes('comprar') || q.includes('artesan')) {
    return idioma === 'EN'
      ? 'Offline mode: You can browse local honey and handmade crafts in the Community Store.'
      : 'Modo sin señal: En la Tienda Comunitaria puedes ver miel melipona, bordados y cosechas locales.';
  }

  if (q.includes('tihosuco') || q.includes('señor') || q.includes('muyil') || q.includes('chunhuhub')) {
    return idioma === 'EN'
      ? 'Offline mode: Check the Places tab for community guides, history, and local stories.'
      : 'Modo sin señal: En la sección Lugares tienes la guía guardada de Tihosuco, Señor, Muyil y Chunhuhub.';
  }

  return idioma === 'EN'
    ? 'Offline mode active. Once you are back online, Hey U.M.E. will answer with live AI.'
    : 'Estás en modo sin internet. Cuando recuperes señal, Hey U.M.E. te responderá con IA en vivo.';
}
