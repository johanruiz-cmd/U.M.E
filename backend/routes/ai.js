// =========================================================================
// U.M.E. - Ruta Segura para el Asistente IA ("Hey U.M.E.")
// =========================================================================
const express = require('express');
const router = express.Router();

// POST /api/ai/preguntar
router.post('/preguntar', async (req, res) => {
  try {
    const { pregunta, idioma = 'ES' } = req.body;

    if (!pregunta || !pregunta.trim()) {
      return res.status(400).json({ error: 'Por favor escribe una pregunta.' });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // Si aún no has configurado tu llave en .env, devolvemos una respuesta simulada
    if (!apiKey) {
      return res.json({
        origen: 'modo-local',
        respuesta: `Recibí tu pregunta: "${pregunta}". Configura GEMINI_API_KEY en tu archivo .env para activar respuestas reales con IA.`
      });
    }

    // Llamada segura a la API de Gemini desde el servidor (tu llave nunca llega al navegador)
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const prompt = `Eres "Hey U.M.E.", el asistente cultural y turístico de la Zona Maya de Quintana Roo (Tihosuco, Señor, Muyil y Chunhuhub). Responde de forma breve, amable y útil en el idioma "${idioma}". Pregunta del usuario: ${pregunta}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    const data = await response.json();
    const texto = data?.candidates?.[0]?.content?.parts?.[0]?.text
      || 'No pude generar una respuesta en este momento. Intenta de nuevo.';

    res.json({
      origen: 'gemini-api',
      respuesta: texto
    });
  } catch (error) {
    console.error('Error en /api/ai/preguntar:', error);
    res.status(500).json({ error: 'Error al consultar el asistente IA.' });
  }
});

module.exports = router;
