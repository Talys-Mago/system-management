-- Script de inicialização do banco de dados PostgreSQL
-- Sistema de Gerenciamento de Pequeno Negócio

-- Criar banco de dados
CREATE DATABASE business_db;

-- Conectar ao banco de dados
\c business_db;

-- Criar extensões úteis
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabela de categorias
CREATE TABLE IF NOT EXISTS categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de produtos
CREATE TABLE IF NOT EXISTS products (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    sku VARCHAR(100) NOT NULL UNIQUE,
    cost_price DECIMAL(10, 2) NOT NULL,
    sale_price DECIMAL(10, 2) NOT NULL,
    current_stock INTEGER DEFAULT 0,
    minimum_stock INTEGER DEFAULT 0,
    category_id BIGINT REFERENCES categories(id),
    is_active BOOLEAN DEFAULT TRUE,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de movimentações de estoque
CREATE TABLE IF NOT EXISTS stock_movements (
    id BIGSERIAL PRIMARY KEY,
    product_id BIGINT NOT NULL REFERENCES products(id),
    type VARCHAR(50) NOT NULL,
    quantity INTEGER NOT NULL,
    previous_stock INTEGER,
    new_stock INTEGER,
    reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de vendas
CREATE TABLE IF NOT EXISTS sales (
    id BIGSERIAL PRIMARY KEY,
    sale_number VARCHAR(100) NOT NULL UNIQUE,
    total DECIMAL(10, 2) NOT NULL,
    discount DECIMAL(10, 2) DEFAULT 0,
    final_total DECIMAL(10, 2),
    payment_method VARCHAR(50),
    customer_name VARCHAR(255),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de itens de venda
CREATE TABLE IF NOT EXISTS sale_items (
    id BIGSERIAL PRIMARY KEY,
    sale_id BIGINT NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
    product_id BIGINT NOT NULL REFERENCES products(id),
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL
);

-- Índices para melhorar performance
CREATE INDEX idx_products_sku ON products(sku);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_active ON products(is_active);
CREATE INDEX idx_stock_movements_product ON stock_movements(product_id);
CREATE INDEX idx_stock_movements_created ON stock_movements(created_at);
CREATE INDEX idx_sales_created ON sales(created_at);
CREATE INDEX idx_sales_number ON sales(sale_number);
CREATE INDEX idx_sale_items_sale ON sale_items(sale_id);
CREATE INDEX idx_sale_items_product ON sale_items(product_id);

-- Dados de exemplo

-- Inserir categorias
INSERT INTO categories (name, description) VALUES
('Eletrônicos', 'Produtos eletrônicos e acessórios'),
('Alimentos', 'Alimentos e bebidas'),
('Vestuário', 'Roupas e acessórios de moda'),
('Livros', 'Livros e materiais de leitura'),
('Higiene', 'Produtos de higiene pessoal');

-- Inserir produtos
INSERT INTO products (name, description, sku, cost_price, sale_price, current_stock, minimum_stock, category_id) VALUES
('Mouse Gamer RGB', 'Mouse com iluminação RGB e 7 botões programáveis', 'MOUSE-001', 45.00, 89.90, 25, 5, 1),
('Teclado Mecânico', 'Teclado mecânico com switches blue', 'TECLADO-001', 150.00, 299.90, 15, 3, 1),
('Fone Bluetooth', 'Fone de ouvido sem fio com cancelamento de ruído', 'FONE-001', 80.00, 159.90, 30, 10, 1),
('Café Premium 500g', 'Café torrado e moído premium', 'CAFE-001', 12.00, 24.90, 100, 20, 2),
('Chocolate 200g', 'Chocolate ao leite premium', 'CHOCO-001', 8.00, 15.90, 80, 15, 2),
('Camiseta Básica', 'Camiseta 100% algodão', 'CAM-001', 15.00, 39.90, 50, 10, 3),
('Calça Jeans', 'Calça jeans masculina', 'CALCA-001', 45.00, 99.90, 20, 5, 3),
('Livro: Clean Code', 'Livro sobre código limpo', 'LIVRO-001', 35.00, 79.90, 10, 2, 4),
('Shampoo 400ml', 'Shampoo para todos os tipos de cabelo', 'SHAMP-001', 8.00, 18.90, 60, 15, 5),
('Sabonete Líquido', 'Sabonete líquido antibacteriano', 'SAB-001', 5.00, 12.90, 70, 20, 5);

-- Inserir algumas movimentações de estoque
INSERT INTO stock_movements (product_id, type, quantity, previous_stock, new_stock, reason) VALUES
(1, 'ENTRADA', 25, 0, 25, 'Estoque inicial'),
(2, 'ENTRADA', 15, 0, 15, 'Estoque inicial'),
(3, 'ENTRADA', 30, 0, 30, 'Estoque inicial'),
(4, 'ENTRADA', 100, 0, 100, 'Estoque inicial'),
(5, 'ENTRADA', 80, 0, 80, 'Estoque inicial');

-- Comentários nas tabelas
COMMENT ON TABLE categories IS 'Categorias de produtos';
COMMENT ON TABLE products IS 'Cadastro de produtos';
COMMENT ON TABLE stock_movements IS 'Histórico de movimentações de estoque';
COMMENT ON TABLE sales IS 'Registro de vendas';
COMMENT ON TABLE sale_items IS 'Itens das vendas';

-- Trigger para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- View para relatórios de vendas
CREATE OR REPLACE VIEW vw_sales_report AS
SELECT 
    s.id,
    s.sale_number,
    s.customer_name,
    s.total,
    s.discount,
    s.final_total,
    s.payment_method,
    s.created_at,
    COUNT(si.id) as total_items,
    SUM(si.quantity) as total_quantity
FROM sales s
LEFT JOIN sale_items si ON s.id = si.sale_id
GROUP BY s.id, s.sale_number, s.customer_name, s.total, s.discount, 
         s.final_total, s.payment_method, s.created_at;

-- View para produtos com baixo estoque
CREATE OR REPLACE VIEW vw_low_stock_products AS
SELECT 
    p.id,
    p.name,
    p.sku,
    p.current_stock,
    p.minimum_stock,
    c.name as category_name,
    (p.current_stock - p.minimum_stock) as stock_difference
FROM products p
LEFT JOIN categories c ON p.category_id = c.id
WHERE p.current_stock <= p.minimum_stock
AND p.is_active = true
ORDER BY stock_difference ASC;

GRANT ALL PRIVILEGES ON DATABASE business_db TO postgres;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO postgres;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO postgres;
