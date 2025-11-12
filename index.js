// index.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const routerApi = require('./routes/rutas');
const setupSwagger = require('./swagger');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI; // Atlas o local (27017)

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

setupSwagger(app);
routerApi(app);

app.use(notFound);
app.use(errorHandler);

// Conecta primero a Mongo; si falla, no arrancamos la API
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Conexión a MongoDB lista');
    app.listen(PORT, () => {
      console.log(`🚀 API en http://localhost:${PORT}`);
      console.log(`📘 Swagger en http://localhost:${PORT}/api-docs`);
    });
  })
  .catch(err => {
    console.error('❌ No se pudo conectar a MongoDB', err);
    process.exit(1);
  });