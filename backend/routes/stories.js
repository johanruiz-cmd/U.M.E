// =========================================================================
// U.M.E. - Ruta para Historias de 24 Horas (Cooperativas y Comité Local)
// =========================================================================
const express = require('express');
const router = express.Router();

// Arreglo temporal en memoria (luego se conectará a Supabase/PostgreSQL)
let historias = [
  {
    id: 'h-1',
    comunidad_id: 'tihosuco',
    autor: 'Museo de la Guerra de Castas',
    titulo: 'Recorrido especial de hoy',
    media_url: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80',
    creado_en: new Date().toISOString(),
    expira_en: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'h-2',
    comunidad_id: 'senor',
    autor: 'Coop. Miel Melipona',
    titulo: 'Cosecha fresca de Xunán Kab',
    media_url: 'https://images.unsplash.com/photo-1590736969955-71cc94801759?auto=format&fit=crop&w=800&q=80',
    creado_en: new Date().toISOString(),
    expira_en: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
  }
];

// GET /api/stories - Devuelve solo las historias vigentes (menos de 24 h)
router.get('/', (req, res) => {
  const ahora = Date.now();
  const activas = historias.filter(h => new Date(h.expira_en).getTime() > ahora);
  res.json(activas);
});

// POST /api/stories - Publica una nueva historia con expiración en 24 horas
router.post('/', (req, res) => {
  const { comunidad_id, autor, titulo, media_url } = req.body;

  if (!comunidad_id || !titulo || !media_url) {
    return res.status(400).json({ error: 'Faltan datos obligatorios (comunidad_id, titulo, media_url).' });
  }

  const nuevaHistoria = {
    id: 'h-' + Date.now(),
    comunidad_id,
    autor: autor || 'Comité Comunitario',
    titulo,
    media_url,
    creado_en: new Date().toISOString(),
    expira_en: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
  };

  historias.unshift(nuevaHistoria);
  res.status(201).json(nuevaHistoria);
});

module.exports = router;
