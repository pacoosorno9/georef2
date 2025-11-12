// routes/products.js
const express = require('express');
const router = express.Router();

const productsService = require('../services/productsService');
const brandsService = require('../services/brandsService');
const categoriesService = require('../services/categoriesService');

// (Opcional) referenciar, aunque validamos directo contra Mongo
productsService.setRefs?.(brandsService, categoriesService);

/**
 * @swagger
 * tags:
 *   - name: Products
 *     description: CRUD de productos (MongoDB)
 *
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "67263a7e5a9dbb33f7c1a120"
 *         productName:
 *           type: string
 *           example: "Audífonos Bluetooth"
 *         description:
 *           type: string
 *           example: "Over-ear con cancelación de ruido"
 *         price:
 *           type: number
 *           example: 1299.99
 *         image:
 *           type: string
 *           example: "https://picsum.photos/seed/phones/640/480"
 *         stock:
 *           type: integer
 *           example: 25
 *         brandId:
 *           type: string
 *           example: "67262d2e4e7d43d2b5b6023a"
 *         categoryId:
 *           type: string
 *           example: "67262f0a2e7a0f1c2b4a6d10"
 *     ProductBody:
 *       type: object
 *       required: [ productName, price, stock, brandId, categoryId ]
 *       properties:
 *         productName: { type: string, example: "Audífonos Bluetooth" }
 *         description: { type: string, example: "Over-ear con cancelación de ruido" }
 *         price:       { type: number, example: 1299.99 }
 *         image:       { type: string, example: "https://picsum.photos/seed/phones/640/480" }
 *         stock:       { type: integer, example: 25 }
 *         brandId:     { type: string,  example: "67262d2e4e7d43d2b5b6023a" }
 *         categoryId:  { type: string,  example: "67262f0a2e7a0f1c2b4a6d10" }
 */

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Lista todos los productos
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: "Lista de productos"
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
router.get('/', async (_req, res, next) => {
  try {
    const data = await productsService.getAll();
    res.json(data);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Obtiene un producto por ID (ObjectId)
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: "Producto encontrado"
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: "Producto no encontrado"
 */
router.get('/:id', async (req, res, next) => {
  try {
    const item = await productsService.getById(req.params.id);
    res.json(item);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Crea un nuevo producto
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductBody'
 *     responses:
 *       201:
 *         description: "Producto creado"
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: "Datos inválidos o FK inexistente"
 */
router.post('/', async (req, res, next) => {
  try {
    const created = await productsService.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Actualiza un producto por ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductBody'
 *     responses:
 *       200:
 *         description: "Producto actualizado"
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: "Datos inválidos o FK inexistente"
 *       404:
 *         description: "Producto no encontrado"
 */
router.put('/:id', async (req, res, next) => {
  try {
    const updated = await productsService.update(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Elimina un producto por ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: "Producto eliminado"
 *       404:
 *         description: "Producto no encontrado"
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await productsService.delete(req.params.id);
    res.json({ message: 'Producto eliminado', data: deleted });
  } catch (err) {
    next(err);
  }
});

module.exports = router;