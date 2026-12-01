
import express from 'express';
import Pet from './petModel.js';


const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const pets = await Pet.find();
    res.json(pets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not load pets.' });
  }
});

router.post('/', async (req, res) => {
  const { name, breed, weight } = req.body ?? {};

  if (
    typeof name !== 'string' || !name.trim() ||
    typeof breed !== 'string' || !breed.trim() ||
    !Number.isFinite(weight) || weight < 0.01
  ) {
    return res.status(400).json({
      message: 'Enter a name, a breed and a weight of at least 0.01 kg.',
    });
  }

  try {
    const pet = await Pet.create({ name, breed, weight });
    res.status(201).json(pet);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not save the pet.'});
  }
  });

export default router;