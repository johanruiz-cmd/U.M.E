Guía Completa: Frontend, Backend, IA y GitHub · U.M.E.Esta guía contiene todo lo que necesitan para convertir el prototipo de U.M.E. en una aplicación real con IA, APIs, Base de Datos, Login, Historias de 24 h y modo Offline-First, organizada para trabajar entre dos personas.1. Estructura Completa de Carpetas (ume-zona-maya/)ume-zona-maya/

├── .gitignore                 # Bloquea contraseñas (.env) y node_modules
├── README.md                  # Instrucciones para correr el proyecto
├── .env.example               # Plantilla de variables de entorno (sin llaves reales)
│
├── frontend/                  # Lo que ve el turista (PWA Offline-First)
│   ├── index.html             # Pantalla principal (Home / Login / Contenedor)
│   ├── manifest.json          # Permite instalar U.M.E. como app en el celular
│   ├── sw.js                  # Service Worker (caché sin internet en la Zona Maya)
│   ├── assets/
│   │   ├── img/               # Logos y fotos base de comunidades
│   │   └── icons/             # Íconos mayas y favicons (192x192, 512x512)
│   ├── css/
│   │   ├── main.css           # Estilos base y animaciones
│   │   └── themes.css         # Paletas de las festividades sincronizadas
│   └── js/
│       ├── app.js             # Navegación y arranque general
│       ├── config.js          # URL de tu backend (NUNCA poner API Keys de IA aquí)
│       ├── data.js            # Respaldo offline (pueblos, frases, eventos)
│       ├── search.js          # Buscador predictivo y sugerencias rápidas
│       ├── stories.js         # Historias de 24 h de cooperativas locales
│       ├── assistant.js       # Conecta el chat "Hey U.M.E." con el backend
│       └── auth.js            # Inicio de sesión y perfil / vista Comité
│
└── backend/                   # El "cerebro" seguro (API, IA y Base de Datos)
    ├── package.json           # Dependencias del servidor (express, cors, dotenv, etc.)
    ├── .env                   # PRIVADO: tus API Keys reales (NUNCA subir a GitHub)
    ├── server.js              # Servidor API (conecta frontend con IA y Base de Datos)
    ├── routes/
    │   ├── ai.js              # Ruta segura para consultar a Gemini / OpenAI
    │   ├── stories.js         # Subir y borrar automáticamente historias de 24 h
    │   ├── tickets.js         # Crear y validar boletos QR / apartados
    │   └── auth.js            # Login de turistas y administradores de comité
    └── db/
        └── schema.sql         # Tablas de la base de datos (respaldo)
        
