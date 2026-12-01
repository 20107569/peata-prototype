import { useState } from 'react'
import PetCard from './PetCard.jsx'
import AddPetForm from './components/AddPetForm.jsx'
import './App.css'

export default function App() {
  const [pets, setPets] = useState([
    { id: 1, name: 'Alfie', breed: 'Shetland Sheepdog', weight: 8.5 },
    { id: 2, name: 'Luna', breed: 'Samoyed', weight: 22 },
  ])

  const [form, setForm] = useState({ name: '', breed: '', weight: '' })

function handleChange(event) {
  const { name, value } = event.target
  setForm((currentForm) => ({ ...currentForm, [name]: value }))
}

function handleSubmit(event) {
  event.preventDefault()

  const name = form.name.trim()
  const breed = form.breed.trim()

  if (!name || !breed) return

  const newPet = {
    id: crypto.randomUUID(),
    name,
    breed,
    weight: Number(form.weight),
  }

  setPets((currentPets) => [...currentPets, newPet])
  setForm({ name: '', breed: '', weight: '' })
}

  return (
    <main className="pets-page">
      <h1>My Pets</h1>

      <div className="pet-grid">
        {pets.map((pet) => (
          <PetCard
            key={pet.id}
            name={pet.name}
            breed={pet.breed}
            weight={pet.weight}
          />
        ))}
      </div>

      <AddPetForm form={form} onChange={handleChange} onSubmit={handleSubmit} />
    </main>
  )
}