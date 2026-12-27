import { useEffect, useState } from 'react'
import PetCard from './PetCard.jsx'
import AddPetForm from './components/AddPetForm.jsx'
import './App.css'

const petsUrl = 'http://localhost:8080/api/pets';

export default function App() {
  const [pets, setPets] = useState([]);

  const [form, setForm] = useState({ name: '', breed: '', weight: '' })

  const [editingId, setEditingId] = useState(null)

  const [loading, setLoading] = useState(true);
  
  const [error, setError] = useState('');

  useEffect(() => {
  async function loadPets() {
    try {
      const response = await fetch(petsUrl);

      if (!response.ok) {
        throw new Error('Could not load pets.')
      }

      const savedPets = await response.json()
      setPets(savedPets)
    } catch {
      setError('Could not load pets. Check that the API is running.')
    } finally {
      setLoading(false)
    }
  }

  loadPets();
}, []);

function handleChange(event) {
  const { name, value } = event.target
  setForm((currentForm) => ({ ...currentForm, [name]: value }))
}

function handleEdit(pet) {
  setEditingId(pet._id)
  setForm({
    name: pet.name,
    breed: pet.breed,
    weight: String(pet.weight),
  })
}

async function handleDelete(pet) {
  const confirmed = window.confirm(`Delete ${pet.name}?`)
  if (!confirmed) return

  setError('')

  try {
    const response = await fetch(`${petsUrl}/${pet._id}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error('Could not delete the pet.')
    }

    setPets((currentPets) =>
      currentPets.filter((item) => item._id !== pet._id)
    )

    if (editingId === pet._id) {
      setEditingId(null)
      setForm({ name: '', breed: '', weight: '' })
    }
  } catch {
    setError('Could not delete the pet. Refresh the list and try again.')
  }
}

async function handleSubmit(event) {
  event.preventDefault()

  const name = form.name.trim()
  const breed = form.breed.trim()

  if (!name || !breed) {
    setError('Enter a name and breed.')
    return
  }

  setError('')

  try {
    const url = editingId ? `${petsUrl}/${editingId}` : petsUrl

    const response = await fetch(url, {
      method: editingId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        breed,
        weight: Number(form.weight),
      }),
    })

    if (!response.ok) {
        throw new Error('Could not save the pet.')
      }

      const savedPet = await response.json()

      if (editingId) {
        setPets((currentPets) => 
          currentPets.map((pet) => pet._id === editingId ? savedPet : pet)
        )
      } else {
        setPets((currentPets) => [...currentPets, savedPet])
      }
      
      setEditingId(null)
      setForm({ name: '', breed: '', weight: '' })
    } catch {
      setError('Could not save the pet. Check your details and try again.')
    }
  }

  return (
    <main className="pets-page">
      <h1>My Pets</h1>

      {loading && <p>Loading pets...</p>}
      {error && <p role="alert">{error}</p>}

      <div className="pet-grid">
        {pets.map((pet) => (
          <PetCard
            key={pet._id}
            name={pet.name}
            breed={pet.breed}
            weight={pet.weight}
            onEdit={() => handleEdit(pet)}
            onDelete={() => handleDelete(pet)}
          />
        ))}
      </div>
      
      {!loading && (
        <AddPetForm 
          form={form} 
          onChange={handleChange} 
          onSubmit={handleSubmit}
          editing={editingId !== null}
          />
      )}
    </main>
  )
}