2. ¿Qué ocupa el Frontend? (Todo lo visual y Offline)Herramienta / Pieza¿Para qué sirve en U.M.E.?VS Code + Live ServerEscribir y probar la interfaz en vivo en tu navegador.HTML + Tailwind CSS + JavaScriptTodas las pantallas (Inicio, Pueblos, Perfil, Historias 24 h, Buscador, Comité). (Opcional: React + Vite si después quieren escalar).PWA (manifest.json + sw.js)Que la app se instale en el celular y guarde mapas, guías y frases para usarse sin internet.IndexedDB / LocalStorageGuardar en el teléfono los boletos QR, preferencias de idioma y datos cacheados.Hosting Frontend (Gratis)Vercel, Netlify o GitHub Pages (para que cualquiera la abra desde su celular con un link https://).
3. ¿Qué ocupa el Backend? (Datos reales, Fotos, Login e IA)Para no programar todo desde cero, la opción más rápida y gratuita entre dos personas es combinar:Herramienta / Pieza¿Para qué sirve en U.M.E.?Base de Datos (Supabase o Firebase)Guardar usuarios, pueblos, productos del mercado, boletos QR y las historias con su fecha de expiración (expira_en = ahora + 24 horas).Storage en la nube (Supabase / Firebase)Guardar las fotos reales que suben las cooperativas en sus historias de 24 h.Autenticación (Auth)Inicio de sesión real (correo/contraseña o Google) para turistas y permisos especiales para el Comité Comunitario.Servidor Proxy / API (Node.js + Express o Edge Functions)Recibe la pregunta de "Hey U.M.E.", consulta a la IA (Gemini / OpenAI) usando tu llave secreta y devuelve la respuesta al usuario.Archivo .envGuarda GEMINI_API_KEY, SUPABASE_URL y SUPABASE_KEY de forma privada en tu computadora y servidor.Hosting Backend (Gratis)Render, Railway o las mismas Edge Functions de Supabase / Cloud Functions de Firebase.
4. División del trabajo recomendada entre dos personasPersona 1 (Frontend & UX):Trabaja dentro de la carpeta frontend/.Se encarga del diseño, las pantallas nuevas, las animaciones, los íconos mayas, la adaptación a celular y el modo Offline (sw.js).Persona 2 (Backend, Datos & IA):Trabaja dentro de la carpeta backend/.Se encarga de crear las tablas en Supabase/Firebase, subir fotos de historias de 24 h, validar boletos QR y conectar la API de IA de forma segura.
5. Contenido obligatorio para el archivo .gitignoreCrea un archivo llamado .gitignore en la raíz con esto para no subir contraseñas ni basura a GitHub:.env
backend/.env
node_modules/
backend/node_modules/
.DS_Store
Thumbs.db
6. Subir a GitHub (Manual o con Terminal)Opción A (Manual desde el navegador):En GitHub entra a tu repositorio → Add file → Upload files.Arrastra las carpetas o archivos (siempre verificando NO subir el archivo .env).Escribe qué cambiaste y da clic en Commit changes.Regla de oro: que cada persona suba archivos distintos para no sobrescribirse.Opción B (Con comandos en la terminal de VS Code):git init
git add .
git commit -m "Estructura completa Frontend y Backend U.M.E."
git branch -M main
git remote add origin https://github.com/TU-USUARIO/ume-zona-maya.git
git push -u origin main


U.M.E. — COMO SUBIRLO 

Plataforma web progresiva (PWA Offline-First) diseñada para impulsar el turismo comunitario consciente, la preservación cultural y la economía local en las comunidades mayas de Quintana Roo (Tihosuco, Señor, Muyil y Chunhuhub).

Características principales

Guía de Comunidades: Información de historia, naturaleza, gastronomía y cómo llegar a cada pueblo.

Historias de 24 horas: Espacio exclusivo para que las cooperativas y administradores locales compartan avisos y actividades del día (con expiración automática a las 24 h).

Asistente IA «Hey U.M.E.»: Resuelve dudas sobre qué ver, qué comer y recomendaciones en cada pueblo.

Mercado Comunitario: Apartado directo de productos locales (miel melipona, bordados, cosechas) con boletos/comprobantes QR.

Arquitectura Offline-First: Diseñada para funcionar incluso en zonas sin señal celular.

Estructura del proyecto

ume-zona-maya/
├── .gitignore      # Protege contraseñas y archivos .env
├── README.md       # Este archivo (descripción e instrucciones)
├── frontend/       # Interfaz visual (HTML, CSS, JS, PWA)
└── backend/        # API, Base de Datos y conexión segura con IA


Cómo abrir el proyecto en tu computadora

Descarga o clona este repositorio.

Abre la carpeta en Visual Studio Code.

Instala la extensión Live Server.

Abre frontend/index.html, da clic derecho y selecciona Open with Live Server.

Trabajo en equipo (2 personas)

Frontend & Diseño (frontend/): Pantallas, estilos, modo offline e historias de 24 h.

Backend, Datos & IA (backend/): Base de datos, almacenamiento de fotos, login y API del asistente IA.

Importante: Nunca subas archivos .env ni llaves de API reales a GitHub.
