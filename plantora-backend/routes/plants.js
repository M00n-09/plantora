const express = require('express');
const router = express.Router();
const {
  addPlant,
  getPlants,
  updatePlant,
  deletePlant
} = require('../controllers/plantController');

// GET /api/plants - Get all plants
router.get('/', getPlants);

// POST /api/plants - Add new plant
router.post('/', addPlant);

// PUT /api/plants/:id - Update plant
router.put('/:id', updatePlant);

// DELETE /api/plants/:id - Delete plant
router.delete('/:id', deletePlant);

module.exports = router;
