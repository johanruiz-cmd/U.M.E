// =========================================================================
// U.M.E. (El Portal de la Zona Maya) - Servidor Principal Backend
// =========================================================================
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Importar rutas modulares
const aiRoutes = require('./routes/ai');
const storiesRoutes = require('./routes/stories');

// Middlewares de seguridad y lectura de datos JSON
app.use(cors());
app.use(express.json());

// Conectar rutas de la API
app.use('/api/ai', aiRoutes);
app.use('/api/stories', storiesRoutes);

// Aviso temporal para la sección de Boletos y Apartados QR (Próximamente)
app.all('/api/tickets', (req, res) => {
  res.status(503).json({
    disponible: false,
    mensaje: 'La función de boletos y apartados QR aún no está disponible. ¡Próximamente!'
  });
});

// Ruta de verificación para saber que el servidor está encendido
app.get('/', (req, res) => {
  res.json({
    proyecto: 'U.M.E. - El Portal de la Zona Maya',
    estado: 'Servidor API funcionando correctamente',
    fecha: new Date().toISOString()
  });
});

// Ruta de prueba para listar las comunidades base
app.get('/api/comunidades', (req, res) => {
  res.json([
    { id: 'tihosuco', nombre: 'Tihosuco', lema: 'Historia viva' },
    { id: 'senor', nombre: 'Señor', lema: 'Saberes y tradición' },
    { id: 'muyil', nombre: 'Muyil', lema: 'Maravillas naturales' },
    { id: 'chunhuhub', nombre: 'Chunhuhub', lema: 'Selva y cenotes' }
  ]);
});

// Manejo básico de errores para rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada en la API de U.M.E.' });
});

app.listen(PORT, () => {
  console.log(`Servidor U.M.E. corriendo en http://localhost:${PORT}`);
});
