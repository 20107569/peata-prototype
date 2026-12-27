
import express from 'express';
import Pet from './petModel.js';
import mongoose from 'mongoose';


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

  router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, breed, weight } = req.body ?? {};

  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({ message: 'Invalid pet ID.' });
  }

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
    const pet = await Pet.findByIdAndUpdate(
      id,
      { name, breed, weight },
      { returnDocument: 'after', runValidators: true },
    );

    if (!pet) {
      return res.status(404).json({ message: 'Pet not found.' });
    }

    res.json(pet);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not update the pet.' });
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({ message: 'Invalid pet ID.' });
  }

  try {
    const pet = await Pet.findByIdAndDelete(id);

    if (!pet) {
      return res.status(404).json({ message: 'Pet not found.' });
    }

    res.status(204).end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not delete the pet.' });
  }
});

export default router;