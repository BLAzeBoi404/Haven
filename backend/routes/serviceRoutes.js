const express = require('express');
const Service = require('../models/Service');
const { protect, provider } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const services = await Service.find({});
    res.json(services);
  } catch (error) { 
    res.status(500).json({ message: error.message }); 
  }
});

router.post('/', protect, provider, async (req, res) => {
  try {
    const service = new Service({
      ...req.body,
      provider: req.user.name
    });
    const createdService = await service.save();
    res.status(201).json(createdService);
  } catch (error) { 
    res.status(500).json({ message: error.message }); 
  }
});

module.exports = router;