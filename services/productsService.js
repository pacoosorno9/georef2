// services/productsService.js
const mongoose = require('mongoose');
const Product = require('../models/Product');
const Brand = require('../models/Brands');
const Category = require('../models/Category');

class ProductsService {
  // refs opcionales (si quieres usarlas desde fuera)
  setRefs(_brandsService, _categoriesService) {
    // no las necesitamos, validamos directo contra Mongo
  }

  // --------- helpers ----------
  _ensureObjectId(id, fieldName = 'id') {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const e = new Error(`${fieldName} inválido`);
      e.status = 400;
      throw e;
    }
  }

  async _assertFKs(brandId, categoryId) {
    if (brandId !== undefined) {
      this._ensureObjectId(brandId, 'brandId');
      const existsBrand = await Brand.exists({ _id: brandId });
      if (!existsBrand) {
        const e = new Error('brandId no existe');
        e.status = 400;
        throw e;
      }
    }
    if (categoryId !== undefined) {
      this._ensureObjectId(categoryId, 'categoryId');
      const existsCategory = await Category.exists({ _id: categoryId });
      if (!existsCategory) {
        const e = new Error('categoryId no existe');
        e.status = 400;
        throw e;
      }
    }
  }

  // --------- CRUD ----------
  async getAll() {
    return await Product.find()
      .select('-__v -createdAt -updatedAt')
      .sort({ productName: 1 })
      .lean();
  }

  async getById(id) {
    this._ensureObjectId(id);
    const prod = await Product.findById(id)
      .select('-__v -createdAt -updatedAt')
      .lean();
    if (!prod) {
      const e = new Error('Producto no encontrado');
      e.status = 404;
      throw e;
    }
    return prod;
  }

  async create(data) {
    const {
      productName,
      description,
      price,
      image,
      stock,
      brandId,
      categoryId,
    } = data || {};

    if (!productName || price == null || stock == null || !brandId || !categoryId) {
      const e = new Error('Faltan campos requeridos: productName, price, stock, brandId, categoryId');
      e.status = 400;
      throw e;
    }

    await this._assertFKs(brandId, categoryId);

    const created = await Product.create({
      productName,
      description,
      price,
      image,
      stock,
      brandId,
      categoryId,
    });

    const obj = created.toObject();
    delete obj.__v; delete obj.createdAt; delete obj.updatedAt;
    return obj;
  }

  async update(id, changes = {}) {
    this._ensureObjectId(id);

    // Validar FKs si vienen en los cambios
    if (changes.brandId !== undefined || changes.categoryId !== undefined) {
      await this._assertFKs(
        changes.brandId,
        changes.categoryId
      );
    }

    const updated = await Product.findByIdAndUpdate(
      id,
      { $set: changes },
      { new: true, runValidators: true, projection: { __v: 0, createdAt: 0, updatedAt: 0 } }
    ).lean();

    if (!updated) {
      const e = new Error('Producto no encontrado');
      e.status = 404;
      throw e;
    }
    return updated;
  }

  async delete(id) {
    this._ensureObjectId(id);
    const deleted = await Product.findByIdAndDelete(id)
      .select('-__v -createdAt -updatedAt')
      .lean();
    if (!deleted) {
      const e = new Error('Producto no encontrado');
      e.status = 404;
      throw e;
    }
    return deleted;
  }
}

module.exports = new ProductsService();