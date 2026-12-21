
-- =========================================================================
-- U.M.E. (El Portal de la Zona Maya) - Esquema Base de Datos (PostgreSQL / Supabase)
-- =========================================================================

-- 1. COMUNIDADES PARTICIPANTES
CREATE TABLE comunidades (
id VARCHAR(40) PRIMARY KEY,              -- ej: 'tihosuco', 'senor', 'muyil', 'chunhuhub'
nombre VARCHAR(100) NOT NULL,
lema VARCHAR(120),
descripcion TEXT,
distancia_fcp VARCHAR(40),               -- ej: '62 km (55 min)'
imagen_url TEXT,
fondo_custodia_mxn NUMERIC(12, 2) DEFAULT 0.00,
creado_en TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. PERFILES DE USUARIO (conectado a Auth)
CREATE TABLE perfiles (
id UUID PRIMARY KEY,                     -- Mismo UUID que auth.users en Supabase
nombre_completo VARCHAR(120) NOT NULL,
rol VARCHAR(20) DEFAULT 'turista' CHECK (rol IN ('turista', 'comite', 'admin')),
comunidad_id VARCHAR(40) REFERENCES comunidades(id),
idioma_preferido VARCHAR(10) DEFAULT 'ES',
creado_en TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. HISTORIAS DE 24 HORAS (Cooperativas y Comité Local)
CREATE TABLE historias_24h (
id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
comunidad_id VARCHAR(40) NOT NULL REFERENCES comunidades(id) ON DELETE CASCADE,
autor_id UUID REFERENCES perfiles(id) ON DELETE SET NULL,
titulo VARCHAR(100) NOT NULL,
media_url TEXT NOT NULL,                 -- Foto o video en Storage
creado_en TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
expira_en TIMESTAMP WITH TIME ZONE DEFAULT (NOW() + INTERVAL '24 hours')
);

-- Índice para consultar rápido solo las historias activas
CREATE INDEX idx_historias_expira ON historias_24h (expira_en);

-- 4. MERCADO COMUNITARIO ("¿Qué vendes?")
CREATE TABLE productos_mercado (
id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
comunidad_id VARCHAR(40) NOT NULL REFERENCES comunidades(id),
vendedor_nombre VARCHAR(120) NOT NULL,
nombre_producto VARCHAR(120) NOT NULL,
descripcion TEXT,
unidad VARCHAR(40),                      -- ej: 'Frasco 350 ml', 'Caja 3 kg'
precio_productor_mxn NUMERIC(10, 2) NOT NULL,
disponible BOOLEAN DEFAULT TRUE,
creado_en TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. BOLETOS DE VAN, TOURS Y APARTADOS QR
CREATE TABLE boletos_qr (
id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
folio VARCHAR(40) UNIQUE NOT NULL,       -- ej: 'UME-VAN-8492'
usuario_id UUID REFERENCES perfiles(id) ON DELETE SET NULL,
comunidad_id VARCHAR(40) NOT NULL REFERENCES comunidades(id),
tipo VARCHAR(30) NOT NULL CHECK (tipo IN ('van', 'tour', 'mercado')),
titulo VARCHAR(160) NOT NULL,
total_mxn NUMERIC(10, 2) NOT NULL,
desglose_texto VARCHAR(180),             -- ej: '85% Chofer · 10% Custodia · 5% App'
estado VARCHAR(20) DEFAULT 'activo' CHECK (estado IN ('activo', 'usado', 'cancelado')),
creado_en TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =========================================================================
-- DATOS INICIALES DE LAS 4 COMUNIDADES
-- =========================================================================
INSERT INTO comunidades (id, nombre, lema, distancia_fcp) VALUES
('tihosuco', 'Tihosuco', 'Historia viva', '62 km (55 min)'),
('senor', 'Señor', 'Saberes y tradición', '34 km (30 min)'),
('muyil', 'Muyil', 'Maravillas naturales', '65 km (50 min)'),
('chunhuhub', 'Chunhuhub', 'Selva y cenotes', '48 km (40 min)')
ON CONFLICT (id) DO NOTHING;
