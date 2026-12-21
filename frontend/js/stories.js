// =========================================================================
// U.M.E. (El Portal de la Zona Maya) - Módulo de Historias 24 h
// =========================================================================
// Consulta y publica historias con expiración automática de 24 horas.
// Incluye respaldo local para seguir mostrando historias si no hay internet.

const UME_STORIES_FALLBACK = [
  {
    id: 'local-1',
    comunidad_id: 'tihosuco',
    autor: 'Museo de la Guerra de Castas',
    titulo: 'Recorrido especial de hoy',
    media_url: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80',
    creado_en: new Date().toISOString()
  },
  {
    id: 'local-2',
    comunidad_id: 'senor',
    autor: 'Coop. Miel Melipona',
    titulo: 'Cosecha fresca de Xunán Kab',
    media_url: 'https://images.unsplash.com/photo-1590736969955-71cc94801759?auto=format&fit=crop&w=800&q=80',
    creado_en: new Date().toISOString()
  }
];

/**
 * Obtiene las historias vigentes (menos de 24 h) desde el backend.
 * Si no hay conexión, devuelve el respaldo local guardado.
 */
async function obtenerHistorias24h() {
  try {
    const baseUrl = (typeof UME_CONFIG !== 'undefined' && UME_CONFIG.API_BASE_URL)
      ? UME_CONFIG.API_BASE_URL
      : 'http://localhost:3000/api';

    const respuesta = await fetch(`${baseUrl}/stories`);
    if (!respuesta.ok) {
      throw new Error(`HTTP ${respuesta.status}`);
    }

    const datos = await respuesta.json();
    // Guardamos una copia en el celular para el modo offline
    localStorage.setItem('ume_historias_cache', JSON.stringify(datos));
    return datos;
  } catch (error) {
    console.warn('Sin conexión con backend de historias. Usando copia local.');
    const cache = localStorage.getItem('ume_historias_cache');
    return cache ? JSON.parse(cache) : UME_STORIES_FALLBACK;
  }
}

/**
 * Publica una nueva historia de 24 h en el backend.
 * @param {{ comunidad_id: string, autor?: string, titulo: string, media_url: string }} nuevaHistoria
 */
async function publicarHistoria24h(nuevaHistoria) {
  try {
    const baseUrl = (typeof UME_CONFIG !== 'undefined' && UME_CONFIG.API_BASE_URL)
      ? UME_CONFIG.API_BASE_URL
      : 'http://localhost:3000/api';

    const respuesta = await fetch(`${baseUrl}/stories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevaHistoria)
    });

    const data = await respuesta.json();
    if (!respuesta.ok) {
      return { ok: false, error: data.error || 'No se pudo publicar la historia.' };
    }

    return { ok: true, historia: data };
  } catch (error) {
    console.error('Error al publicar historia:', error);
    return { ok: false, error: 'Sin conexión con el servidor. Intenta más tarde.' };
  }
}
