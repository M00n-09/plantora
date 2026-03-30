const Plant = require('../models/Plant');

// Mock user ID - Replace with real auth later
const MOCK_USER_ID = 'c3c21e51-2be0-4232-addd-69903b739f67'; // Frontend will send this

// Add new plant
const addPlant = async (req, res) => {
  try {
    const plantData = req.body;
    const userId = req.userId || MOCK_USER_ID;
    
    const plant = await Plant.create(plantData, userId);
    res.status(201).json({
      success: true,
      data: plant,
      message: 'Plant added to garden successfully! 🌱'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get all plants
const getPlants = async (req, res) => {
  try {
    const userId = req.userId || MOCK_USER_ID;
    const plants = await Plant.findAll(userId);
    
    res.json({
      success: true,
      data: plants,
      count: plants.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update plant
const updatePlant = async (req, res) => {
  try {
    const { id } = req.params;
    const plantData = req.body;
    const userId = req.userId || MOCK_USER_ID;
    
    const plant = await Plant.update(id, plantData, userId);
    res.json({
      success: true,
      data: plant,
      message: 'Plant updated successfully!'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Delete plant
const deletePlant = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId || MOCK_USER_ID;
    
    await Plant.delete(id, userId);
    res.json({
      success: true,
      message: 'Plant removed from garden!'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  addPlant,
  getPlants,
  updatePlant,
  deletePlant
};