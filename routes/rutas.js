const productsRouter = require('./products');
const brandsRouter = require('./brands');
const categoriesRouter = require('./categories');
const usersRouterFactory = require('./users');
const UsersService = require('../services/usersService');

const usersService = new UsersService();

module.exports = (app) => {
  app.use('/products', productsRouter);
  app.use('/brands', brandsRouter);
  app.use('/categories', categoriesRouter);
  app.use('/users', usersRouterFactory(usersService)); // ✅
};
