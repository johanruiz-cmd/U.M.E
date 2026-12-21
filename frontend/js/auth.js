// =========================================================================
// U.M.E. (El Portal de la Zona Maya) - Módulo de Sesión e Idioma
// =========================================================================
// Gestiona el inicio de sesión local (respaldo hasta conectar Supabase/Firebase)
// y guarda el idioma elegido después del login (ES / MAYA / EN).

const UME_AUTH_KEYS = {
  USER: 'ume_usuario_actual',
  LANG: 'ume_idioma_preferido'
};

/**
 * Inicia sesión con los datos básicos del usuario.
 * @param {{ nombre: string, correo: string, rol?: 'turista' | 'comite' }} datos
 * @returns {{ ok: boolean, usuario?: object, error?: string }}
 */
function iniciarSesionUME(datos) {
  const nombre = (datos?.nombre || '').trim();
  const correo = (datos?.correo || '').trim().toLowerCase();

  if (!nombre || !correo || !correo.includes('@')) {
    return {
      ok: false,
      error: 'Por favor ingresa tu nombre y un correo electrónico válido.'
    };
  }

  const usuario = {
    id: 'local-' + Date.now(),
    nombre,
    correo,
    rol: datos.rol === 'comite' ? 'comite' : 'turista',
    inicio_en: new Date().toISOString()
  };

  try {
    localStorage.setItem(UME_AUTH_KEYS.USER, JSON.stringify(usuario));
    return { ok: true, usuario };
  } catch (error) {
    console.error('Error al guardar sesión:', error);
    return { ok: false, error: 'No se pudo guardar la sesión en este dispositivo.' };
  }
}

/**
 * Obtiene el usuario con sesión activa (o null si no ha iniciado sesión).
 */
function obtenerUsuarioActual() {
  try {
    const raw = localStorage.getItem(UME_AUTH_KEYS.USER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/**
 * Cierra la sesión actual en el dispositivo.
 */
function cerrarSesionUME() {
  localStorage.removeItem(UME_AUTH_KEYS.USER);
}

/**
 * Guarda el idioma seleccionado por el usuario después de iniciar sesión.
 * @param {'ES' | 'MAYA' | 'EN'} idioma
 */
function guardarIdiomaPreferido(idioma) {
  const permitidos = ['ES', 'MAYA', 'EN'];
  const seleccionado = permitidos.includes(idioma) ? idioma : 'ES';
  localStorage.setItem(UME_AUTH_KEYS.LANG, seleccionado);
  return seleccionado;
}

/**
 * Devuelve el idioma preferido guardado (por defecto 'ES').
 */
function obtenerIdiomaPreferido() {
  const guardado = localStorage.getItem(UME_AUTH_KEYS.LANG);
  if (guardado) return guardado;
  return (typeof UME_CONFIG !== 'undefined' && UME_CONFIG.DEFAULT_LANG)
    ? UME_CONFIG.DEFAULT_LANG
    : 'ES';
}
