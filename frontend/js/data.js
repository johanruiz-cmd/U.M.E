// =========================================================================
// U.M.E. (El Portal de la Zona Maya) - Respaldo de Datos Offline
// =========================================================================
// Contiene la información base de comunidades, frases trilingües y tienda
// comunitaria para que la app funcione incluso sin conexión a internet.

const UME_DATA = {
  // 1. Comunidades participantes
  comunidades: [
    {
      id: 'tihosuco',
      nombre: 'Tihosuco',
      subtitulo: 'Historia y cultura',
      descripcion: 'Pueblo de memoria viva, arquitectura colonial y hogar del Museo de la Guerra de Castas.',
      distancia: '62 km · 55 min',
      imagen: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'senor',
      nombre: 'Señor',
      subtitulo: 'Cultura viva',
      descripcion: 'Comunidad guardiana de la herbolaria maya, el urdido de hamacas y la miel melipona.',
      distancia: '34 km · 30 min',
      imagen: 'https://images.unsplash.com/photo-1590736969955-71cc94801759?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'muyil',
      nombre: 'Muyil',
      subtitulo: 'Maravillas naturales',
      descripcion: 'Puerta norte a la Reserva de Sian Ka’an con antiguos templos y canales cristalinos.',
      distancia: '65 km · 50 min',
      imagen: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'chunhuhub',
      nombre: 'Chunhuhub',
      subtitulo: 'Selva y miel',
      descripcion: 'Corazón agrícola rodeado de selva, huertos de cítricos, pitahaya y cenotes ejidales.',
      distancia: '48 km · 40 min',
      imagen: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80'
    }
  ],

  // 2. Frases trilingües rápidas (Español / Maya Yucateco / Inglés)
  frases: [
    { maya: "Ma'alob k'iin", es: 'Buenos días', en: 'Good morning' },
    { maya: "Ki'imak k óol taale'ex waye'", es: 'Bienvenidos', en: 'Welcome' },
    { maya: 'Bix a beel?', es: '¿Cómo estás?', en: 'How are you?' },
    { maya: "Dios bo'otik", es: 'Muchas gracias', en: 'Thank you very much' },
    { maya: "Buka'aj u tojol?", es: '¿Cuánto cuesta?', en: 'How much is it?' }
  ],

  // 3. Productos de la Tienda / Mercado Comunitario (sin vanes)
  tienda: [
    {
      id: 'p-1',
      nombre: 'Miel Virgen Melipona (Xunán Kab)',
      vendedor: 'Coop. Don Cenobio · Tihosuco',
      unidad: 'Frasco 350 ml',
      precio: 220,
      categoria: 'Miel'
    },
    {
      id: 'p-2',
      nombre: 'Hipil Bordado a Mano (Xokbi chuy)',
      vendedor: 'Doña Asunción · Señor',
      unidad: 'Pieza única',
      precio: 850,
      categoria: 'Artesanías'
    },
    {
      id: 'p-3',
      nombre: 'Caja Pitahaya Roja y Cítricos',
      vendedor: 'Coop. Milpa · Chunhuhub',
      unidad: 'Caja 3 kg',
      precio: 90,
      categoria: 'Gastronomía'
    }
  ]
};
