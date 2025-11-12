// services/categoriesService.js
const Category = require('../models/Category');

class CategoriesService {
  constructor() {
    this._productsService = null; // para validar delete (FK)
  }

  setProductsRef(productsService) {
    this._productsService = productsService;
  }

  // -------- CRUD --------
  async getAll() {
    return await Category.find()
      .select('-__v -createdAt -updatedAt')
      .sort({ categoryName: 1 })
      .lean();
  }

  async getById(id) {
    const category = await Category.findById(id)
      .select('-__v -createdAt -updatedAt')
      .lean();
    if (!category) {
      const e = new Error('Categoría no encontrada');
      e.status = 404;
      throw e;
    }
    return category;
  }

  async create({ categoryName, description = '', active = true }) {
    if (!categoryName) {
      const e = new Error('categoryName es requerido');
      e.status = 400;
      throw e;
    }
    const created = await Category.create({ categoryName, description, active });
    const obj = created.toObject();
    delete obj.__v; delete obj.createdAt; delete obj.updatedAt;
    return obj;
  }

  async update(id, changes = {}) {
    if ('categoryName' in changes && !changes.categoryName) {
      const e = new Error('categoryName no puede ser vacío');
      e.status = 400;
      throw e;
    }
    const updated = await Category.findByIdAndUpdate(
      id,
      { $set: changes },
      { new: true, runValidators: true, projection: { __v: 0, createdAt: 0, updatedAt: 0 } }
    ).lean();

    if (!updated) {
      const e = new Error('Categoría no encontrada');
      e.status = 404;
      throw e;
    }
    return updated;
  }

  async delete(id) {
    // Validar FK con products (si se inyectó)
    if (this._productsService) {
      const products = await this._productsService.getAll();
      const used = products.some(p =>
        String(p.categoryId) === String(id) ||
        String(p.category?._id) === String(id)
      );
      if (used) {
        const e = new Error('No se puede eliminar: existen productos en esta categoría');
        e.status = 409;
        throw e;
      }
    }

    const deleted = await Category.findByIdAndDelete(id)
      .select('-__v -createdAt -updatedAt')
      .lean();
    if (!deleted) {
      const e = new Error('Categoría no encontrada');
      e.status = 404;
      throw e;
    }
    return deleted;
  }
}

module.exports = new CategoriesService();