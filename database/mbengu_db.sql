CREATE DATABASE IF NOT EXISTS mbengu_db;
USE mbengu_db;

CREATE TABLE marcas (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE categorias (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  icono VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE productos (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL,
  descripcion TEXT,
  precio DECIMAL(10,2) NOT NULL,
  stock INT DEFAULT 0,
  estado ENUM('disponible', 'agotado') DEFAULT 'disponible',
  imagen_url VARCHAR(255),
  categoria_id INT,
  marca_id INT,
  destacado TINYINT DEFAULT 0,
  orden_destacado INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_categoria FOREIGN KEY (categoria_id) REFERENCES categorias(id),
  CONSTRAINT fk_marca FOREIGN KEY (marca_id) REFERENCES marcas(id),
  peso DECIMAL(10,2) DEFAULT NULL
) ENGINE=InnoDB;

CREATE TABLE resenas (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  producto_id INT NOT NULL,
  nombre_cliente VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  puntuacion TINYINT NOT NULL,
  comentario TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_producto FOREIGN KEY (producto_id) REFERENCES productos(id)
) ENGINE=InnoDB;

INSERT INTO `marcas` (`id`, `nombre`, `descripcion`) VALUES
  (1, 'Mbengu Selection', 'Línea principal de cosmética');

INSERT INTO `categorias` (`id`, `nombre`, `descripcion`, `icono`) VALUES
  (4, 'Maquillaje', 'Productos de maquillaje', 'colorete1.jpg'),
  (5, 'Perfumes', 'Productos de perfumería', 'perfume1.jpg'),
  (6, 'Accesorios', 'Bolsos y accesorios', 'bolsa1.jpg'),
  (7, 'Uñas', 'Esmaltes de uñas', NULL);

INSERT INTO `productos` (`id`, `nombre`, `descripcion`, `precio`, `stock`, `estado`, `imagen_url`, `categoria_id`, `marca_id`, `destacado`, `orden_destacado`,) VALUES
  (1, 'Bruma Facial Hidratante', 'Aporta frescura y luminosidad al instante', 12.00, 8, 'disponible', 'bruma.jpg', NULL, NULL, 1, 1),
  (2, 'Fijador de Maquillaje', 'Spray fijador para una duración de 24 horas', 15.50, 0, 'agotado', 'fijador1.jpg', 4, 1, 1, 2),
  (3, 'Labial rojo', 'Labial de larga duración y brillo intenso', 12.99, 5, 'disponible', 'gloss.jpg', NULL, NULL, 1, 3),
  (4, 'Crema facial', 'Crema hidratante profunda para el día', 24.99, 0, 'agotado', 'colorete1.jpg', NULL, NULL, 0, 0),
  (5, 'Sombra de ojos', 'Paleta individual compacta', 12.99, 5, 'disponible', 'sombra de ojos.jpg', NULL, NULL, 0, 0),
  (6, 'Base de Maquillaje Fluida', 'Base de alta cobertura y acabado natural', 19.99, 10, 'disponible', 'base.jpg', NULL, NULL, 0, 0),
  (7, 'Colorete Sunset Duo', 'Duo de coloretes en polvo sedoso', 14.25, 12, 'disponible', 'colorete2.jpg', NULL, NULL, 0, 0),
  (8, 'Contorno en Barra', 'Stick de contorno fácil de difuminar', 16.99, 9, 'disponible', 'contorno.jpg', NULL, NULL, 0, 0),
  (9, 'Pintalabios Rojo Intenso', 'Labial mate de larga duración', 13.50, 20, 'disponible', 'pintalabios rojo.jpg', NULL, NULL, 0, 0),
  (10, 'Set de Brochas Profesional', 'Brochas de pelo sintético ultra suave', 24.99, 5, 'disponible', 'brochas.jpg', NULL, NULL, 0, 0),
  (11, 'Esmalte de Uñas Gel', 'Brillo espectacular de secado rápido', 6.50, 30, 'disponible', 'esmalte.jpg', NULL, NULL, 0, 0),
  (12, 'Esmalte Pastel', 'Tono pastel de alta resistencia', 6.50, 25, 'disponible', 'esmalte2.jpg', NULL, NULL, 0, 0),
  (13, 'Perfume Floral Rosé', 'Fragancia dulce con notas de rosa', 32.00, 7, 'disponible', 'perfume.jpg', NULL, NULL, 0, 0),
  (14, 'Perfume Coquette', 'Edición especial con aroma frutal', 32.00, 4, 'disponible', 'perfume1.jpg', NULL, NULL, 0, 0),
  (15, 'Colonia Fresh Cherry', 'Agua de colonia fresca y ligera', 18.50, 14, 'disponible', 'colonia.jpg', NULL, NULL, 0, 0),
  (16, 'Labial Líquido Kabial', 'Gloss fijo con acabado aterciopelado', 11.99, 18, 'disponible', 'kabial.jpg', NULL, NULL, 0, 0),
  (17, 'Paleta de Sombras Nude', 'Paleta con 12 tonos mate y shimmers', 21.99, 11, 'disponible', 'paleta2.jpg', 4, 1, 0, 0),
  (18, 'Bolso de Mano Crochet', 'Accesorio artesanal ideal para verano', 25.00, 3, 'disponible', 'bolsa1.jpg', NULL, NULL, 0, 0),
  (19, 'Bolsa de Algodón Eco', 'Tote bag perfecta para tus cosméticos', 8.99, 40, 'disponible', 'bolsas.jpg', NULL, NULL, 0, 0),
  (20, 'Bolso Casual Chic', 'Bolso de hombro ligero y cómodo', 28.50, 5, 'disponible', 'bolso2.jpg', NULL, NULL, 0, 0);

INSERT INTO `resenas` (`id`, `producto_id`, `nombre_cliente`, `email`, `puntuacion`, `comentario`) VALUES
  (1, 5, 'estrella', 'a29786@svalero.com', 5, 'muy bonito');