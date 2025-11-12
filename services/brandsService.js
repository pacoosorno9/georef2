// services/brandsService.js
const Brand = require('../models/Brands'); // OJO: coincide con tu archivo Brands.js

class BrandsService {
  constructor() {
    this._productsService = null; // para validar delete (FK)
  }

  // inyección opcional desde routes/brands.js
  setProductsRef(productsService) {
    this._productsService = productsService;
  }

  // ---------- CRUD ----------
  async getAll() {
    // orden alfabético por nombre, ocultando __v
    return await Brand.find().select('-__v').sort({ brandName: 1 }).lean();
  }

  async getById(id) {
    const brand = await Brand.findById(id).select('-__v').lean();
    if (!brand) {
      const e = new Error('Marca no encontrada');
      e.status = 404;
      throw e;
    }
    return brand;
  }

  async create({ brandName, description = '', active = true }) {
    if (!brandName) {
      const e = new Error('brandName es requerido');
      e.status = 400;
      throw e;
    }

    // (opcional) evitar duplicados por nombre
    const dup = await Brand.findOne({ brandName });
    if (dup) {
      const e = new Error('La marca ya existe');
      e.status = 409;
      throw e;
    }

    const created = await Brand.create({ brandName, description, active });
    const obj = created.toObject();
    delete obj.__v;
    return obj;
  }

  async update(id, changes = {}) {
    // si mandan brandName vacío, marcamos error
    if ('brandName' in changes && !changes.brandName) {
      const e = new Error('brandName no puede ser vacío');
      e.status = 400;
      throw e;
    }

    // (opcional) validar duplicado de nombre
    if (changes.brandName) {
      const dup = await Brand.findOne({ brandName: changes.brandName, _id: { $ne: id } });
      if (dup) {
        const e = new Error('La marca ya existe');
        e.status = 409;
        throw e;
      }
    }

    const updated = await Brand.findByIdAndUpdate(
      id,
      { $set: changes },
      { new: true, runValidators: true, projection: { __v: 0 } }
    ).lean();

    if (!updated) {
      const e = new Error('Marca no encontrada');
      e.status = 404;
      throw e;
    }
    return updated;
  }

  async delete(id) {
    // Validar FK con products (si se inyectó)
    if (this._productsService) {
      const products = await this._productsService.getAll();
      const used = products.some(p => String(p.brandId) === String(id) || String(p.brand?._id) === String(id));
      if (used) {
        const e = new Error('No se puede eliminar: existen productos con esta marca');
        e.status = 409;
        throw e;
      }
    }

    const deleted = await Brand.findByIdAndDelete(id).select('-__v').lean();
    if (!deleted) {
      const e = new Error('Marca no encontrada');
      e.status = 404;
      throw e;
    }
    return deleted;
  }
}

// Exporta **instancia** (compatible con tu patrón actual)
module.exports = new BrandsService();