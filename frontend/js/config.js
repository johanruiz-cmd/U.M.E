// =========================================================================
// U.M.E. (El Portal de la Zona Maya) - Configuración Global del Frontend
// =========================================================================
// IMPORTANTE: Nunca coloques API Keys privadas (Gemini, OpenAI, etc.) aquí.
// Todas las consultas a la IA pasan de forma segura por tu backend.

const UME_CONFIG = {
  // Cambia esta URL cuando subas tu backend a Render, Railway o similar
  API_BASE_URL: 'http://localhost:3000/api',

  // Versión de la app
  APP_VERSION: '1.0.0',

  // Idioma por defecto después de iniciar sesión
  DEFAULT_LANG: 'ES',

  // Módulos activos en esta fase
  FEATURES: {
    historias24h: true,
    tiendaComunitaria: true,
    asistenteIA: true,
    boletosQR: false // Muestra aviso "Aún no disponible"
  }
};
