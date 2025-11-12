// swagger.js
const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

// Definición base OpenAPI
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'DOCUMENTACIÓN DE MI API CON SWAGGER',
    version: '1.0.0',
    description:
      'Esta es la documentación de mi API construida con Express y documentada con Swagger',
  },
  servers: [
    { url: 'http://localhost:3000', description: 'Servidor de desarrollo' },
  ],
};

// Opciones: ¡aquí se indica dónde leer los @swagger!
const options = {
  definition: swaggerDefinition,
  apis: [
    './routes/*.js',        // tus routers (users, products, movies, etc.)
    './routes/**/*.js',     // por si tienes subcarpetas
    './*.js',               // por si documentaste en index.js (opcional)
  ],
};

// Generar el spec
const swaggerSpec = swaggerJSDoc(options);

// Función para montar Swagger UI
function setupSwagger(app) {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

module.exports = setupSwagger;