const express = require('express');
const cors = require('cors');
require('dotenv').config();

const categoriasRoutes = require('./routes/categorias.routes');
//const productosRoutes = require('./routes/productos.routes');
//const marcasRoutes = require('./routes/marcas.routes');
//const resenasRoutes = require('./routes/resenas.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/categorias', categoriasRoutes);
//app.use('/api/productos', productosRoutes);
//app.use('/api/marcas', marcasRoutes);
//app.use('/api/resenas', resenasRoutes);

module.exports = app;