import { useState } from 'react'
import PetCard from './PetCard.jsx'

export default function App() {
  const [pets] = useState([
    { id: 1, name: 'Alfie', breed: 'Shetland Sheepdog', weight: 8.5 },
    { id: 2, name: 'Luna', breed: 'Samoyed', weight: 22 },
  ])

  return (
    <main>
      <h1>My Pets</h1>

      {pets.map((pet) => (
        <PetCard
          key={pet.id}
          name={pet.name}
          breed={pet.breed}
          weight={pet.weight}
        />
      ))}
    </main>
  )
}