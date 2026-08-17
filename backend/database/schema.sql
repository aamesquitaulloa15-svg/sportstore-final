CREATE DATABASE IF NOT EXISTS sportstore
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE sportstore;

CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin','vendedor','cliente') NOT NULL DEFAULT 'cliente',
  dni VARCHAR(20) NULL,
  telefono VARCHAR(30) NULL,
  photo LONGTEXT NULL,
  two_factor_enabled TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS products (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  brand VARCHAR(100) NOT NULL,
  category VARCHAR(80) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  old_price DECIMAL(10,2) NULL,
  stock INT NOT NULL DEFAULT 0,
  image LONGTEXT NULL,
  image_url LONGTEXT NULL,
  nuevo TINYINT(1) NOT NULL DEFAULT 0,
  destacado TINYINT(1) NOT NULL DEFAULT 0,
  tallas JSON NULL,
  rating DECIMAL(3,2) NULL,
  descripcion TEXT NULL,
  ideal_para JSON NULL,
  amortiguacion VARCHAR(100) NULL,
  comfort_score TINYINT NULL,
  cushion_score TINYINT NULL,
  stability_score TINYINT NULL,
  material VARCHAR(180) NULL,
  suela VARCHAR(180) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_products_brand (brand),
  INDEX idx_products_category (category),
  INDEX idx_products_stock (stock)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS coupons (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(60) NOT NULL UNIQUE,
  tipo ENUM('porcentaje','fijo') NOT NULL,
  valor DECIMAL(10,2) NOT NULL,
  min_compra DECIMAL(10,2) NOT NULL DEFAULT 0,
  activo TINYINT(1) NOT NULL DEFAULT 1,
  usos INT NOT NULL DEFAULT 0,
  max_usos INT NOT NULL DEFAULT 999,
  descripcion VARCHAR(255) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS orders (
  id VARCHAR(40) PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  user_name VARCHAR(120) NOT NULL,
  user_email VARCHAR(190) NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  estado ENUM('Pendiente','Enviado','Entregado','Cancelado') NOT NULL DEFAULT 'Pendiente',
  payment_method VARCHAR(30) NULL,
  address VARCHAR(255) NULL,
  reference_text VARCHAR(255) NULL,
  phone VARCHAR(30) NULL,
  transaction_code VARCHAR(60) NULL,
  simulation_code VARCHAR(60) NULL,
  delivery_zone VARCHAR(100) NULL,
  coupon_code VARCHAR(60) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT,
  INDEX idx_orders_user (user_id),
  INDEX idx_orders_status (estado),
  INDEX idx_orders_created (created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS order_items (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_id VARCHAR(40) NOT NULL,
  product_id BIGINT UNSIGNED NOT NULL,
  product_name VARCHAR(160) NOT NULL,
  brand VARCHAR(100) NULL,
  image LONGTEXT NULL,
  talla VARCHAR(20) NULL,
  cantidad INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  CONSTRAINT fk_items_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  CONSTRAINT fk_items_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT,
  INDEX idx_items_order (order_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS inventory_movements (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  product_id BIGINT UNSIGNED NOT NULL,
  product_name VARCHAR(160) NOT NULL,
  product_brand VARCHAR(100) NULL,
  image LONGTEXT NULL,
  cantidad INT NOT NULL,
  tipo ENUM('Entrada','Salida') NOT NULL,
  motivo VARCHAR(150) NOT NULL,
  nota VARCHAR(255) NULL,
  usuario VARCHAR(120) NOT NULL,
  stock_antes INT NOT NULL,
  stock_despues INT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_mov_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT,
  INDEX idx_mov_product (product_id),
  INDEX idx_mov_created (created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS claims (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(60) NOT NULL UNIQUE,
  tipo VARCHAR(40) NOT NULL,
  nombre VARCHAR(120) NOT NULL,
  documento VARCHAR(30) NULL,
  telefono VARCHAR(30) NULL,
  email VARCHAR(190) NOT NULL,
  pedido VARCHAR(40) NULL,
  producto VARCHAR(160) NULL,
  marca VARCHAR(100) NULL,
  producto_id BIGINT UNSIGNED NULL,
  imagen LONGTEXT NULL,
  evidencias LONGTEXT NULL,
  monto DECIMAL(10,2) NOT NULL DEFAULT 0,
  talla_comprada VARCHAR(20) NULL,
  talla_solicitada VARCHAR(20) NULL,
  motivo VARCHAR(180) NULL,
  condicion VARCHAR(180) NULL,
  metodo_devolucion VARCHAR(120) NULL,
  metodo_reembolso VARCHAR(120) NULL,
  detalle TEXT NULL,
  solicitud TEXT NULL,
  estado VARCHAR(60) NOT NULL DEFAULT 'Registrado',
  respuesta_admin TEXT NULL,
  origen VARCHAR(30) NOT NULL DEFAULT 'web',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_claims_code_email (codigo, email),
  INDEX idx_claims_status (estado)
) ENGINE=InnoDB;
