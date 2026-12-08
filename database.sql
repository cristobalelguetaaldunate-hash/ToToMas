-- TOTOMAS DS - Database Schema
-- Ejecuta estas queries en el SQL Editor de Supabase

-- ============================================
-- 1. TABLA DE PRODUCTOS
-- ============================================
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR NOT NULL,
  description TEXT,
  price DECIMAL(10, 2),
  cost DECIMAL(10, 2),
  image_url VARCHAR,
  source_url VARCHAR,
  score DECIMAL(3, 1),
  status VARCHAR DEFAULT 'pending', -- pending, saved, imported
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Index para buscar productos por usuario
CREATE INDEX IF NOT EXISTS idx_products_user_id ON products(user_id);
CREATE INDEX IF NOT EXISTS idx_products_created_at ON products(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);

-- ============================================
-- 2. TABLA DE ANÁLISIS DE PRECIOS
-- ============================================
CREATE TABLE IF NOT EXISTS price_analysis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  current_price DECIMAL(10, 2),
  average_price DECIMAL(10, 2),
  highest_price DECIMAL(10, 2),
  lowest_price DECIMAL(10, 2),
  trend VARCHAR, -- up, down, stable
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Index para análisis de precios
CREATE INDEX IF NOT EXISTS idx_price_analysis_product_id ON price_analysis(product_id);
CREATE INDEX IF NOT EXISTS idx_price_analysis_updated_at ON price_analysis(updated_at DESC);

-- ============================================
-- 3. TABLA DE PROGRESO DE GUÍAS
-- ============================================
CREATE TABLE IF NOT EXISTS guide_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  guide_id VARCHAR NOT NULL,
  current_step INTEGER DEFAULT 0,
  completed BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Index para progreso de guías
CREATE INDEX IF NOT EXISTS idx_guide_progress_user_id ON guide_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_guide_progress_guide_id ON guide_progress(guide_id);

-- ============================================
-- 4. TABLA DE CONFIGURACIÓN DE TIENDA
-- ============================================
CREATE TABLE IF NOT EXISTS shop_configs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  shop_name VARCHAR NOT NULL,
  shop_domain VARCHAR NOT NULL,
  shopify_access_token VARCHAR,
  connected BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Index para tiendas
CREATE INDEX IF NOT EXISTS idx_shop_configs_user_id ON shop_configs(user_id);
CREATE INDEX IF NOT EXISTS idx_shop_configs_connected ON shop_configs(connected);

-- ============================================
-- 5. TABLA DE ANÁLISIS DE IMÁGENES
-- ============================================
CREATE TABLE IF NOT EXISTS image_analysis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  image_url VARCHAR NOT NULL,
  quality_score INTEGER,
  composition_score INTEGER,
  overall_score INTEGER,
  recommendations TEXT[],
  analyzed_at TIMESTAMP DEFAULT NOW()
);

-- Index para análisis de imágenes
CREATE INDEX IF NOT EXISTS idx_image_analysis_user_id ON image_analysis(user_id);
CREATE INDEX IF NOT EXISTS idx_image_analysis_product_id ON image_analysis(product_id);

-- ============================================
-- 6. TABLA DE HISTORIAL DE BÚSQUEDAS
-- ============================================
CREATE TABLE IF NOT EXISTS search_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  keyword VARCHAR NOT NULL,
  category VARCHAR,
  results_count INTEGER,
  searched_at TIMESTAMP DEFAULT NOW()
);

-- Index para historial
CREATE INDEX IF NOT EXISTS idx_search_history_user_id ON search_history(user_id);
CREATE INDEX IF NOT EXISTS idx_search_history_searched_at ON search_history(searched_at DESC);

-- ============================================
-- 7. POLÍTICAS DE ROW LEVEL SECURITY (RLS)
-- ============================================

-- Habilitar RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE price_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE guide_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE shop_configs ENABLE ROW LEVEL SECURITY;
ALTER TABLE image_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE search_history ENABLE ROW LEVEL SECURITY;

-- Policy: Los usuarios solo ven sus propios productos
CREATE POLICY "Users can view own products"
  ON products FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own products"
  ON products FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own products"
  ON products FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own products"
  ON products FOR DELETE
  USING (auth.uid() = user_id);

-- Policy: Análisis de precios
CREATE POLICY "Users can view price analysis of own products"
  ON price_analysis FOR SELECT
  USING (product_id IN (SELECT id FROM products WHERE user_id = auth.uid()));

CREATE POLICY "Users can insert price analysis"
  ON price_analysis FOR INSERT
  WITH CHECK (product_id IN (SELECT id FROM products WHERE user_id = auth.uid()));

-- Policy: Progreso de guías
CREATE POLICY "Users can view own guide progress"
  ON guide_progress FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own guide progress"
  ON guide_progress FOR UPDATE
  USING (auth.uid() = user_id);

-- Policy: Configuración de tienda
CREATE POLICY "Users can view own shop config"
  ON shop_configs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own shop config"
  ON shop_configs FOR ALL
  USING (auth.uid() = user_id);

-- Policy: Análisis de imágenes
CREATE POLICY "Users can view own image analysis"
  ON image_analysis FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert image analysis"
  ON image_analysis FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: Historial de búsquedas
CREATE POLICY "Users can view own search history"
  ON search_history FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert search history"
  ON search_history FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ============================================
-- 8. VISTAS ÚTILES (Opcional)
-- ============================================

-- Vista: Productos ganadores
CREATE OR REPLACE VIEW winning_products AS
SELECT
  p.*,
  COALESCE(pa.current_price, 0) as latest_price,
  COALESCE(pa.trend, 'stable') as price_trend
FROM products p
LEFT JOIN price_analysis pa ON p.id = pa.product_id
WHERE p.score >= 70
ORDER BY p.score DESC;

-- Vista: Dashboard stats por usuario
CREATE OR REPLACE VIEW user_stats AS
SELECT
  user_id,
  COUNT(*) as total_products,
  COUNT(CASE WHEN status = 'saved' THEN 1 END) as saved_products,
  COUNT(CASE WHEN status = 'imported' THEN 1 END) as imported_products,
  COUNT(CASE WHEN score >= 70 THEN 1 END) as winning_products,
  ROUND(AVG(score)::numeric, 1) as avg_score
FROM products
GROUP BY user_id;

-- ============================================
-- 9. TRIGGERS (Opcional - Actualizar updated_at)
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_shop_configs_updated_at BEFORE UPDATE ON shop_configs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- 10. DATOS DE EJEMPLO (Opcional)
-- ============================================

-- Descomenta esto solo si quieres datos de ejemplo en desarrollo

/*
-- Ejemplo de producto ganador
INSERT INTO products (user_id, name, description, price, cost, image_url, score, status)
VALUES (
  'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
  'Wireless Bluetooth Headphones',
  'Premium wireless headphones with noise cancellation',
  49.99,
  15.00,
  'https://via.placeholder.com/300',
  85.5,
  'saved'
);

-- Ejemplo de análisis de precios
INSERT INTO price_analysis (product_id, current_price, average_price, highest_price, lowest_price, trend)
SELECT id, 49.99, 48.50, 54.99, 44.99, 'up'
FROM products
WHERE name = 'Wireless Bluetooth Headphones'
LIMIT 1;
*/

-- ============================================
-- FIN DEL SCHEMA
-- ============================================
-- Creado para: TOTOMAS DS
-- Fecha: 2026-12-08
-- Versión: 1.0
