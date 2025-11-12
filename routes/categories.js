// routes/categories.js
const express = require('express');
const router = express.Router();

const categoriesService = require('../services/categoriesService');
const productsService = require('../services/productsService');

// Vincula ref para validar delete (FK: productos en esta categoría)
categoriesService.setProductsRef?.(productsService);

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: CRUD de categorías (MongoDB)
 *
 * components:
 *   schemas:
 *     Category:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "67262f0a2e7a0f1c2b4a6d10"
 *         categoryName:
 *           type: string
 *           example: "Electrónica"
 *         description:
 *           type: string
 *           example: "Gadgets y dispositivos"
 *         active:
 *           type: boolean
 *           example: true
 *     CategoryBody:
 *       type: object
 *       required: [ categoryName ]
 *       properties:
 *         categoryName:
 *           type: string
 *           example: "Electrónica"
 *         description:
 *           type: string
 *           example: "Gadgets y dispositivos"
 *         active:
 *           type: boolean
 *           example: true
 */

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Lista todas las categorías
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: "Lista de categorías"
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Category'
 */
router.get('/', async (_req, res, next) => {
  try {
    const data = await categoriesService.getAll();
    res.json(data);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /categories/{id}:
 *   get:
 *     summary: Obtiene una categoría por ID (ObjectId)
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: "Categoría encontrada"
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *       404:
 *         description: "Categoría no encontrada"
 */
router.get('/:id', async (req, res, next) => {
  try {
    const category = await categoriesService.getById(req.params.id);
    res.json(category);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Crea una nueva categoría
 *     tags: [Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CategoryBody'
 *     responses:
 *       201:
 *         description: "Categoría creada"
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *       400:
 *         description: "Datos inválidos"
 */
router.post('/', async (req, res, next) => {
  try {
    const created = await categoriesService.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /categories/{id}:
 *   put:
 *     summary: Actualiza una categoría por ID
 *     tags: [Categories]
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
 *             $ref: '#/components/schemas/CategoryBody'
 *     responses:
 *       200:
 *         description: "Categoría actualizada"
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *       400:
 *         description: "Datos inválidos"
 *       404:
 *         description: "Categoría no encontrada"
 */
router.put('/:id', async (req, res, next) => {
  try {
    const updated = await categoriesService.update(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     summary: Elimina una categoría por ID
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: "Categoría eliminada"
 *       404:
 *         description: "Categoría no encontrada"
 *       409:
 *         description: "No se puede eliminar: existen productos en esta categoría"
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await categoriesService.delete(req.params.id);
    res.json({ message: 'Categoría eliminada', data: deleted });
  } catch (err) {
    next(err);
  }
});

module.exports = router;