// routes/brands.js
const express = require('express');
const router = express.Router();

const brandsService = require('../services/brandsService');
const productsService = require('../services/productsService');
brandsService.setProductsRef?.(productsService);

/**
 * @swagger
 * tags:
 *   name: Brands
 *   description: CRUD de marcas (MongoDB)
 *
 * components:
 *   schemas:
 *     Brand:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "671f9a7b3f1f5b3a88f1c123"
 *         brandName:
 *           type: string
 *           example: "Acme Corp"
 *         description:
 *           type: string
 *           example: "Marca genérica de ejemplo"
 *         active:
 *           type: boolean
 *           example: true
 *     BrandBody:
 *       type: object
 *       required: [ brandName ]
 *       properties:
 *         brandName:
 *           type: string
 *           example: "Acme Corp"
 *         description:
 *           type: string
 *           example: "Marca genérica de ejemplo"
 *         active:
 *           type: boolean
 *           example: true
 */

/**
 * @swagger
 * /brands:
 *   get:
 *     summary: Lista todas las marcas
 *     tags: [Brands]
 *     responses:
 *       200:
 *         description: Lista de marcas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Brand'
 */
router.get('/', async (_req, res, next) => {
  try {
    const data = await brandsService.getAll();
    res.json(data);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /brands/{id}:
 *   get:
 *     summary: Obtiene una marca por ID (ObjectId de Mongo)
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Marca encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Brand'
 *       404:
 *         description: Marca no encontrada
 */
router.get('/:id', async (req, res, next) => {
  try {
    const brand = await brandsService.getById(req.params.id);
    res.json(brand);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /brands:
 *   post:
 *     summary: Crea una nueva marca
 *     tags: [Brands]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BrandBody'
 *     responses:
 *       201:
 *         description: Marca creada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Brand'
 *       400:
 *         description: Datos inválidos
 *       409:
 *         description: "La marca ya existe"
 */
router.post('/', async (req, res, next) => {
  try {
    const created = await brandsService.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /brands/{id}:
 *   put:
 *     summary: Actualiza una marca por ID (reemplazo total/parcial)
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BrandBody'
 *     responses:
 *       200:
 *         description: Marca actualizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Brand'
 *       400:
 *         description: Datos inválidos
 *       404:
 *         description: Marca no encontrada
 *       409:
 *         description: "La marca ya existe"
 */
router.put('/:id', async (req, res, next) => {
  try {
    const updated = await brandsService.update(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /brands/{id}:
 *   delete:
 *     summary: Elimina una marca por ID
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Marca eliminada
 *       404:
 *         description: Marca no encontrada
 *       409:
 *         description: "No se puede eliminar: tiene productos asociados"
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await brandsService.delete(req.params.id);
    res.json({ message: 'Marca eliminada', data: deleted });
  } catch (err) {
    next(err);
  }
});

module.exports = router;