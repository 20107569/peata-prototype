import { randomUUID } from 'node:crypto';
import express from 'express';
import { pets } from './petsData.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.json(pets);
});

router.post('/', (req, res) => {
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

  const pet = {
    id: randomUUID(),
    name: name.trim(),
    breed: breed.trim(),
    weight,
  };

  pets.push(pet);
  res.status(201).json(pet);
});

export default router;